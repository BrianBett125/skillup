export const XP_PER_LEVEL = 300;
export const STORAGE_KEY = "skillup_player_state_v1";

export function createInitialState() {
  return {
    username: "Player",
    experienceLevel: "PLAYER",
    position: "CM",
    mainGoal: "Ball mastery",
    xp: 180,
    streakDays: 3,
    totalMinutes: 42,
    completedExercises: [],
    completedMissions: [],
    completedWorkouts: [],
    activeDays: 3,
  };
}

export function getLevelInfo(xp) {
  const safeXp = Math.max(0, Number(xp) || 0);
  const level = Math.floor(safeXp / XP_PER_LEVEL) + 1;
  const xpIntoLevel = safeXp % XP_PER_LEVEL;
  const progressPercent = Math.round((xpIntoLevel / XP_PER_LEVEL) * 100);
  const xpToNext = XP_PER_LEVEL - xpIntoLevel;
  return { level, xpIntoLevel, progressPercent, xpToNext };
}

export function completeExerciseState(state, exercise, workout) {
  if (!exercise || state.completedExercises.includes(exercise.id)) {
    return state;
  }
  const completedExercises = [...state.completedExercises, exercise.id];
  const allDone =
    workout && workout.exercises.every((ex) => completedExercises.includes(ex.id));
  const alreadyCountedWorkout =
    workout && state.completedWorkouts.includes(workout.slug);
  const completedWorkouts =
    allDone && !alreadyCountedWorkout
      ? [...state.completedWorkouts, workout.slug]
      : state.completedWorkouts;
  const extraMinutes =
    allDone && !alreadyCountedWorkout ? workout.duration : 0;

  return {
    ...state,
    xp: state.xp + exercise.xp,
    completedExercises,
    completedWorkouts,
    totalMinutes: state.totalMinutes + extraMinutes,
    activeDays: Math.max(state.activeDays, Math.min(14, state.streakDays)),
  };
}

export function toggleMissionState(state, mission) {
  if (!mission) return state;
  const done = state.completedMissions.includes(mission.id);
  if (done) {
    return {
      ...state,
      xp: Math.max(0, state.xp - mission.xp),
      completedMissions: state.completedMissions.filter((id) => id !== mission.id),
    };
  }
  return {
    ...state,
    xp: state.xp + mission.xp,
    completedMissions: [...state.completedMissions, mission.id],
  };
}

export function updateProfileState(state, profile) {
  return {
    ...state,
    username: (profile.username || "").trim() || "Player",
    experienceLevel: profile.experienceLevel || state.experienceLevel,
    position: profile.position || state.position,
    mainGoal: profile.mainGoal || state.mainGoal,
  };
}
