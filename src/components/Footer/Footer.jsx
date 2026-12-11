import { ArrowUpRightIcon, FileIcon } from "../Icons";

export default function Footer({ onOpenResume, onOpenLegal }) {
  const links = ["about", "skills", "projects", "education", "contact"];

  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <a className="footer-brand display-type" href="#home" aria-label="Granth Senjaliya, home">
            GS<span>.</span>
          </a>
          <p>Granth Senjaliya: CSE student, web developer, problem solver, and IoT builder based in Gujarat, India.</p>
        </div>
        <div>
          <span className="tech-type footer-label">Navigate</span>
          {links.map((link) => (
            <a key={link} href={`#${link}`}>
              {link.charAt(0).toUpperCase() + link.slice(1)}
            </a>
          ))}
        </div>
        <div>
          <span className="tech-type footer-label">Connect</span>
          <a href="mailto:granthsenjaliya881@gmail.com">
            Email <ArrowUpRightIcon size={13} />
          </a>
          <a href="https://github.com/GranthSenjaliya88" target="_blank" rel="noopener noreferrer">
            GitHub <ArrowUpRightIcon size={13} />
          </a>
          <a href="https://in.linkedin.com/in/granth-senjaliya-713323378" target="_blank" rel="me noopener noreferrer">
            LinkedIn <ArrowUpRightIcon size={13} />
          </a>
          <a href="https://leetcode.com/u/Granth88/" target="_blank" rel="noopener noreferrer">
            LeetCode <ArrowUpRightIcon size={13} />
          </a>
          <a href="./Granth_Senjaliya_Resume.pdf" onClick={onOpenResume}>
            Resume <FileIcon size={13} />
          </a>
        </div>
      </div>
      <div className="footer-bottom tech-type">
        <span>© {new Date().getFullYear()} Granth Senjaliya</span>
        <div className="footer-legal-links">
          <button type="button" onClick={(e) => onOpenLegal("privacy", e)}>Privacy Policy</button>
          <button type="button" onClick={(e) => onOpenLegal("terms", e)}>Terms of Use</button>
        </div>
        <span>Gujarat, India</span>
      </div>
    </footer>
  );
}
