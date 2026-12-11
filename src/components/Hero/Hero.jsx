import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ArrowDownIcon, ArrowUpRightIcon, PinIcon } from "../Icons";
import { projects } from "../../data/projects";
import profileWebp from "../../assets/images/granth-profile.webp";
import profileSmall from "../../assets/images/granth-profile-480.webp";

const reveal = {
  hidden: { opacity: 1, y: 16 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay, duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function Hero({ onOpenResume }) {
  const imageRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-5, 5]), { stiffness: 200, damping: 24 });
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [5, -5]), { stiffness: 200, damping: 24 });

  const handlePointer = (e) => {
    if (reduceMotion || e.pointerType !== "mouse" || !window.matchMedia("(min-width:1024px) and (pointer:fine)").matches) return;
    const rect = imageRef.current?.getBoundingClientRect();
    if (!rect) return;
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section id="home" className="hero-editorial" aria-labelledby="hero-title">
      <div className="hero-inner">
        <div className="hero-layout">
          <div className="hero-copy">
            <motion.div variants={reveal} initial="hidden" animate="show" custom={0.04} className="hero-status">
              <span className="hero-badge">
                <span className="hero-badge-dot" aria-hidden="true" />
                Available for opportunities
              </span>
              <span className="hero-location">
                <PinIcon size={13} /> Gujarat, India
              </span>
            </motion.div>

            <h1 id="hero-title" className="hero-name">
              <span className="block overflow-hidden pb-1">
                <motion.span className="block" variants={reveal} initial="hidden" animate="show" custom={0.1}>
                  Granth
                </motion.span>
              </span>{" "}
              <span className="block overflow-hidden pb-2">
                <motion.em className="hero-name-accent" variants={reveal} initial="hidden" animate="show" custom={0.16}>
                  Senjaliya
                </motion.em>
              </span>
            </h1>

            <motion.div variants={reveal} initial="hidden" animate="show" custom={0.22} className="hero-roles">
              <span className="hero-role-pill">CSE Student</span>
              <span className="hero-role-pill">Web Engineering</span>
              <span className="hero-role-pill">Embedded &amp; IoT</span>
            </motion.div>

            <motion.div variants={reveal} initial="hidden" animate="show" custom={0.28} className="hero-intro">
              <p>
                Computer Science Engineering student at <strong>CHARUSAT University</strong>. I design and build responsive web applications alongside connected hardware systems using <strong>ESP32 and Arduino</strong>.
              </p>
              <div className="hero-buttons">
                <a href="#projects" className="btn-primary" id="hero-view-work-btn">
                  View Projects <ArrowDownIcon size={15} />
                </a>
                <a
                  href="./Granth_Senjaliya_Resume.pdf"
                  onClick={onOpenResume}
                  className="btn-secondary"
                  id="hero-resume-btn"
                >
                  Download Resume <ArrowUpRightIcon size={15} />
                </a>
              </div>
            </motion.div>
          </div>

          <motion.div variants={reveal} initial="hidden" animate="show" custom={0.15} className="hero-portrait">
            <motion.div
              ref={imageRef}
              onPointerMove={handlePointer}
              onPointerLeave={handleLeave}
              style={reduceMotion ? undefined : { rotateX, rotateY, transformPerspective: 1000 }}
              className="portrait-frame"
            >
              <img
                src={profileWebp}
                srcSet={`${profileSmall} 479w, ${profileWebp} 767w`}
                sizes="(min-width:1024px) 35vw, (min-width:540px) 500px, calc(100vw - 40px)"
                alt="Granth Senjaliya, CSE student and developer"
                width="767"
                height="1024"
                fetchPriority="high"
                className="h-full w-full object-cover"
              />
            </motion.div>

            <div className="portrait-meta-strip">
              <div>
                <span className="tech-type portrait-meta-label">Academic Track</span>
                <span className="portrait-meta-value">B.Tech CSE · CHARUSAT (2025 - 2029)</span>
              </div>
              <a
                href="https://github.com/GranthSenjaliya88"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Granth's GitHub profile"
                className="portrait-github-link"
              >
                GitHub <ArrowUpRightIcon size={14} />
              </a>
            </div>
          </motion.div>
        </div>

        <div className="hero-highlights">
          <div className="hero-highlight-item">
            <span className="tech-type">Focus</span>
            <strong>Software &amp; Connected Hardware</strong>
          </div>
          <div className="hero-highlight-item">
            <span className="tech-type">Core Languages</span>
            <strong>C, C++, Java, JavaScript</strong>
          </div>
          <div className="hero-highlight-item">
            <span className="tech-type">Microcontrollers</span>
            <strong>ESP32, ESP8266, Arduino</strong>
          </div>
          <div className="hero-highlight-item">
            <span className="tech-type">Portfolio Builds</span>
            <strong>{projects.length} Documented Engineering Projects</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
