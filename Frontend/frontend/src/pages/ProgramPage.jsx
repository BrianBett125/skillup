import { Link } from "react-router-dom";
import { LuArrowRight, LuLock, LuPlay, LuZap } from "react-icons/lu";
import { WORKOUTS } from "../data/skillupData";

export default function ProgramPage() {
  return (
    <section className="dashboard-shell">
      <div className="container">
        <div style={{ marginBottom: "28px" }}>
          <div className="kicker">THE SKILLUP ROADMAP</div>
          <h1 className="page-title">
            Six levels. <span className="lime-text">Zero guesswork.</span>
          </h1>
          <p className="muted" style={{ maxWidth: "640px", marginTop: "12px", lineHeight: 1.6 }}>
            Progress from fundamentals to high-level decision making. Each level contains focused
            workouts and exercises with clear objectives.
          </p>
        </div>

        <div style={{ display: "grid", gap: "16px" }}>
          {WORKOUTS.map((workout) => (
            <div key={workout.slug} className="card" style={{ padding: "24px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px", flexWrap: "wrap" }}>
                <div>
                  <div className="kicker">LEVEL {workout.level}</div>
                  <h2 style={{ fontSize: "24px", fontWeight: 900, marginTop: "4px" }}>
                    {workout.levelName}
                  </h2>
                  <p className="muted" style={{ fontSize: "14px", marginTop: "4px" }}>
                    {workout.category} · {workout.duration} min starter session
                  </p>
                </div>
                {workout.availableInPreview ? (
                  <span className="pill pill-lime">
                    <LuZap size={12} /> Available
                  </span>
                ) : (
                  <span className="pill">
                    <LuLock size={12} /> Locked in preview
                  </span>
                )}
              </div>

              <div className="workout-row" style={{ marginTop: "16px", paddingTop: "16px", borderTop: "1px solid var(--line)" }}>
                <div className="thumb">
                  <LuPlay size={18} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 800, fontSize: "16px" }}>{workout.title}</div>
                  <div className="muted" style={{ fontSize: "13px", marginTop: "2px" }}>
                    {workout.duration} min · {workout.exercises.length} exercises · {workout.category}
                  </div>
                </div>
                {workout.availableInPreview ? (
                  <Link to={`/workouts/${workout.slug}`} className="btn-secondary" style={{ padding: "9px 14px", fontSize: "13px" }}>
                    Open <LuArrowRight size={14} />
                  </Link>
                ) : (
                  <Link to={`/workouts/${workout.slug}`} className="muted" aria-label={`Preview ${workout.title}`}>
                    <LuLock size={18} />
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="notice" style={{ marginTop: "20px" }}>
          Preview mode is intentionally limited. Connect real authentication + payment before unlocking the full library for customers.
        </div>
      </div>
    </section>
  );
}
