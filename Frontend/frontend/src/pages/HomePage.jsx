import { Link } from "react-router-dom";
import {
  LuArrowRight,
  LuPlay,
  LuTarget,
  LuGauge,
  LuSparkles,
  LuTrophy,
  LuFlame,
  LuZap,
} from "react-icons/lu";
import { SKILLS, WORKOUTS, TESTIMONIALS, HOME_FAQS } from "../data/skillupData";

const PREVIEW_WORKOUT = WORKOUTS[1];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="hero grid-bg">
        <div className="container hero-grid">
          <div className="reveal">
            <div className="kicker">FOOTBALL TRAINING, UPGRADED</div>
            <h1>
              Train <em>smarter.</em>
              <br />
              Play better.
            </h1>
            <p>
              SKILLUP is a focused training system for ambitious footballers. Build sharper
              technique, better decisions and more confidence—one session at a time.
            </p>
            <div className="hero-actions">
              <Link to="/signup" className="btn-primary">
                START TRAINING <LuArrowRight size={16} />
              </Link>
              <Link to="/program" className="btn-secondary">
                <LuPlay size={15} /> Preview program
              </Link>
            </div>
            <div className="hero-proof">
              <span>
                <strong>6</strong> levels
              </span>
              <span>
                <strong>48+</strong> drills ready to expand
              </span>
              <span>
                <strong>€4.99</strong> one-time access
              </span>
            </div>
          </div>

          <div className="phone-card reveal">
            <div className="phone-screen">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontSize: "10px", letterSpacing: "0.1em", color: "var(--muted)", fontWeight: 800 }}>
                    GOOD MORNING
                  </div>
                  <div style={{ fontSize: "20px", fontWeight: 900, marginTop: "2px" }}>Alex 👋</div>
                </div>
                <span className="pill" style={{ fontSize: "11px" }}>
                  <LuFlame size={12} color="var(--lime)" /> 7 days
                </span>
              </div>

              <div className="mini-stat" style={{ marginTop: "8px" }}>
                <div style={{ fontSize: "10px", letterSpacing: "0.1em", color: "var(--muted)", fontWeight: 800 }}>
                  CURRENT LEVEL
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: "4px" }}>
                  <strong style={{ fontSize: "24px", fontWeight: 900 }}>PLAYER</strong>
                  <span style={{ color: "var(--lime)", fontWeight: 800, fontSize: "14px" }}>640 XP</span>
                </div>
                <div className="progress" style={{ marginTop: "10px" }}>
                  <span style={{ width: "64%" }} />
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "11px", color: "var(--muted)", marginTop: "8px" }}>
                  <span>Next: ADVANCED</span>
                  <span>360 XP</span>
                </div>
              </div>

              <div className="stat-row">
                <div className="mini-stat">
                  <div style={{ fontSize: "10px", letterSpacing: "0.1em", color: "var(--muted)", fontWeight: 800 }}>
                    STREAK
                  </div>
                  <b>7 🔥</b>
                </div>
                <div className="mini-stat">
                  <div style={{ fontSize: "10px", letterSpacing: "0.1em", color: "var(--muted)", fontWeight: 800 }}>
                    BADGES
                  </div>
                  <b>08 🏆</b>
                </div>
              </div>

              <div className="mini-stat" style={{ display: "flex", alignItems: "center", gap: "12px", marginTop: "auto" }}>
                <div className="icon-box" style={{ width: "36px", height: "36px" }}>
                  <LuZap size={16} />
                </div>
                <div>
                  <div style={{ fontSize: "11px", color: "var(--muted)", fontWeight: 700 }}>Recommended</div>
                  <div style={{ fontSize: "13px", fontWeight: 800 }}>First Touch Builder · 18 min</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why SkillUp */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="kicker">WHY SKILLUP</div>
              <h2>Every session has a purpose.</h2>
              <p>No random drills. Just a progression built around the skills that change how you play.</p>
            </div>
          </div>
          <div className="cards-3">
            <div className="card feature-card">
              <div className="icon-box">
                <LuTarget size={20} />
              </div>
              <h3>Train with intent</h3>
              <p>Every exercise tells you what to do, how long to do it and what it improves.</p>
            </div>
            <div className="card feature-card">
              <div className="icon-box">
                <LuGauge size={20} />
              </div>
              <h3>Track your progress</h3>
              <p>XP, streaks, badges and completed workouts turn consistency into visible progress.</p>
            </div>
            <div className="card feature-card">
              <div className="icon-box">
                <LuSparkles size={20} />
              </div>
              <h3>Level up</h3>
              <p>Move from Beginner to Master through a clear six-level training path.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 8 Skills */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="kicker">TRAINING SYSTEM</div>
              <h2>8 skills. 6 levels. One clear path.</h2>
              <p>Start where you are and build toward the complete player.</p>
            </div>
          </div>
          <div className="cards-2">
            {SKILLS.map((skill) => (
              <div key={skill.num} className="card category-card">
                <span className="number">{skill.num}</span>
                <div style={{ fontSize: "12px", color: "var(--muted)", fontWeight: 800 }}>{skill.num}</div>
                <h3>{skill.title}</h3>
                <p>{skill.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="kicker">HOW IT WORKS</div>
              <h2>Open. Train. Complete. Repeat.</h2>
            </div>
          </div>
          <div className="cards-3">
            <div className="card feature-card">
              <div className="kicker" style={{ fontSize: "11px" }}>01</div>
              <h3>Pick your session</h3>
              <p>Choose the recommended workout or train the skill you want most.</p>
            </div>
            <div className="card feature-card">
              <div className="kicker" style={{ fontSize: "11px" }}>02</div>
              <h3>Follow the drills</h3>
              <p>Simple instructions, time targets and clear objectives keep you moving.</p>
            </div>
            <div className="card feature-card">
              <div className="kicker" style={{ fontSize: "11px" }}>03</div>
              <h3>Earn XP</h3>
              <p>Complete exercises, protect your streak and unlock new levels and badges.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Free Preview */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="kicker">FREE PREVIEW</div>
              <h2>See how a SKILLUP workout feels.</h2>
            </div>
          </div>
          <div className="card" style={{ padding: "28px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "16px", marginBottom: "20px" }}>
              <div>
                <div className="kicker">LEVEL {PREVIEW_WORKOUT.level} — {PREVIEW_WORKOUT.levelName}</div>
                <h3 style={{ fontSize: "28px", fontWeight: 900, marginTop: "6px" }}>{PREVIEW_WORKOUT.title}</h3>
                <p className="muted" style={{ fontSize: "14px", marginTop: "4px" }}>
                  {PREVIEW_WORKOUT.duration} min · {PREVIEW_WORKOUT.exercises.length} exercises · +{PREVIEW_WORKOUT.totalXp} XP
                </p>
              </div>
              <Link to={`/workouts/${PREVIEW_WORKOUT.slug}`} className="btn-secondary">
                Preview <LuArrowRight size={15} />
              </Link>
            </div>
            <div>
              {PREVIEW_WORKOUT.exercises.map((ex, idx) => (
                <div key={ex.id} className="workout-row">
                  <div className="thumb" style={{ fontWeight: 900, fontSize: "16px" }}>
                    {idx + 1}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 800, fontSize: "16px" }}>{ex.title}</div>
                    <div className="muted" style={{ fontSize: "13px", marginTop: "2px" }}>
                      {idx === 0 ? ex.target : `${ex.difficulty} · technique focus`}
                    </div>
                  </div>
                  <span style={{ color: "var(--muted)", fontWeight: 800, fontSize: "13px" }}>
                    +{ex.xp} XP
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Progress */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="kicker">PROGRESS</div>
              <h2>Make consistency visible.</h2>
            </div>
          </div>
          <div className="cards-2">
            <div className="card" style={{ padding: "26px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <div style={{ fontSize: "11px", letterSpacing: "0.1em", color: "var(--muted)", fontWeight: 800 }}>
                    WEEKLY XP
                  </div>
                  <div style={{ display: "flex", alignItems: "baseline", gap: "10px", marginTop: "6px" }}>
                    <strong style={{ fontSize: "34px", fontWeight: 900 }}>1,280</strong>
                    <span className="lime-text" style={{ fontWeight: 800, fontSize: "14px" }}>+18%</span>
                  </div>
                </div>
                <LuTrophy size={22} color="var(--lime)" />
              </div>
              <div className="progress" style={{ marginTop: "18px" }}>
                <span style={{ width: "80%" }} />
              </div>
              <p className="muted" style={{ fontSize: "13px", marginTop: "10px" }}>
                320 XP to your next level.
              </p>
            </div>
            <div className="card" style={{ padding: "26px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div className="icon-box">
                  <LuFlame size={20} />
                </div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: "17px" }}>Daily Streak</div>
                  <div className="muted" style={{ fontSize: "13px" }}>Keep your run alive.</div>
                </div>
              </div>
              <div style={{ fontSize: "34px", fontWeight: 900, marginTop: "16px" }}>
                7 <span className="lime-text" style={{ fontSize: "18px" }}>days</span>
              </div>
              <div style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
                {Array.from({ length: 7 }).map((_, i) => (
                  <span
                    key={i}
                    style={{
                      width: "22px",
                      height: "22px",
                      borderRadius: "6px",
                      background: "#b8ff3d22",
                      border: "1px solid #b8ff3d44",
                      color: "var(--lime)",
                      display: "grid",
                      placeItems: "center",
                      fontSize: "11px",
                      fontWeight: 900,
                    }}
                  >
                    ✓
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Player Feedback */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="kicker">PLAYER FEEDBACK</div>
              <h2>Built to keep you training.</h2>
            </div>
          </div>
          <div className="cards-3">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="card feature-card">
                <div style={{ color: "var(--lime)", letterSpacing: "2px", fontSize: "14px" }}>★★★★★</div>
                <p style={{ color: "var(--text)", marginTop: "14px", fontSize: "15px", lineHeight: 1.6 }}>
                  {t.quote}
                </p>
                <div style={{ marginTop: "18px" }}>
                  <div style={{ fontWeight: 900, fontSize: "13px" }}>{t.name}</div>
                  <div className="muted" style={{ fontSize: "12px" }}>{t.meta}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full Access */}
      <section className="section">
        <div className="container">
          <div className="card" style={{ padding: "56px 28px", textAlign: "center" }}>
            <div className="kicker">FULL ACCESS</div>
            <h2 style={{ fontSize: "clamp(30px, 5vw, 48px)", fontWeight: 900, letterSpacing: "-0.04em", marginTop: "10px" }}>
              Unlock your training system.
            </h2>
            <div className="price" style={{ marginTop: "18px" }}>
              €4.99 <small>one-time</small>
            </div>
            <p className="muted" style={{ maxWidth: "560px", margin: "14px auto 0", lineHeight: 1.6 }}>
              Get the complete SKILLUP program, progress tracking, XP, streaks and all six levels.
              Payment is handled by a real processor when connected.
            </p>
            <div style={{ marginTop: "24px" }}>
              <Link to="/checkout" className="btn-primary reward">
                UNLOCK SKILLUP <LuArrowRight size={16} />
              </Link>
            </div>
            <p className="muted" style={{ fontSize: "12px", marginTop: "12px" }}>
              Secure checkout integration ready
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="kicker">FAQ</div>
              <h2>Questions, answered.</h2>
            </div>
          </div>
          <div className="cards-2">
            {HOME_FAQS.map((item) => (
              <details key={item.q} className="faq-item">
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
