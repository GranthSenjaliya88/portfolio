import { useState } from "react";
import { ArrowUpRightIcon } from "../Icons";
import SectionHeading from "../SectionHeading/SectionHeading";
import ArqProtocolSimulator from "./ArqProtocolSimulator";
import LegalAidExplorer from "./LegalAidExplorer";
import { projects } from "../../data/projects";
import esp32PcbImg from "../../assets/images/project-esp32-pcb.webp";
import esp32AppImg from "../../assets/images/project-esp32-app.webp";
import netvistaArqImg from "../../assets/images/project-netvista-arq.webp";
import legalAidImg from "../../assets/images/project-legalaid.webp";
import farmerGuideImg from "../../assets/images/project-farmer-guide.webp";
import votingHardwareImg from "../../assets/images/project-voting-hardware.webp";

function RelayPinSimulator() {
  const [relays, setRelays] = useState({ r1: true, r2: false, r3: false, r4: false });

  const channels = [
    { key: "r1", pin: 18, name: "Living Room Lights" },
    { key: "r2", pin: 19, name: "Ceiling Fan" },
    { key: "r3", pin: 21, name: "Water Pump" },
    { key: "r4", pin: 22, name: "Appliance Outlet" },
  ];

  const activeCount = Object.values(relays).filter(Boolean).length;

  const toggleRelay = (key) => {
    setRelays((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const resetAll = () => {
    setRelays({ r1: false, r2: false, r3: false, r4: false });
  };

  return (
    <div className="relay-sim-box" aria-label="ESP32 Live Relay Pin Simulator">
      <div className="relay-sim-head">
        <span className="tech-type relay-sim-kicker">Live Demo - Relay Pin Simulator</span>
        <button type="button" onClick={resetAll} className="relay-reset-btn tech-type">
          Reset All
        </button>
      </div>

      <div className="relay-sim-body">
        <div className="relay-app-preview">
          <img
            src={esp32AppImg}
            alt="Mobile smart-home interface controlling room lighting"
            width="230"
            height="286"
            loading="lazy"
          />
          <span className="relay-active-pill tech-type">
            {activeCount}/4 Relays Active
          </span>
        </div>

        <div className="iot-relays-grid">
          {channels.map(({ key, pin, name }) => {
            const active = relays[key];
            return (
              <button
                key={key}
                type="button"
                onClick={() => toggleRelay(key)}
                className="relay-card"
                data-active={active}
                aria-label={`Toggle GPIO ${pin} ${name}`}
              >
                <div className="relay-card-top">
                  <span className="tech-type relay-pin">GPIO {pin}</span>
                  <span className="relay-led" aria-hidden="true" />
                </div>
                <strong className="relay-name">{name}</strong>
                <span className="relay-state tech-type">{active ? "HIGH · ON" : "OFF"}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function FarmerModuleExplorer() {
  const [activeCrop, setActiveCrop] = useState(0);
  const cropDetails = [
    {
      tab: "Crop Lifecycle & Pest Advisory",
      short: "Crop Guide",
      title: "Crop Lifecycle Management",
      desc: "Wheat and cotton sowing schedules, soil temperature notes, and pest prevention steps.",
      badge: "Core Module",
    },
    {
      tab: "Fertilizer & Soil Dosage Calculator",
      short: "Dosage Calc",
      title: "Fertilizer & Soil Calculator",
      desc: "N-P-K nutrient ratio estimation calculated from soil pH inputs and farm acreage.",
      badge: "Calculator",
    },
    {
      tab: "Government Agricultural Schemes",
      short: "Schemes",
      title: "Government Subsidy Directory",
      desc: "Structured index of direct benefit eligibility, solar pump subsidies, and crop insurance.",
      badge: "Reference",
    },
  ];

  return (
    <div className="sim-panel" aria-label="Farmer Guide Module Explorer">
      <div className="sim-panel-head">
        <span className="tech-type sim-panel-title">Portal Module Explorer</span>
        <span className="tech-type sim-panel-badge">HTML5 · CSS3 · JS</span>
      </div>

      <div className="web-content-preview">
        {cropDetails.map((item, idx) => (
          <button
            key={item.title}
            type="button"
            onClick={() => setActiveCrop(idx)}
            className="mockup-item"
            data-active={activeCrop === idx}
          >
            <span className="mockup-item-title">{item.tab}</span>
            <span className="mockup-item-tag tech-type">{item.short}</span>
          </button>
        ))}
      </div>

      <div className="sim-detail-box">
        <div className="sim-detail-head">
          <strong>{cropDetails[activeCrop].title}</strong>
          <span className="tech-type sim-detail-badge">{cropDetails[activeCrop].badge}</span>
        </div>
        <p>{cropDetails[activeCrop].desc}</p>
      </div>
    </div>
  );
}

function VotingCounterSimulator() {
  const [votes, setVotes] = useState({ a: 0, b: 1 });

  return (
    <div className="sim-panel" aria-label="Digital Voting Machine Counter Simulation">
      <div className="sim-panel-head">
        <span className="tech-type sim-panel-title">CD4026 Counter Simulator</span>
        <button
          type="button"
          onClick={() => setVotes({ a: 0, b: 0 })}
          className="relay-reset-btn tech-type"
        >
          Reset
        </button>
      </div>

      <div className="counter-readout">
        <button
          type="button"
          onClick={() => setVotes((v) => ({ ...v, a: (v.a + 1) % 10 }))}
          className="counter-btn"
          aria-label="Increment Candidate A Vote"
        >
          <span className="counter-label tech-type">Candidate A (+1)</span>
          <div className="counter-digit">{votes.a}</div>
        </button>
        <div className="counter-divider" aria-hidden="true">:</div>
        <button
          type="button"
          onClick={() => setVotes((v) => ({ ...v, b: (v.b + 1) % 10 }))}
          className="counter-btn"
          aria-label="Increment Candidate B Vote"
        >
          <span className="counter-label tech-type">Candidate B (+1)</span>
          <div className="counter-digit">{votes.b}</div>
        </button>
      </div>
    </div>
  );
}

export default function Projects() {
  const featuredList = projects.filter((p) => p.featured);
  const secondary = projects.filter((p) => !p.featured);

  const featuredMedia = {
    1: {
      img: esp32PcbImg,
      width: 488,
      height: 692,
      alt: "Close-up of microcontroller PCB traces and surface-mount gold pads",
      caption: "ESP32 · Wi-Fi · Relay Control",
    },
    2: {
      img: netvistaArqImg,
      width: 1024,
      height: 770,
      alt: "Global computer network nodes exchanging synchronized data streams around a digital Earth visualization",
      caption: "React 18 · Three.js · Python 3.12 · Flask",
    },
    3: {
      img: legalAidImg,
      width: 1024,
      height: 720,
      objectPosition: "76% center",
      alt: "Brass Legal Aid plaque and wooden gavel before warm bokeh scales of justice",
      caption: "React · FastAPI · SQLite FTS5 · ReportLab",
    },
  };

  const secondaryMedia = {
    4: {
      img: farmerGuideImg,
      width: 1200,
      height: 750,
      alt: "Green agricultural crop rows at sunrise representing the Farmer Guide web portal",
      tagline: "Agriculture, guided by the web.",
    },
    5: {
      img: votingHardwareImg,
      width: 536,
      height: 154,
      alt: "Close-up of digital integrated circuits and electronic hardware components",
      tagline: "Counting votes, one clock pulse at a time.",
    },
  };

  return (
    <section id="projects" className="section-shell projects-section" aria-labelledby="projects-title">
      <SectionHeading
        index="03"
        eyebrow="Engineering Projects"
        title={<><span id="projects-title">Practical systems.</span><br /><em>Real-world implementation.</em></>}
        description="Engineering builds across retrieval-grounded AI systems, networked 3D simulation, IoT microcontrollers, web portals, and digital hardware."
      />

      {/* Featured Project Showcases (01 & 02) */}
      {featuredList.map((featured) => {
        const media = featuredMedia[featured.id];
        return (
          <article className="featured-project-card gsap-reveal" key={featured.id}>
            {media && (
              <div className="featured-project-media">
                <img
                  src={media.img}
                  alt={media.alt}
                  width={media.width}
                  height={media.height}
                  style={media.objectPosition ? { objectPosition: media.objectPosition } : undefined}
                  loading="lazy"
                />
                <div className="featured-media-scrim" aria-hidden="true" />
                <span className="featured-media-badge tech-type">Featured · 0{featured.id}</span>
                <span className="featured-media-caption tech-type">{media.caption}</span>
              </div>
            )}

            <div className="featured-project-content">
              <div className="project-copy">
                <div>
                  <span className="tech-type featured-project-cat">{featured.category}</span>
                  <h3 className="display-type">{featured.title}</h3>
                  {featured.subtitle && (
                    <span className="tech-type project-subtitle">{featured.subtitle}</span>
                  )}
                  <p>{featured.description}</p>
                </div>

                <dl className="project-notes">
                  <div>
                    <dt className="tech-type">Purpose</dt>
                    <dd>{featured.why}</dd>
                  </div>
                  <div>
                    <dt className="tech-type">Architecture</dt>
                    <dd>{featured.how}</dd>
                  </div>
                </dl>

                <div className="project-footer">
                  <ul aria-label={`${featured.title} technologies`}>
                    {featured.tags.map((tag) => (
                      <li className="tech-type" key={tag}>{tag}</li>
                    ))}
                  </ul>
                  <div className="project-links">
                    {featured.simulatorUrl && (
                      <a
                        href={featured.simulatorUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link-primary"
                        aria-label={`Launch direct simulator for ${featured.title}`}
                      >
                        Direct Simulator <ArrowUpRightIcon size={14} />
                      </a>
                    )}
                    {featured.liveUrl && (
                      <a
                        href={featured.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={featured.simulatorUrl ? "project-link-secondary" : "project-link-primary"}
                        aria-label={`Open live website for ${featured.title}`}
                      >
                        Live Site <ArrowUpRightIcon size={14} />
                      </a>
                    )}
                    {featured.githubUrl && (
                      <a
                        href={featured.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={featured.simulatorUrl || featured.liveUrl ? "project-link-secondary" : "project-link-primary"}
                        aria-label={`Visit Granth's GitHub for ${featured.title}`}
                      >
                        GitHub Repo <ArrowUpRightIcon size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {featured.visualType === "arq" ? (
                <ArqProtocolSimulator project={featured} />
              ) : featured.visualType === "legal" ? (
                <LegalAidExplorer project={featured} />
              ) : (
                <RelayPinSimulator />
              )}
            </div>
          </article>
        );
      })}

      {/* Secondary Projects Grid (03 & 04) */}
      <div className="secondary-projects-grid">
        {secondary.map((project) => {
          const media = secondaryMedia[project.id];
          return (
            <article className="project-bento-card gsap-reveal" key={project.id}>
              {media && (
                <div className="project-banner-media">
                  <img
                    src={media.img}
                    alt={media.alt}
                    width={media.width}
                    height={media.height}
                    loading="lazy"
                  />
                  <div className="project-banner-scrim" aria-hidden="true" />
                  <span className="project-banner-num tech-type">0{project.id}</span>
                  <span className="project-banner-tagline tech-type">{media.tagline}</span>
                </div>
              )}

              <div className="project-bento-body">
                <div className="project-copy">
                  <div>
                    <span className="tech-type featured-project-cat">{project.category}</span>
                    <h3 className="display-type">{project.title}</h3>
                    <p>{project.description}</p>
                  </div>

                  <dl className="project-notes">
                    <div>
                      <dt className="tech-type">Purpose</dt>
                      <dd>{project.why}</dd>
                    </div>
                    <div>
                      <dt className="tech-type">Architecture</dt>
                      <dd>{project.how}</dd>
                    </div>
                  </dl>
                </div>

                {project.visualType === "web" ? <FarmerModuleExplorer /> : <VotingCounterSimulator />}

                <div className="project-footer">
                  <ul aria-label={`${project.title} technologies`}>
                    {project.tags.map((tag) => (
                      <li className="tech-type" key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <a className="all-work-link display-type gsap-reveal" href="https://github.com/GranthSenjaliya88" target="_blank" rel="noopener noreferrer">
        <span>View full project archive on GitHub</span>
        <ArrowUpRightIcon size={17} />
      </a>
    </section>
  );
}
