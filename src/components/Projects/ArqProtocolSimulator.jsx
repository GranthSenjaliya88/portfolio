import { useEffect, useState } from "react";

const SCENARIOS = {
  normal: {
    id: "normal",
    label: "Normal Delivery",
    badge: "No Retransmission",
    dataMs: 100,
    ackDelayMs: 120,
    ackMs: 100,
    timeoutMs: 600,
    totalAckMs: 320,
    totalSimMs: 420,
    playbackDurationMs: 2800,
    retransmissions: 0,
    duplicates: 0,
    deliveries: 1,
    summary: "ACK returns at 320 ms (under 600 ms timeout) — transfer completes cleanly.",
    packets: [
      { id: "d1", kind: "DATA", label: "DATA · SEQ 0", start: 0, end: 100, from: "sender" },
      { id: "a1", kind: "ACK", label: "ACK · 0", start: 220, end: 320, from: "receiver" },
    ],
    events: [
      { time: 0, code: "DATA_TX", frame: "DATA [0]", detail: "Sender sends frame 0 and starts 600 ms timer." },
      { time: 100, code: "DATA_RX", frame: "DATA [0]", detail: "Receiver delivers payload once (1/1); ACK delayed 120 ms." },
      { time: 220, code: "ACK_TX", frame: "ACK [0]", detail: "Receiver transmits ACK [0] back to sender." },
      { time: 320, code: "ACK_RX", frame: "ACK [0]", detail: "ACK received before timeout; advances to SEQ 1." },
    ],
  },
  delayed: {
    id: "delayed",
    label: "Delayed ACK",
    badge: "Retransmit + Duplicate Drop",
    dataMs: 100,
    ackDelayMs: 900,
    ackMs: 100,
    timeoutMs: 600,
    totalAckMs: 1100,
    totalSimMs: 1200,
    playbackDurationMs: 4200,
    retransmissions: 1,
    duplicates: 1,
    deliveries: 1,
    summary: "First ACK returns at 1,100 ms > 600 ms timeout — sender retransmits; receiver suppresses duplicate.",
    packets: [
      { id: "d1", kind: "DATA", label: "DATA · SEQ 0", start: 0, end: 100, from: "sender" },
      { id: "d2", kind: "RETX", label: "RETX · SEQ 0", start: 600, end: 700, from: "sender" },
      { id: "a1", kind: "ACK", label: "ACK · 0", start: 1000, end: 1100, from: "receiver" },
    ],
    events: [
      { time: 0, code: "DATA_TX", frame: "DATA [0]", detail: "Sender transmits frame 0 and arms 600 ms timeout." },
      { time: 100, code: "DATA_RX", frame: "DATA [0]", detail: "Receiver accepts SEQ 0, delivers payload (1/1), holds ACK 900 ms." },
      { time: 600, code: "TIMEOUT", frame: "DATA [0]", detail: "600 ms timer expires before ACK; sender retransmits SEQ 0." },
      { time: 700, code: "DUP_DROP", frame: "DUP [0]", detail: "Receiver detects duplicate SEQ 0 and suppresses payload re-delivery." },
      { time: 1000, code: "ACK_TX", frame: "ACK [0]", detail: "Receiver sends scheduled ACK [0]." },
      { time: 1100, code: "ACK_RX", frame: "ACK [0]", detail: "Sender receives ACK [0] and closes transfer with 1 app delivery." },
    ],
  },
  adjusted: {
    id: "adjusted",
    label: "Adjusted Timeout",
    badge: "Timeout > 1,100 ms",
    dataMs: 100,
    ackDelayMs: 900,
    ackMs: 100,
    timeoutMs: 1400,
    totalAckMs: 1100,
    totalSimMs: 1200,
    playbackDurationMs: 4000,
    retransmissions: 0,
    duplicates: 0,
    deliveries: 1,
    summary: "Same 900 ms ACK delay, but 1,400 ms timeout waits long enough to prevent retransmission.",
    packets: [
      { id: "d1", kind: "DATA", label: "DATA · SEQ 0", start: 0, end: 100, from: "sender" },
      { id: "a1", kind: "ACK", label: "ACK · 0", start: 1000, end: 1100, from: "receiver" },
    ],
    events: [
      { time: 0, code: "DATA_TX", frame: "DATA [0]", detail: "Sender transmits frame 0 with adjusted 1,400 ms timer." },
      { time: 100, code: "DATA_RX", frame: "DATA [0]", detail: "Receiver accepts SEQ 0, delivers payload (1/1), holds ACK 900 ms." },
      { time: 1000, code: "ACK_TX", frame: "ACK [0]", detail: "Receiver releases ACK [0] with 400 ms remaining on sender timer." },
      { time: 1100, code: "ACK_RX", frame: "ACK [0]", detail: "ACK lands cleanly at 1,100 ms; 0 retransmissions needed." },
    ],
  },
};

function getSimulationState(scenario, simTimeMs) {
  const activePackets = scenario.packets
    .filter((pkt) => simTimeMs >= pkt.start && simTimeMs <= pkt.end)
    .map((pkt) => {
      const progress = Math.min(1, Math.max(0, (simTimeMs - pkt.start) / (pkt.end - pkt.start)));
      const positionPct = pkt.from === "sender" ? 8 + progress * 84 : 92 - progress * 84;
      return { ...pkt, positionPct };
    });

  const passedEvents = scenario.events.filter((ev) => ev.time <= simTimeMs);
  const currentEvent = passedEvents[passedEvents.length - 1] || scenario.events[0];

  const hasDelivered = simTimeMs >= scenario.dataMs;
  const hasTimedOut = scenario.id === "delayed" && simTimeMs >= scenario.timeoutMs;
  const hasDupDropped = scenario.id === "delayed" && simTimeMs >= 700;
  const isAckReceived = simTimeMs >= scenario.totalAckMs;

  const senderSeq = isAckReceived ? 1 : 0;
  const senderState = isAckReceived
    ? "ACKED · SEQ 1 READY"
    : hasTimedOut
      ? "TIMEOUT · RETRANSMITTING"
      : "AWAITING ACK [0]";

  const timerElapsed = isAckReceived
    ? 0
    : hasTimedOut
      ? simTimeMs - scenario.timeoutMs
      : simTimeMs;
  const timerRemaining = isAckReceived
    ? 0
    : Math.max(0, scenario.timeoutMs - timerElapsed);

  const receiverState = isAckReceived || simTimeMs >= scenario.dataMs + scenario.ackDelayMs
    ? "ACK TRANSMITTED"
    : hasDupDropped
      ? "DUPLICATE DROPPED"
      : hasDelivered
        ? `HOLDING ACK (${Math.max(0, Math.round(scenario.dataMs + scenario.ackDelayMs - simTimeMs))}ms)`
        : "LISTENING · SEQ 0";

  return {
    activePackets,
    currentEvent,
    hasDelivered,
    hasDupDropped,
    hasTimedOut,
    isAckReceived,
    senderSeq,
    senderState,
    timerRemaining: Math.round(timerRemaining),
    receiverState,
  };
}

export default function ArqProtocolSimulator({ project }) {
  const [activeTab, setActiveTab] = useState("sim");
  const [scenarioId, setScenarioId] = useState("delayed");
  const [simTimeMs, setSimTimeMs] = useState(1100);
  const [isPlaying, setIsPlaying] = useState(false);

  const scenario = SCENARIOS[scenarioId];
  const simState = getSimulationState(scenario, simTimeMs);

  useEffect(() => {
    if (!isPlaying) return undefined;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setSimTimeMs(scenario.totalAckMs);
      setIsPlaying(false);
      return undefined;
    }

    let rafId = 0;
    let lastNow = performance.now();
    const ratePerMs = scenario.totalSimMs / scenario.playbackDurationMs;

    const tick = (now) => {
      const dt = Math.min(50, Math.max(0, now - lastNow));
      lastNow = now;
      let finished = false;
      setSimTimeMs((prev) => {
        const next = prev + dt * ratePerMs;
        if (next >= scenario.totalSimMs) {
          finished = true;
          return scenario.totalSimMs;
        }
        return next;
      });
      if (finished) {
        setIsPlaying(false);
      } else {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, scenario]);

  const handleSelectScenario = (nextId) => {
    setScenarioId(nextId);
    const nextScenario = SCENARIOS[nextId];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setSimTimeMs(nextScenario.totalAckMs);
      setIsPlaying(false);
    } else {
      setSimTimeMs(0);
      setIsPlaying(true);
    }
  };

  const handleReplay = () => {
    setSimTimeMs(0);
    setIsPlaying(true);
  };

  const handleStepNext = () => {
    setIsPlaying(false);
    const nextEvent = scenario.events.find((ev) => ev.time > Math.round(simTimeMs) + 1);
    setSimTimeMs(nextEvent ? nextEvent.time : 0);
  };

  return (
    <div className="arq-sim-box" aria-label="NetVista ARQ Stop-and-Wait Protocol Simulator">
      <div className="arq-sim-head">
        <span className="tech-type relay-sim-kicker">Interactive Demo · Stop-and-Wait ARQ Lab</span>
        <div className="arq-tabs" role="tablist" aria-label="NetVista ARQ Explorer Views">
          {[
            { id: "sim", label: "Simulator" },
            { id: "trace", label: "Event Trace" },
            { id: "arch", label: "Architecture" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="arq-tab-btn tech-type"
              data-active={activeTab === tab.id}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {activeTab === "sim" && (
        <div className="arq-sim-body">
          <div className="arq-scenarios" role="group" aria-label="Reference Experiments">
            {Object.values(SCENARIOS).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectScenario(item.id)}
                className="arq-scenario-btn"
                data-active={scenarioId === item.id}
              >
                <span className="arq-scenario-name">{item.label}</span>
                <span className="arq-scenario-meta tech-type">{item.badge}</span>
              </button>
            ))}
          </div>

          <div className="arq-stage">
            <div className="arq-node" data-alert={simState.hasTimedOut && !simState.isAckReceived}>
              <div className="arq-node-top">
                <span className="tech-type arq-node-role">Sender</span>
                <span className="tech-type arq-seq-pill">SEQ {simState.senderSeq}</span>
              </div>
              <strong className="arq-node-state">{simState.senderState}</strong>
              <span className="tech-type arq-node-sub">
                Timer: {simState.timerRemaining}ms / {scenario.timeoutMs}ms
              </span>
            </div>

            <div className="arq-channel">
              <div className="arq-channel-track">
                <span className="arq-channel-line" aria-hidden="true" />
                {simState.activePackets.map((pkt) => (
                  <span
                    key={pkt.id}
                    className="arq-packet tech-type"
                    data-kind={pkt.kind}
                    style={{ left: `${pkt.positionPct}%` }}
                  >
                    {pkt.label}
                  </span>
                ))}
                {simState.activePackets.length === 0 && (
                  <span className="arq-channel-idle tech-type">
                    {simState.currentEvent.code} @ {Math.round(simTimeMs)}ms
                  </span>
                )}
              </div>
              <p className="arq-event-note">{simState.currentEvent.detail}</p>
            </div>

            <div className="arq-node" data-ok={simState.hasDelivered}>
              <div className="arq-node-top">
                <span className="tech-type arq-node-role">Receiver</span>
                <span className="tech-type arq-seq-pill">
                  Delivered {simState.hasDelivered ? 1 : 0}/1
                </span>
              </div>
              <strong className="arq-node-state">{simState.receiverState}</strong>
              <span className="tech-type arq-node-sub">
                Dup Suppressed: {simState.hasDupDropped ? 1 : 0}
              </span>
            </div>
          </div>

          <div className="arq-controls">
            <div className="arq-control-btns">
              <button
                type="button"
                onClick={() => (simTimeMs >= scenario.totalSimMs ? handleReplay() : setIsPlaying((p) => !p))}
                className="arq-ctrl-btn tech-type"
              >
                {isPlaying ? "Pause" : simTimeMs >= scenario.totalSimMs ? "Replay" : "Play"}
              </button>
              <button type="button" onClick={handleStepNext} className="arq-ctrl-btn tech-type">
                Next Event
              </button>
              <button type="button" onClick={handleReplay} className="arq-ctrl-btn tech-type">
                Reset
              </button>
            </div>

            <label className="arq-scrubber-wrap">
              <span className="tech-type arq-clock">{Math.round(simTimeMs)} ms</span>
              <input
                type="range"
                min="0"
                max={scenario.totalSimMs}
                value={Math.round(simTimeMs)}
                onChange={(e) => {
                  setIsPlaying(false);
                  setSimTimeMs(Number(e.target.value));
                }}
                aria-label="Simulation timeline scrubber in milliseconds"
                className="arq-scrubber"
              />
              <span className="tech-type arq-clock-end">{scenario.totalSimMs} ms</span>
            </label>
          </div>

          <div className="arq-metrics">
            <span className="tech-type arq-formula">
              ACK Arrival: {scenario.dataMs} + {scenario.ackDelayMs} + {scenario.ackMs} ={" "}
              <strong>{scenario.totalAckMs.toLocaleString()} ms</strong> (Timeout {scenario.timeoutMs.toLocaleString()} ms)
            </span>
            <span className="tech-type arq-outcome">
              {scenario.retransmissions} Retransmit · {scenario.duplicates} Dup Dropped · {scenario.deliveries} Delivery
            </span>
          </div>
        </div>
      )}

      {activeTab === "trace" && (
        <div className="arq-trace-wrap">
          <div className="arq-trace-meta">
            <span className="tech-type">
              Scenario: <strong>{scenario.label}</strong> — click any row to inspect at timestamp
            </span>
            <span className="tech-type">{scenario.events.length} Deterministic Events</span>
          </div>
          <div className="arq-trace-list" role="list">
            {scenario.events.map((ev) => {
              const reached = simTimeMs >= ev.time;
              return (
                <button
                  key={`${ev.time}-${ev.code}`}
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setSimTimeMs(ev.time);
                    setActiveTab("sim");
                  }}
                  className="arq-trace-row"
                  data-reached={reached}
                >
                  <span className="tech-type arq-trace-time">{ev.time}ms</span>
                  <span className="tech-type arq-trace-code">{ev.code}</span>
                  <span className="tech-type arq-trace-frame">{ev.frame}</span>
                  <span className="arq-trace-detail">{ev.detail}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {activeTab === "arch" && (
        <div className="arq-arch-grid">
          <div className="arq-arch-card">
            <span className="tech-type arq-arch-kicker">Python Discrete-Event Backend</span>
            <p>
              Flask API validates configurations and runs a deterministic priority-queue simulation in Python 3.12, emitting packet timings and timeout traces tested with Pytest and hosted via Gunicorn &amp; Docker on Render.
            </p>
            <div className="arq-mini-pills">
              {project.fullStack.backend.map((item) => (
                <span className="tech-type" key={item}>{item}</span>
              ))}
            </div>
          </div>

          <div className="arq-arch-card">
            <span className="tech-type arq-arch-kicker">3D Workstations &amp; Playback Engine</span>
            <p>
              React 18 + Three.js (R3F/Drei) drives synchronized 3D workstations, orbit/packet-follow cameras, 2D view, speed controls up to 1000×, comparison runs, and CSV/JSON exports.
            </p>
            <div className="arq-mini-pills">
              {project.fullStack.frontend.map((item) => (
                <span className="tech-type" key={item}>{item}</span>
              ))}
            </div>
          </div>

          <div className="arq-arch-foot">
            <div>
              <span className="tech-type arq-arch-kicker">My Contribution</span>
              <p>{project.contribution}</p>
            </div>
            <div>
              <span className="tech-type arq-arch-kicker">Key Outcomes</span>
              <p>{project.outcomes.join(" · ")}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
