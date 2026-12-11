import { lazy, Suspense, useCallback, useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Projects from "./components/Projects/Projects";
import Skills from "./components/Skills/Skills";
import Education from "./components/Education/Education";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import SectionDivider from "./components/SectionDivider/SectionDivider";
import SmoothScroll from "./components/SmoothScroll/SmoothScroll";
import ScrollProgress from "./components/ScrollProgress/ScrollProgress";
import BackToTop from "./components/BackToTop/BackToTop";
import SideRays from "./components/SideRays/SideRays";
import IntroCurtain from "./components/IntroCurtain/IntroCurtain";
import { useActiveNav } from "./hooks/useActiveNav";
import { useGsapReveal } from "./hooks/useGsapReveal";

const ResumeModal = lazy(() => import("./components/ResumeModal/ResumeModal"));
const LegalModal = lazy(() => import("./components/LegalModal/LegalModal"));

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const [raysReady, setRaysReady] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [legalDoc, setLegalDoc] = useState(null);
  const returnFocusRef = useRef(null);
  const legalReturnFocusRef = useRef(null);
  const activeSection = useActiveNav();
  const scopeRef = useRef(null);
  useGsapReveal(scopeRef);

  const handleRevealStart = useCallback(() => setRaysReady(true), []);
  const handleIntroComplete = useCallback(() => {
    setRaysReady(true);
    setIntroDone(true);
  }, []);

  const openResume = useCallback((event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    returnFocusRef.current = event.currentTarget;
    setResumeOpen(true);
  }, []);
  const closeResume = useCallback(() => setResumeOpen(false), []);

  const openLegal = useCallback((docType, event) => {
    event?.preventDefault();
    legalReturnFocusRef.current = event?.currentTarget || null;
    setLegalDoc(docType);
  }, []);
  const closeLegal = useCallback(() => setLegalDoc(null), []);

  const anyModalOpen = resumeOpen || Boolean(legalDoc);

  return (
    <MotionConfig reducedMotion="user">
      <div ref={scopeRef} className="new-portfolio-shell">
        <IntroCurtain onRevealStart={handleRevealStart} onComplete={handleIntroComplete} />

        <div className="site-bg-rays" aria-hidden="true">
          {raysReady && (
            <SideRays
              rayColor1="#FFC46B"
              rayColor2="#96c8ff"
              blend={0.5}
              origin="top-right"
              speed={2.5}
              intensity={2.2}
              spread={2.4}
              density={5}
              falloff={0.85}
              glow={1.15}
              followMouse={true}
              intro={false}
              opacity={1}
            />
          )}
        </div>

        <div className="site-content-layer" inert={anyModalOpen || undefined}>
          <a className="skip-link" href="#main-content">Skip to main content</a>
          <SmoothScroll paused={anyModalOpen || !introDone} />
          <ScrollProgress />
          <Navbar activeSection={activeSection} onOpenResume={openResume} />
          <main id="main-content" tabIndex={-1}>
            <Hero onOpenResume={openResume} />
            <SectionDivider />
            <About />
            <SectionDivider />
            <Skills />
            <SectionDivider />
            <Projects />
            <SectionDivider />
            <Education />
            <SectionDivider />
            <Contact />
          </main>
          <Footer onOpenResume={openResume} onOpenLegal={openLegal} />
          <BackToTop />
        </div>
        <Suspense fallback={null}>
          {resumeOpen && <ResumeModal isOpen onClose={closeResume} returnFocusRef={returnFocusRef} />}
          {legalDoc && <LegalModal docType={legalDoc} onClose={closeLegal} returnFocusRef={legalReturnFocusRef} />}
        </Suspense>
      </div>
    </MotionConfig>
  );
}
