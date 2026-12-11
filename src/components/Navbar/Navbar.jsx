import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CloseIcon, FileIcon, MenuIcon } from "../Icons";

const NAV_ITEMS = [
  { id: "about",     label: "About"     },
  { id: "skills",    label: "Skills"    },
  { id: "projects",  label: "Projects"  },
  { id: "education", label: "Education" },
  { id: "contact",   label: "Contact"   },
];

export default function Navbar({ activeSection, onOpenResume }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => { if (desktop.matches) setMenuOpen(false); };
    const closeOnEscape  = (e) => { if (e.key === "Escape") { setMenuOpen(false); menuButtonRef.current?.focus(); } };
    desktop.addEventListener("change", closeOnDesktop);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      desktop.removeEventListener("change", closeOnDesktop);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  return (
    <header className={`editorial-nav fixed inset-x-0 top-0 z-[1000] transition-colors duration-200 ${scrolled ? "nav-glass" : ""}`}>
      <nav className="mx-auto flex h-[76px] max-w-[1360px] items-center justify-between px-5 md:px-8 lg:px-12" aria-label="Main navigation">
        <a
          href="#home"
          className="group flex items-center gap-3 text-left"
          onClick={() => setMenuOpen(false)}
          aria-label="Granth Senjaliya, home"
        >
          <span className="nav-logo-mark">GS</span>
          <span className="hidden leading-none sm:block">
            <span className="display-type block text-[15px] font-bold tracking-tight" style={{ color: "var(--nav-text)" }}>
              Granth Senjaliya
            </span>
            <span className="tech-type mt-0.5 block text-[10px] tracking-[.12em] uppercase" style={{ color: "var(--nav-muted)" }}>
              CSE · Web &amp; IoT
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-5 lg:flex">
          {NAV_ITEMS.map((item, index) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="signal-link tech-type text-[11px] font-semibold uppercase tracking-[.12em]"
                data-active={activeSection === item.id}
                aria-current={activeSection === item.id ? "location" : undefined}
              >
                <span className="mr-1.5" style={{ color: "var(--nav-muted)" }}>0{index + 1}</span>
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="./Granth_Senjaliya_Resume.pdf"
            onClick={onOpenResume}
            className="nav-resume-btn"
          >
            <FileIcon size={14} /> Resume
          </a>
        </div>

        <button
          ref={menuButtonRef}
          className="mobile-menu-btn lg:hidden"
          onClick={() => setMenuOpen((o) => !o)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <CloseIcon size={19} /> : <MenuIcon size={19} />}
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-x-4 top-[76px] lg:hidden"
          >
            {NAV_ITEMS.map((item, index) => (
              <a
                href={`#${item.id}`}
                key={item.id}
                onClick={() => setMenuOpen(false)}
                className="mobile-menu-link"
              >
                {item.label}
                <span className="tech-type text-[10px]" style={{ color: "var(--ink-4)" }}>0{index + 1}</span>
              </a>
            ))}
            <a
              href="./Granth_Senjaliya_Resume.pdf"
              onClick={(e) => { setMenuOpen(false); onOpenResume(e); }}
              className="mobile-resume-btn"
            >
              <FileIcon size={15} /> Open Resume
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
