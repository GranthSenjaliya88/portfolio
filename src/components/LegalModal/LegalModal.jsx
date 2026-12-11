import { useEffect, useRef } from "react";
import { CloseIcon } from "../Icons";

const DOCS = {
  privacy: {
    kicker: "Site Policy",
    title: "Privacy Policy",
    paragraphs: [
      "This portfolio website is a static informational site for Granth Senjaliya, hosted on GitHub Pages. It does not set advertising cookies, run behavioral analytics trackers, or store visitor form submissions on a backend server.",
      "When you submit the contact form, your browser opens your local email application (mailto:) with the details you entered so you can send a message directly to granthsenjaliya881@gmail.com.",
      "External links (such as GitHub, LinkedIn, LeetCode, and Google Fonts) are governed by those respective services' privacy practices. For questions, email granthsenjaliya881@gmail.com.",
    ],
  },
  terms: {
    kicker: "Site Notice",
    title: "Terms of Use",
    paragraphs: [
      "All project summaries, code examples, and résumé documents on this website are provided for informational and career evaluation purposes.",
      "This website does not sell products, process payments, or offer paid subscriptions. Interactive project panels in the Projects section are client-side UI simulations illustrating hardware and software logic.",
      "You are welcome to review, link to, or download the provided résumé PDF for recruitment or collaboration enquiries.",
    ],
  },
};

export default function LegalModal({ docType, onClose, returnFocusRef }) {
  const closeRef = useRef(null);
  const dialogRef = useRef(null);
  const doc = DOCS[docType];

  useEffect(() => {
    if (!doc) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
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
        if (trigger?.isConnected) trigger.focus({ preventScroll: true });
      });
    };
  }, [doc, onClose, returnFocusRef]);

  if (!doc) return null;

  return (
    <div
      className="resume-overlay"
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <div
        ref={dialogRef}
        data-lenis-prevent
        className="resume-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="legal-modal-title"
      >
        <div className="resume-dialog-head">
          <div>
            <span className="tech-type">{doc.kicker}</span>
            <h2 id="legal-modal-title" className="display-type">{doc.title}</h2>
          </div>
          <button ref={closeRef} type="button" onClick={onClose} aria-label={`Close ${doc.title}`}>
            <CloseIcon size={18} />
          </button>
        </div>
        <div className="resume-dialog-body">
          {doc.paragraphs.map((text, idx) => (
            <p className="resume-intro" key={idx}>{text}</p>
          ))}
        </div>
      </div>
    </div>
  );
}
