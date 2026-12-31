import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LuArrowRight } from "react-icons/lu";
import { EXPERIENCE_LEVELS, MAIN_GOALS, POSITIONS } from "../data/skillupData";
import { useSkillup } from "../context/SkillupContext";

export default function SignupPage() {
  const navigate = useNavigate();
  const { state, updateProfile } = useSkillup();
  const [username, setUsername] = useState(state.username === "Player" ? "" : state.username);
  const [experienceLevel, setExperienceLevel] = useState(state.experienceLevel);
  const [position, setPosition] = useState(state.position);
  const [mainGoal, setMainGoal] = useState(state.mainGoal);

  const handleSubmit = (e) => {
    e.preventDefault();
    updateProfile({ username, experienceLevel, position, mainGoal });
    navigate("/dashboard");
  };

  return (
    <section className="form-wrap">
      <div className="container" style={{ display: "grid", placeItems: "center" }}>
        <form className="card form-card" onSubmit={handleSubmit}>
          <div className="kicker">01 — CREATE YOUR PROFILE</div>
          <h1 style={{ fontSize: "30px", fontWeight: 900, marginTop: "8px" }}>
            Welcome to SKILLUP.
          </h1>
          <p className="muted" style={{ fontSize: "14px", marginTop: "6px", marginBottom: "22px" }}>
            Tell us a little about your game. Your first workout comes next.
          </p>

          <div className="field">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              placeholder="e.g. alex10"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div className="field">
            <label>Experience level</label>
            <div className="option-grid">
              {EXPERIENCE_LEVELS.map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  className={`option ${experienceLevel === lvl ? "active" : ""}`}
                  onClick={() => setExperienceLevel(lvl)}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          <div className="field">
            <label>Position</label>
            <div className="option-grid">
              {POSITIONS.map((pos) => (
                <button
                  key={pos}
                  type="button"
                  className={`option ${position === pos ? "active" : ""}`}
                  onClick={() => setPosition(pos)}
                >
                  {pos}
                </button>
              ))}
            </div>
          </div>

          <div className="field">
            <label htmlFor="main-goal">Main goal</label>
            <select
              id="main-goal"
              value={mainGoal}
              onChange={(e) => setMainGoal(e.target.value)}
            >
              {MAIN_GOALS.map((goal) => (
                <option key={goal} value={goal}>
                  {goal}
                </option>
              ))}
            </select>
          </div>

          <button type="submit" className="btn-primary" style={{ width: "100%", marginTop: "8px" }}>
            CREATE PROFILE <LuArrowRight size={16} />
          </button>
        </form>
      </div>
    </section>
  );
}
