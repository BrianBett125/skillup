import { HELP_FAQS } from "../data/skillupData";

export default function FaqPage() {
  return (
    <section className="dashboard-shell">
      <div className="container">
        <div style={{ marginBottom: "28px" }}>
          <div className="kicker">HELP CENTER</div>
          <h1 className="page-title">
            Frequently asked <span className="lime-text">questions.</span>
          </h1>
        </div>
        <div style={{ display: "grid", gap: "12px", maxWidth: "820px" }}>
          {HELP_FAQS.map((item) => (
            <details key={item.q} className="faq-item">
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
