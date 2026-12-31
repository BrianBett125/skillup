import { Link } from "react-router-dom";
import { LuCheck, LuLock } from "react-icons/lu";

const FEATURES = [
  "6-level training roadmap",
  "All workout exercises",
  "XP + streaks + badges",
  "Progress profile",
  "Mobile-first experience",
];

export default function CheckoutPage() {
  return (
    <section className="dashboard-shell">
      <div className="container" style={{ paddingTop: "36px" }}>
        <div className="checkout-grid">
          <div className="card" style={{ padding: "32px" }}>
            <div className="kicker">SKILLUP FULL ACCESS</div>
            <h1 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 900, letterSpacing: "-0.04em", marginTop: "8px" }}>
              Unlock the complete program.
            </h1>
            <p className="muted" style={{ marginTop: "12px", lineHeight: 1.6, fontSize: "15px" }}>
              One payment. Full training access. No fake checkout here—the payment provider
              needs to be connected before this button can charge anyone.
            </p>
            <div className="price" style={{ marginTop: "24px", marginBottom: "22px" }}>
              €4.99 <small>one-time</small>
            </div>
            <ul style={{ listStyle: "none", display: "grid", gap: "12px" }}>
              {FEATURES.map((item) => (
                <li key={item} style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "15px" }}>
                  <LuCheck size={16} color="var(--lime)" /> {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="card" style={{ padding: "32px", alignSelf: "start" }}>
            <span className="pill" style={{ fontSize: "11px" }}>
              <LuLock size={12} /> PAYMENT INTEGRATION REQUIRED
            </span>
            <h2 style={{ fontSize: "20px", fontWeight: 900, marginTop: "16px" }}>Secure checkout</h2>
            <p className="muted" style={{ fontSize: "14px", lineHeight: 1.6, marginTop: "8px" }}>
              Stripe Checkout is the recommended production path. Until Stripe is configured with
              your account, this page intentionally does not claim that a payment has happened.
            </p>
            <div className="notice" style={{ marginTop: "18px", marginBottom: "20px" }}>
              Next: add Stripe keys, create a Checkout Session on the server, then redirect the
              customer to Stripe. After Stripe confirms payment via webhook, mark the user as paid
              in Supabase.
            </div>
            <button type="button" className="btn-primary" disabled style={{ width: "100%" }}>
              UNLOCK — €4.99
            </button>
            <Link to="/dashboard" className="btn-secondary" style={{ width: "100%", marginTop: "10px" }}>
              Continue with free preview
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
