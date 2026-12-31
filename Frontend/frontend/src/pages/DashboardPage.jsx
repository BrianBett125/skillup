import { Link } from "react-router-dom";
import { LuArrowRight, LuCheck, LuFlame, LuTrophy, LuZap } from "react-icons/lu";
import { DEFAULT_MISSIONS, INITIAL_ACHIEVEMENTS, WORKOUTS } from "../data/skillupData";
import { useSkillup } from "../context/SkillupContext";
import { getLevelInfo } from "../state/progressStore";

const RECOMMENDED = WORKOUTS[1];

export default function DashboardPage() {
  const { state, toggleMission } = useSkillup();
  const levelInfo = getLevelInfo(state.xp);

  return (
    <section className="dashboard-shell">
      <div className="container">
        <div className="dashboard-top">
          <div>
            <div className="kicker">YOUR TRAINING HUB</div>
            <h1>Welcome back, {state.username}.</h1>
            <p className="muted" style={{ marginTop: "6px" }}>Small sessions. Serious progress.</p>
          </div>
          <Link to="/profile" className="btn-secondary">
            Profile
          </Link>
        </div>

        {/* Stat Row */}
        <div className="cards-3" style={{ marginBottom: "16px" }}>
          <div className="card" style={{ padding: "22px" }}>
            <div style={{ fontSize: "11px", letterSpacing: "0.1em", color: "var(--muted)", fontWeight: 800 }}>
              CURRENT LEVEL
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: "10px" }}>
              <strong style={{ fontSize: "28px", fontWeight: 900 }}>LEVEL {levelInfo.level}</strong>
              <span className="lime-text" style={{ fontWeight: 800, fontSize: "15px" }}>{state.xp} XP</span>
            </div>
            <div className="progress" style={{ marginTop: "12px" }}>
              <span style={{ width: `${levelInfo.progressPercent}%` }} />
            </div>
            <div className="muted" style={{ fontSize: "12px", marginTop: "8px" }}>
              {levelInfo.progressPercent}% to next level
            </div>
          </div>

          <div className="card" style={{ padding: "22px" }}>
            <div style={{ fontSize: "11px", letterSpacing: "0.1em", color: "var(--muted)", fontWeight: 800 }}>
              DAILY STREAK
            </div>
            <div style={{ fontSize: "34px", fontWeight: 900, marginTop: "8px" }}>
              {state.streakDays} <span className="lime-text" style={{ fontSize: "16px" }}>days</span>
            </div>
            <div style={{ marginTop: "4px" }}>
              <LuFlame size={16} color="var(--lime)" />
            </div>
            <div className="muted" style={{ fontSize: "12px", marginTop: "4px" }}>
              Next milestone: 7 days
            </div>
          </div>

          <div className="card" style={{ padding: "22px" }}>
            <div style={{ fontSize: "11px", letterSpacing: "0.1em", color: "var(--muted)", fontWeight: 800 }}>
              TOTAL TRAINING
            </div>
            <div style={{ fontSize: "34px", fontWeight: 900, marginTop: "8px" }}>
              {state.totalMinutes} <span style={{ fontSize: "16px", fontWeight: 700, color: "var(--muted)" }}>min</span>
            </div>
            <div className="muted" style={{ fontSize: "12px", marginTop: "10px" }}>
              {state.completedWorkouts.length} workouts completed
            </div>
          </div>
        </div>

        {/* Main Dashboard Grid */}
        <div className="dashboard-grid">
          <div style={{ display: "grid", gap: "16px", alignContent: "start" }}>
            <div className="card" style={{ padding: "24px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <div className="kicker">RECOMMENDED NEXT</div>
                  <h2 style={{ fontSize: "26px", fontWeight: 900, marginTop: "6px" }}>
                    {RECOMMENDED.title}
                  </h2>
                </div>
                <LuZap size={20} color="var(--lime)" />
              </div>
              <p className="muted" style={{ marginTop: "8px", fontSize: "14px" }}>
                {RECOMMENDED.summary}
              </p>
              <div style={{ display: "flex", gap: "8px", marginTop: "16px" }}>
                <span className="pill">{RECOMMENDED.duration} min</span>
                <span className="pill">+{RECOMMENDED.totalXp} XP</span>
              </div>
              <div style={{ marginTop: "20px" }}>
                <Link to={`/workouts/${RECOMMENDED.slug}`} className="btn-primary">
                  START WORKOUT <LuArrowRight size={16} />
                </Link>
              </div>
            </div>

            <div className="card" style={{ padding: "24px" }}>
              <div className="kicker">TODAY&apos;S MISSIONS</div>
              <h2 style={{ fontSize: "22px", fontWeight: 900, marginTop: "6px", marginBottom: "16px" }}>
                Three quick wins.
              </h2>
              <div style={{ display: "grid", gap: "10px" }}>
                {DEFAULT_MISSIONS.map((mission) => {
                  const done = state.completedMissions.includes(mission.id);
                  return (
                    <button
                      key={mission.id}
                      type="button"
                      className={`mission ${done ? "done" : ""}`}
                      onClick={() => toggleMission(mission)}
                    >
                      <span className="check">{done ? <LuCheck size={14} /> : null}</span>
                      <div>
                        <div style={{ fontWeight: 800, fontSize: "15px" }}>{mission.title}</div>
                        <div className="muted" style={{ fontSize: "12px", marginTop: "2px" }}>
                          +{mission.xp} XP
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div style={{ display: "grid", gap: "16px", alignContent: "start" }}>
            <div className="card" style={{ padding: "24px" }}>
              <div className="kicker" style={{ marginBottom: "14px" }}>RECENT ACHIEVEMENTS</div>
              <div>
                {INITIAL_ACHIEVEMENTS.map((ach) => (
                  <div key={ach.id} className="workout-row" style={{ padding: "12px 0" }}>
                    <div className="icon-box" style={{ width: "38px", height: "38px" }}>
                      <LuTrophy size={16} />
                    </div>
                    <div>
                      <div style={{ fontWeight: 900, fontSize: "13px" }}>{ach.title}</div>
                      <div className="muted" style={{ fontSize: "12px" }}>{ach.subtitle}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card" style={{ padding: "24px" }}>
              <div className="kicker" style={{ marginBottom: "14px" }}>QUICK ACCESS</div>
              <div style={{ display: "grid", gap: "10px" }}>
                <Link to="/program" className="btn-secondary" style={{ width: "100%" }}>
                  View program <LuArrowRight size={14} />
                </Link>
                <Link to="/profile" className="btn-secondary" style={{ width: "100%" }}>
                  Open profile <LuArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
