import { Link } from "react-router-dom";
import { LuFlame, LuTrophy, LuUser } from "react-icons/lu";
import { INITIAL_ACHIEVEMENTS } from "../data/skillupData";
import { useSkillup } from "../context/SkillupContext";
import { getLevelInfo } from "../state/progressStore";

export default function ProfilePage() {
  const { state } = useSkillup();
  const levelInfo = getLevelInfo(state.xp);

  return (
    <section className="dashboard-shell">
      <div className="container">
        <div className="card" style={{ padding: "24px", display: "flex", alignItems: "center", gap: "18px", marginBottom: "16px" }}>
          <div className="icon-box" style={{ width: "64px", height: "64px", borderRadius: "18px" }}>
            <LuUser size={28} />
          </div>
          <div>
            <div className="kicker">PLAYER PROFILE</div>
            <h1 style={{ fontSize: "30px", fontWeight: 900, marginTop: "2px" }}>{state.username}</h1>
            <p className="muted" style={{ fontSize: "14px", marginTop: "2px" }}>
              {state.position} · {state.experienceLevel} · Goal: {state.mainGoal}
            </p>
          </div>
        </div>

        <div className="cards-3" style={{ marginBottom: "16px" }}>
          <div className="card" style={{ padding: "22px" }}>
            <div style={{ fontSize: "11px", letterSpacing: "0.1em", color: "var(--muted)", fontWeight: 800 }}>
              LEVEL
            </div>
            <div style={{ fontSize: "34px", fontWeight: 900, marginTop: "8px" }}>{levelInfo.level}</div>
            <div className="progress" style={{ marginTop: "14px" }}>
              <span style={{ width: `${levelInfo.progressPercent}%` }} />
            </div>
          </div>

          <div className="card" style={{ padding: "22px" }}>
            <div style={{ fontSize: "11px", letterSpacing: "0.1em", color: "var(--muted)", fontWeight: 800 }}>
              XP
            </div>
            <div style={{ fontSize: "34px", fontWeight: 900, marginTop: "8px" }}>{state.xp}</div>
            <div className="muted" style={{ fontSize: "12px", marginTop: "6px" }}>Total earned</div>
          </div>

          <div className="card" style={{ padding: "22px" }}>
            <div style={{ fontSize: "11px", letterSpacing: "0.1em", color: "var(--muted)", fontWeight: 800 }}>
              STREAK
            </div>
            <div style={{ fontSize: "34px", fontWeight: 900, marginTop: "8px" }}>{state.streakDays}</div>
            <div style={{ marginTop: "4px" }}>
              <LuFlame size={16} color="var(--lime)" />
            </div>
            <div className="muted" style={{ fontSize: "12px", marginTop: "2px" }}>Consecutive days</div>
          </div>
        </div>

        <div className="cards-2" style={{ marginBottom: "22px" }}>
          <div className="card" style={{ padding: "24px" }}>
            <div className="kicker">ACHIEVEMENTS</div>
            <h2 style={{ fontSize: "20px", fontWeight: 900, marginTop: "4px", marginBottom: "16px" }}>Badges</h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {INITIAL_ACHIEVEMENTS.map((ach) => (
                <span key={ach.id} className="pill">
                  <LuTrophy size={13} color="var(--lime)" /> {ach.title}
                </span>
              ))}
            </div>
          </div>

          <div className="card" style={{ padding: "24px" }}>
            <div className="kicker">ACTIVITY</div>
            <h2 style={{ fontSize: "20px", fontWeight: 900, marginTop: "4px", marginBottom: "16px" }}>
              Last 14 days
            </h2>
            <div className="activity-grid">
              {Array.from({ length: 14 }).map((_, idx) => (
                <div
                  key={idx}
                  className={`activity-day ${idx < state.activeDays ? "active" : ""}`}
                />
              ))}
            </div>
            <p className="muted" style={{ fontSize: "12px", marginTop: "14px" }}>
              Keep training to turn more days green.
            </p>
          </div>
        </div>

        <Link to="/workouts" className="btn-primary">
          TRAIN NOW
        </Link>
      </div>
    </section>
  );
}
