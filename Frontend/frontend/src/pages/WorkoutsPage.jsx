import { Link } from "react-router-dom";
import { LuArrowRight, LuClock, LuSparkles } from "react-icons/lu";
import { WORKOUTS } from "../data/skillupData";

export default function WorkoutsPage() {
  return (
    <section className="dashboard-shell">
      <div className="container">
        <div style={{ marginBottom: "28px" }}>
          <div className="kicker">TRAINING LIBRARY</div>
          <h1 className="page-title">
            Choose your <span className="lime-text">session.</span>
          </h1>
          <p className="muted" style={{ marginTop: "10px" }}>
            Short, focused sessions you can actually repeat.
          </p>
        </div>

        <div className="cards-2">
          {WORKOUTS.map((workout) => (
            <div key={workout.slug} className="card" style={{ padding: "24px", display: "flex", flexDirection: "column" }}>
              <div>
                <span className="pill" style={{ fontSize: "11px" }}>LEVEL {workout.level}</span>
              </div>
              <h2 style={{ fontSize: "22px", fontWeight: 900, marginTop: "14px" }}>{workout.title}</h2>
              <p className="muted" style={{ fontSize: "14px", marginTop: "8px", lineHeight: 1.5, flex: 1 }}>
                {workout.summary}
              </p>
              <div style={{ display: "flex", gap: "8px", marginTop: "16px", marginBottom: "18px" }}>
                <span className="pill">
                  <LuClock size={12} /> {workout.duration} min
                </span>
                <span className="pill">
                  <LuSparkles size={12} /> {workout.exercises.length} drills
                </span>
              </div>
              <Link to={`/workouts/${workout.slug}`} className="btn-secondary" style={{ width: "100%" }}>
                View workout <LuArrowRight size={14} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
