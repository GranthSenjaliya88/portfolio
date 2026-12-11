import { ArrowUpRightIcon } from "../Icons";
import SectionHeading from "../SectionHeading/SectionHeading";
import { educationItems } from "../../data/education";

export default function Education() {
  return (
    <section id="education" className="section-shell journey-section" aria-labelledby="journey-title">
      <SectionHeading
        index="04"
        eyebrow="Academic Journey"
        title={<><span id="journey-title">Continuous learning.</span><br /><em>Hands-on practice.</em></>}
        description="Formal computer science education and the practical engineering work built alongside it."
      />

      <div className="journey-layout">
        <div className="education-stack">
          {educationItems.map((item, index) => {
            const isActive = item.status === "active";
            return (
              <article
                className="education-card gsap-reveal"
                data-active={isActive}
                key={item.id}
              >
                <div className="education-card-header">
                  <span className="tech-type education-index">0{index + 1}</span>
                  <div className="education-card-title-group">
                    <div className="education-header-top">
                      <h3 className="display-type education-institution">
                        {item.institution}
                      </h3>
                      <span className="education-date-badge tech-type">
                        {item.period}
                      </span>
                    </div>
                    <p className="education-degree-text">
                      {item.degree} · <span>{item.field}</span>
                    </p>
                  </div>
                </div>

                <div className="education-card-body">
                  <div className="education-status-row">
                    <span className="education-status-pill tech-type" data-active={isActive}>
                      {isActive && <span className="status-dot" aria-hidden="true" />}
                      {item.statusLabel}
                    </span>
                    <span className="education-batch-badge tech-type">
                      {item.batch}
                    </span>
                  </div>

                  {item.highlights?.length > 0 && (
                    <ul className="education-tags" aria-label={`${item.institution} key coursework`}>
                      {item.highlights.map((highlight) => (
                        <li className="education-tag-pill tech-type" key={highlight}>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <aside className="journey-aside gsap-reveal">
          <span className="tech-type journey-aside-kicker">Continuous Practice</span>
          <h3 className="display-type">
            Putting coursework to work in real builds.
          </h3>
          <p>
            Coursework, algorithmic problem solving, web engineering, and embedded IoT projects share one workflow: learn the concept, write the code or wire the circuit, test edge cases, and refine.
          </p>
          <a
            href="https://leetcode.com/u/Granth88/"
            target="_blank"
            rel="noopener noreferrer"
            className="journey-aside-btn"
          >
            Problem-Solving Profile <ArrowUpRightIcon size={15} />
          </a>
        </aside>
      </div>
    </section>
  );
}
