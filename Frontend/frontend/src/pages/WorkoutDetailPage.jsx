import { Link, useParams } from "react-router-dom";
import { LuArrowLeft, LuCheck, LuZap } from "react-icons/lu";
import { WORKOUTS } from "../data/skillupData";
import { useSkillup } from "../context/SkillupContext";

export default function WorkoutDetailPage() {
  const { slug } = useParams();
  const { state, completeExercise } = useSkillup();
  const workout = WORKOUTS.find((w) => w.slug === slug);

  if (!workout) {
    return (
      <section className="dashboard-shell">
        <div className="container">
          <h1 className="page-title">Workout not found.</h1>
          <Link to="/workouts" className="btn-secondary" style={{ marginTop: "18px" }}>
            <LuArrowLeft size={14} /> Back to library
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="dashboard-shell">
      <div className="container">
        <div className="workout-hero">
          <Link to="/workouts" className="muted" style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "13px", fontWeight: 700, marginBottom: "18px" }}>
            <LuArrowLeft size={14} /> Back to library
          </Link>
          <div className="kicker">
            LEVEL {workout.level} — {workout.levelName}
          </div>
          <h1 className="page-title">{workout.title}</h1>
          <p className="muted" style={{ marginTop: "10px", maxWidth: "620px" }}>
            {workout.summary}
          </p>
          <div className="exercise-meta" style={{ marginTop: "18px" }}>
            <span className="pill">{workout.category}</span>
            <span className="pill">{workout.duration} min</span>
            <span className="pill">+{workout.totalXp} XP</span>
          </div>
        </div>

        <div>
          {workout.exercises.map((exercise, idx) => {
            const done = state.completedExercises.includes(exercise.id);
            return (
              <div key={exercise.id} className="card exercise">
                <div className="exercise-top">
                  <div>
                    <div className="exercise-number">
                      EXERCISE {idx + 1} / {workout.exercises.length}
                    </div>
                    <h3>{exercise.title}</h3>
                  </div>
                  <span className="pill">+{exercise.xp} XP</span>
                </div>

                <div className="exercise-meta">
                  <span className="pill">{exercise.category}</span>
                  <span className="pill">{exercise.difficulty}</span>
                  <span className="pill">{exercise.target}</span>
                </div>

                <p>
                  <strong style={{ color: "var(--text)" }}>How:</strong> {exercise.how}
                </p>
                <p>
                  <strong style={{ color: "var(--text)" }}>Goal:</strong> {exercise.goal}
                </p>

                <div className="complete-row">
                  <button
                    type="button"
                    className={done ? "btn-secondary" : "btn-primary"}
                    disabled={done}
                    onClick={() => completeExercise(exercise, workout)}
                  >
                    {done ? (
                      <>
                        COMPLETED <LuCheck size={15} />
                      </>
                    ) : (
                      <>
                        COMPLETE <LuZap size={15} />
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
