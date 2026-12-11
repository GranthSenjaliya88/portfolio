import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRightIcon, CloseIcon, DownloadIcon } from "../Icons";
import { educationItems } from "../../data/education";
import { projects } from "../../data/projects";

export default function ResumeModal({ isOpen, onClose, returnFocusRef }) {
  const closeRef = useRef(null);
  const dialogRef = useRef(null);
  const university = educationItems.find((item) => item.type === "university");

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab") return;
      const focusable = dialogRef.current?.querySelectorAll('a[href], button:not([disabled])');
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
      requestAnimationFrame(() => {
        const trigger = returnFocusRef.current;
        if (trigger?.isConnected && trigger.getClientRects().length) trigger.focus({ preventScroll: true });
        else document.querySelector('[aria-controls="mobile-menu"]')?.focus({ preventScroll: true });
      });
    };
  }, [isOpen, onClose, returnFocusRef]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div className="resume-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
          <motion.div ref={dialogRef} data-lenis-prevent className="resume-dialog" role="dialog" aria-modal="true" aria-labelledby="resume-title" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 16 }} transition={{ ease: [0.16, 1, 0.3, 1], duration: 0.25 }}>
            <div className="resume-dialog-head">
              <div><span className="tech-type">Resume / Profile</span><h2 id="resume-title" className="display-type">Granth Senjaliya</h2></div>
              <button ref={closeRef} onClick={onClose} aria-label="Close resume"><CloseIcon size={18} /></button>
            </div>
            <div className="resume-dialog-body">
              <p className="resume-intro">Computer Science Engineering student at CHARUSAT, focused on programming, web development, data structures, and connected hardware.</p>
              <div className="resume-columns">
                <div><span className="tech-type resume-label">Education</span><strong>{university.institution}</strong><p>{university.degree} · {university.field}</p><small>{university.period} · {university.batch}</small></div>
                <div><span className="tech-type resume-label">Core stack</span><p>C · C++ · Java · JavaScript · HTML5 · CSS3 · Arduino · ESP32 · Git · Figma</p></div>
              </div>
              <div><span className="tech-type resume-label">Selected work</span><ol className="resume-project-list">{projects.map((p) => (<li key={p.id}>{p.subtitle ? `${p.title} — ${p.subtitle}` : p.title}</li>))}</ol></div>
            </div>
            <div className="resume-dialog-actions">
              <a href="./Granth_Senjaliya_Resume.pdf" download><DownloadIcon size={16} /> Download PDF</a>
              <a href="./Granth_Senjaliya_Resume.pdf" target="_blank" rel="noopener noreferrer"><ArrowUpRightIcon size={16} /> Open PDF</a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
