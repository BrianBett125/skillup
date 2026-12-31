import test from "node:test";
import assert from "node:assert/strict";
import {
  createInitialState,
  getLevelInfo,
  completeExerciseState,
  toggleMissionState,
  updateProfileState,
} from "./progressStore.js";

test("getLevelInfo computes level, percent, and remaining XP", () => {
  const info = getLevelInfo(180);
  assert.equal(info.level, 1);
  assert.equal(info.progressPercent, 60);
  assert.equal(info.xpToNext, 120);

  const next = getLevelInfo(300);
  assert.equal(next.level, 2);
  assert.equal(next.progressPercent, 0);
});

test("completeExerciseState awards XP once and marks workout complete when all drills finish", () => {
  const workout = {
    slug: "beginner-ball",
    duration: 14,
    exercises: [
      { id: "e1", xp: 40 },
      { id: "e2", xp: 45 },
    ],
  };
  let state = createInitialState();
  state = completeExerciseState(state, workout.exercises[0], workout);
  assert.equal(state.xp, 220);
  assert.deepEqual(state.completedWorkouts, []);

  // Re-completing same exercise is a no-op
  const dup = completeExerciseState(state, workout.exercises[0], workout);
  assert.equal(dup.xp, 220);

  state = completeExerciseState(state, workout.exercises[1], workout);
  assert.equal(state.xp, 265);
  assert.deepEqual(state.completedWorkouts, ["beginner-ball"]);
  assert.equal(state.totalMinutes, 56);
});

test("toggleMissionState adds and removes mission XP cleanly", () => {
  const mission = { id: "m-1", xp: 60 };
  let state = createInitialState();
  state = toggleMissionState(state, mission);
  assert.equal(state.xp, 240);
  assert.deepEqual(state.completedMissions, ["m-1"]);

  state = toggleMissionState(state, mission);
  assert.equal(state.xp, 180);
  assert.deepEqual(state.completedMissions, []);
});

test("updateProfileState defaults blank username to Player", () => {
  const state = createInitialState();
  const updated = updateProfileState(state, {
    username: "   ",
    experienceLevel: "ADVANCED",
    position: "LW",
    mainGoal: "Finishing",
  });
  assert.equal(updated.username, "Player");
  assert.equal(updated.experienceLevel, "ADVANCED");
  assert.equal(updated.position, "LW");
  assert.equal(updated.mainGoal, "Finishing");
});
