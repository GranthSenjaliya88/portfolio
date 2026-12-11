import { ArrowUpRightIcon } from "../Icons";
import SectionHeading from "../SectionHeading/SectionHeading";

const specs = [
  { label: "Education", value: "B.Tech CSE · CHARUSAT (2025 - 2029)" },
  { label: "Software Stack", value: "C, C++, Java, JavaScript, Responsive Web" },
  { label: "Embedded & IoT", value: "ESP32, ESP8266, Arduino, Relays & Sensors" },
  { label: "CS Fundamentals", value: "DSA, Object-Oriented Design, OS, Databases" },
];

const architectureLayers = [
  {
    step: "01",
    name: "Web & Interface Layer",
    scope: "Frontend / UI",
    detail: "Semantic HTML5, CSS3, responsive layouts, DOM state, and structured user input.",
  },
  {
    step: "02",
    name: "Algorithmic Core",
    scope: "Logic & Data",
    detail: "Data structures, state transitions, input validation, and predictable control flow.",
  },
  {
    step: "03",
    name: "Embedded & Hardware Layer",
    scope: "ESP32 / Digital",
    detail: "Microcontroller firmware, wireless local networking, GPIO switching, and digital ICs.",
  },
];

export default function About() {
  return (
    <section id="about" className="section-shell about-section" aria-labelledby="about-title">
      <SectionHeading
        index="01"
        eyebrow="Engineering Philosophy"
        title={<><span id="about-title">Engineering mindset.</span><br /><em>Hands-on implementation.</em></>}
        description="Combining core computer science fundamentals with practical embedded systems and responsive web development."
      />

      <div className="about-grid">
        <div className="about-copy gsap-reveal">
          <p className="about-lead display-type">
            Turning software algorithms and hardware logic into reliable, practical digital systems.
          </p>
          <div className="about-body">
            <p>
              At CHARUSAT University, my coursework is grounded in computer science fundamentals: data structures, algorithmic problem solving, object-oriented programming, operating systems, database management, and digital electronics.
            </p>
            <p>
              Alongside coursework, I build connected IoT prototypes using ESP32 microcontrollers and develop responsive web applications. I focus on clear system structure, low-level hardware constraints, and maintainable code.
            </p>
          </div>
          <a className="text-link" href="#projects">
            Explore engineering projects <ArrowUpRightIcon size={15} />
          </a>
        </div>

        <div className="about-visual gsap-reveal">
          <div className="about-architecture-card">
            <div className="about-arch-head">
              <span className="tech-type about-arch-title">System Architecture Flow</span>
              <span className="tech-type about-arch-tag">Web to Hardware</span>
            </div>

            <div className="about-arch-layers">
              {architectureLayers.map((layer) => (
                <div className="arch-layer-box" key={layer.step}>
                  <div className="arch-layer-top">
                    <span className="arch-layer-name">
                      <span className="tech-type arch-layer-step">{layer.step}</span>
                      {layer.name}
                    </span>
                    <span className="tech-type arch-layer-scope">{layer.scope}</span>
                  </div>
                  <p>{layer.detail}</p>
                </div>
              ))}
            </div>

            <div className="about-arch-foot">
              <span className="tech-type">Principle: Understand fundamentals, then build and test in hardware or code.</span>
            </div>
          </div>
        </div>
      </div>

      <dl className="facts-ledger gsap-reveal" aria-label="Engineering summary specifications">
        {specs.map(({ label, value }) => (
          <div className="facts-ledger-item" key={label}>
            <dt className="tech-type">{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
