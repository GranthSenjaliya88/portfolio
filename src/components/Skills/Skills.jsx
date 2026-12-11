import { ArrowUpRightIcon } from "../Icons";
import SectionHeading from "../SectionHeading/SectionHeading";
import { skillCategories } from "../../data/skills";

export default function Skills() {
  return (
    <section id="skills" className="skills-section" aria-labelledby="skills-title">
      <div className="section-shell">
        <SectionHeading
          index="02"
          eyebrow="Technical Stack"
          title={<><span id="skills-title">Core technologies.</span><br /><em>Practical tools.</em></>}
          description="A structured skill set spanning systems programming, web engineering, and connected embedded hardware."
        />

        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <article className="skill-card gsap-reveal" key={category.id}>
              <div className="skill-card-head">
                <span className="tech-type skill-card-num">0{index + 1}</span>
                <span className="tech-type skill-card-tag">{category.title}</span>
              </div>

              <h3 className="display-type">{category.title}</h3>
              <p className="skill-card-summary">{category.summary}</p>

              <ul>
                {category.skills.map((skill) => (
                  <li className="skill-pill" key={skill}>
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="practice-band gsap-reveal">
          <div>
            <span className="tech-type">Problem Solving</span>
            <h3 className="display-type">Data Structures &amp; Algorithms</h3>
          </div>
          <p>
            Regular practice across Arrays, Strings, Linked Lists, Trees, Two Pointers, Stacks, Queues, and Recursion.
          </p>
          <a href="https://leetcode.com/u/Granth88/" target="_blank" rel="noopener noreferrer">
            LeetCode Profile <ArrowUpRightIcon size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}
