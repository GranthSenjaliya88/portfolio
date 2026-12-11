import { useState } from "react";

const CASE_PRESETS = {
  tenancy: {
    id: "tenancy",
    label: "Tenancy Dispute",
    meta: "Delhi State Law · PDF Draft",
    intakeEn: "Landlord withholding ₹45,000 security deposit two months after vacating apartment in Delhi.",
    intakeHi: "दिल्ली में किराये का घर खाली करने के दो महीने बाद मकान मालिक ₹45,000 सिक्योरिटी डिपॉज़िट नहीं लौटा रहा।",
    jurisdiction: "Delhi Rent & Tenancy Corpus + Central Contract Principles",
    clarifier: "Was a written lease & handover receipt signed with deposit terms? (Question 1 of 3)",
    statute: "Delhi Rent Control Act · State Applicability Checked",
    citationStatus: "Verified in SQLite FTS5",
    checklist: [
      "Signed rental agreement & security deposit receipt (₹45,000)",
      "Move-out inspection photos & key handover timestamp",
      "Written notice / WhatsApp messages requesting refund",
    ],
    draftStatus: "Formal Notice Draft · Completeness 88% · Devanagari & ₹ PDF Ready",
  },
  wages: {
    id: "wages",
    label: "Unpaid Wages",
    meta: "Central Statute · Employment",
    intakeEn: "Employer delayed last two months of salary after resignation despite completed handover.",
    intakeHi: "इस्तीफे और पूरा हैंडओवर करने के बाद भी कंपनी ने दो महीने का वेतन रोक रखा है।",
    jurisdiction: "Central Labour Statutes (India-Wide Applicability)",
    clarifier: "Were you on regular payroll or fixed-term contract, and is formal exit proof saved? (Question 1 of 3)",
    statute: "Payment of Wages / Industrial Rights · Central Law Active",
    citationStatus: "Verified Against Corpus",
    checklist: [
      "Offer letter, payslips & bank statements showing missed credits",
      "Resignation email & manager acknowledgment",
      "Written demand notice log with due settlement dates",
    ],
    draftStatus: "Salary Recovery Demand · Completeness 91% · PDF Export Ready",
  },
  consumer: {
    id: "consumer",
    label: "Consumer & Fraud",
    meta: "Central Statute · Evidence Plan",
    intakeEn: "Defective electronics item and unauthorized UPI debit with support ticket closed without refund.",
    intakeHi: "खराब प्रोडक्ट और अनधिकृत UPI पेमेंट के बाद भी कस्टमर सपोर्ट ने रिफंड के बिना टिकट बंद कर दिया।",
    jurisdiction: "Central Consumer Protection + Cyber Financial Reporting Path",
    clarifier: "Was the payment disputed within 24 hours on bank helpline / 1930 portal? (Question 1 of 3)",
    statute: "Consumer Protection Act, 2019 · Central Statute Verified",
    citationStatus: "Verified Against Corpus",
    checklist: [
      "GST invoice, order ID & defective item timestamped video",
      "UPI transaction UTR & bank dispute acknowledgment",
      "Closed support transcript proving denial of resolution",
    ],
    draftStatus: "Consumer Grievance Notice · Completeness 94% · PDF Export Ready",
  },
};

export default function LegalAidExplorer({ project }) {
  const [activeTab, setActiveTab] = useState("pipeline");
  const [presetId, setPresetId] = useState("tenancy");
  const [lang, setLang] = useState("en");

  const preset = CASE_PRESETS[presetId];

  return (
    <div className="arq-sim-box" aria-label="LegalAId Grounded Retrieval Architecture Explorer">
      <div className="arq-sim-head">
        <span className="tech-type relay-sim-kicker">Interactive Demo · Retrieval &amp; Citation Pipeline</span>
        <div className="arq-tabs" role="tablist" aria-label="LegalAId Explorer Views">
          {[
            { id: "pipeline", label: "Pipeline Demo" },
            { id: "domains", label: "Domains & Scope" },
            { id: "arch", label: "Architecture" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="arq-tab-btn tech-type"
              data-active={activeTab === tab.id}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {activeTab === "pipeline" && (
        <div className="arq-sim-body">
          <div className="arq-scenarios" role="group" aria-label="Sample Legal Dispute Cases">
            {Object.values(CASE_PRESETS).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setPresetId(item.id)}
                className="arq-scenario-btn"
                data-active={presetId === item.id}
              >
                <span className="arq-scenario-name">{item.label}</span>
                <span className="arq-scenario-meta tech-type">{item.meta}</span>
              </button>
            ))}
          </div>

          <div className="legal-intake-card">
            <div className="legal-intake-top">
              <span className="tech-type arq-arch-kicker">1 · Case Intake (Sanitized)</span>
              <div className="legal-lang-group" role="group" aria-label="Preview intake language">
                {[
                  { code: "en", label: "English" },
                  { code: "hi", label: "हिन्दी" },
                ].map((opt) => (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => setLang(opt.code)}
                    className="arq-tab-btn tech-type"
                    data-active={lang === opt.code}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
            <p className="legal-intake-text">{lang === "hi" ? preset.intakeHi : preset.intakeEn}</p>
            <span className="tech-type legal-clarifier">Missing-Fact Ranker: {preset.clarifier}</span>
          </div>

          <div className="legal-pipeline-grid">
            <div className="legal-step-card" data-verified="true">
              <div className="legal-step-head">
                <span className="tech-type arq-node-role">2 · SQLite FTS5 + Citation Check</span>
                <span className="tech-type legal-verified-tag">{preset.citationStatus}</span>
              </div>
              <strong className="legal-step-title">{preset.statute}</strong>
              <span className="tech-type legal-step-meta">{preset.jurisdiction}</span>
            </div>

            <div className="legal-step-card">
              <div className="legal-step-head">
                <span className="tech-type arq-node-role">3 · Evidence Checklist &amp; Draft</span>
                <span className="tech-type legal-draft-tag">ReportLab PDF</span>
              </div>
              <ul className="legal-checklist">
                {preset.checklist.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <span className="tech-type legal-step-meta">{preset.draftStatus}</span>
            </div>
          </div>
        </div>
      )}

      {activeTab === "domains" && (
        <div className="arq-sim-body">
          <div className="legal-domain-grid">
            {project.legalDomains.map((domain, idx) => (
              <div className="legal-domain-item" key={domain}>
                <span className="tech-type legal-domain-num">0{idx + 1}</span>
                <strong>{domain}</strong>
              </div>
            ))}
          </div>

          <div className="arq-arch-card">
            <span className="tech-type arq-arch-kicker">Corpus Scope &amp; Informational Disclaimer</span>
            <p>{project.scopeNote}</p>
          </div>
        </div>
      )}

      {activeTab === "arch" && (
        <div className="arq-arch-grid">
          <div className="arq-arch-card">
            <span className="tech-type arq-arch-kicker">Frontend Client</span>
            <p>
              React &amp; TypeScript interface supporting bilingual Hindi/English case intake, up to 3 targeted clarification prompts, completeness tracking, and one-click Delete My Case purge.
            </p>
            <div className="arq-mini-pills">
              {project.fullStack.frontend.map((item) => (
                <span className="tech-type" key={item}>{item}</span>
              ))}
            </div>
          </div>

          <div className="arq-arch-card">
            <span className="tech-type arq-arch-kicker">Python Retrieval &amp; PDF Engine</span>
            <p>
              FastAPI service backed by SQLAlchemy &amp; SQLite FTS5/BM25 search checks state applicability and active law versions before ReportLab generates Devanagari + ₹ drafts.
            </p>
            <div className="arq-mini-pills">
              {project.fullStack.backend.map((item) => (
                <span className="tech-type" key={item}>{item}</span>
              ))}
            </div>
          </div>

          <div className="arq-arch-foot">
            <div>
              <span className="tech-type arq-arch-kicker">Safeguards &amp; Privacy</span>
              <p>{project.safeguards}</p>
            </div>
            <div>
              <span className="tech-type arq-arch-kicker">Scope Notice</span>
              <p>{project.scopeNote}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
