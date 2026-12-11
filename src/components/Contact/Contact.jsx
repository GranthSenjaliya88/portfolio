import { useState } from "react";
import { ArrowUpRightIcon, MailIcon, PhoneIcon, PinIcon } from "../Icons";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [feedback, setFeedback] = useState(null);

  const submit = (event) => {
    event.preventDefault();
    const cleanName = form.name.replace(/[\r\n]+/g, " ").trim();
    const cleanEmail = form.email.trim();
    const cleanSubject = form.subject.replace(/[\r\n]+/g, " ").trim();
    const cleanMessage = form.message.trim();

    if (!cleanName) {
      setFeedback({ type: "error", text: "Please enter your name before sending." });
      return;
    }
    if (!EMAIL_PATTERN.test(cleanEmail)) {
      setFeedback({ type: "error", text: "Please enter a valid email address." });
      return;
    }
    if (!cleanMessage) {
      setFeedback({ type: "error", text: "Please enter a brief message before sending." });
      return;
    }

    const subject = cleanSubject || `Portfolio enquiry from ${cleanName}`;
    const body = `From: ${cleanName} (${cleanEmail})\n\n${cleanMessage}`;
    setFeedback({
      type: "success",
      text: "Opening your email application with a pre-filled draft to granthsenjaliya881@gmail.com.",
    });
    window.location.href = `mailto:granthsenjaliya881@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const change = (event) => {
    if (feedback) setFeedback(null);
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-title">
      <div className="contact-top section-shell">
        <div className="contact-kicker tech-type gsap-reveal">
          <span>05</span>
          <span className="contact-kicker-line" />
          <span>Get in Touch / Opportunities</span>
        </div>

        <h2 id="contact-title" className="display-type contact-title gsap-reveal">
          Let’s build<br /><em>something useful.</em>
        </h2>

        <div className="contact-grid">
          <div className="contact-details gsap-reveal">
            <p>
              Open to software engineering internships, entry-level developer roles, and practical collaborations across web and embedded systems.
            </p>
            <ul>
              <li>
                <MailIcon size={18} />
                <div>
                  <span className="tech-type">Direct Email</span>
                  <a href="mailto:granthsenjaliya881@gmail.com">granthsenjaliya881@gmail.com</a>
                </div>
              </li>
              <li>
                <PhoneIcon size={18} />
                <div>
                  <span className="tech-type">Phone / Mobile</span>
                  <a href="tel:+919825106122">+91 98251 06122</a>
                </div>
              </li>
              <li>
                <PinIcon size={18} />
                <div>
                  <span className="tech-type">Current Location</span>
                  <strong>Gujarat, India</strong>
                </div>
              </li>
            </ul>
            <div className="contact-socials">
              <a href="https://github.com/GranthSenjaliya88" target="_blank" rel="noopener noreferrer">
                GitHub <ArrowUpRightIcon size={14} />
              </a>
              <a href="https://in.linkedin.com/in/granth-senjaliya-713323378" target="_blank" rel="me noopener noreferrer">
                LinkedIn <ArrowUpRightIcon size={14} />
              </a>
              <a href="https://leetcode.com/u/Granth88/" target="_blank" rel="noopener noreferrer">
                LeetCode <ArrowUpRightIcon size={14} />
              </a>
            </div>
          </div>

          <form className="contact-form gsap-reveal" noValidate onSubmit={submit}>
            <div className="form-row">
              <label>
                <span className="tech-type">Your Name *</span>
                <input name="name" value={form.name} onChange={change} placeholder="What should I call you?" autoComplete="name" maxLength={120} required />
              </label>
              <label>
                <span className="tech-type">Email Address *</span>
                <input type="email" name="email" value={form.email} onChange={change} placeholder="you@example.com" autoComplete="email" maxLength={160} required />
              </label>
            </div>
            <label>
              <span className="tech-type">Subject</span>
              <input name="subject" value={form.subject} onChange={change} placeholder="Project, opportunity, or general hello" maxLength={160} />
            </label>
            <label>
              <span className="tech-type">Your Message *</span>
              <textarea name="message" value={form.message} onChange={change} placeholder="Tell me about what you have in mind..." rows={5} maxLength={3000} required />
            </label>
            <button type="submit">
              <span>Send Message</span>
              <ArrowUpRightIcon size={16} />
            </button>
            {feedback && (
              <p
                role={feedback.type === "error" ? "alert" : "status"}
                className={`contact-feedback contact-feedback--${feedback.type}`}
              >
                {feedback.text}
              </p>
            )}
            <small>Directly opens your email client addressed to granthsenjaliya881@gmail.com with your details pre-filled.</small>
          </form>
        </div>
      </div>
    </section>
  );
}
