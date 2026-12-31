import { createContext, useContext, useEffect, useState } from "react";
import {
  STORAGE_KEY,
  createInitialState,
  completeExerciseState,
  toggleMissionState,
  updateProfileState,
} from "../state/progressStore";

const SkillupContext = createContext(null);

function loadState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw);
    return { ...createInitialState(), ...parsed };
  } catch {
    return createInitialState();
  }
}

export function SkillupProvider({ children }) { // eslint-disable-line react/prop-types
  const [state, setState] = useState(loadState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota or private-mode errors
    }
  }, [state]);

  const completeExercise = (exercise, workout) => {
    setState((prev) => completeExerciseState(prev, exercise, workout));
  };

  const toggleMission = (mission) => {
    setState((prev) => toggleMissionState(prev, mission));
  };

  const updateProfile = (profile) => {
    setState((prev) => updateProfileState(prev, profile));
  };

  return (
    <SkillupContext.Provider
      value={{ state, completeExercise, toggleMission, updateProfile }}
    >
      {children}
    </SkillupContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useSkillup() {
  const ctx = useContext(SkillupContext);
  if (!ctx) {
    throw new Error("useSkillup must be used inside SkillupProvider");
  }
  return ctx;
}
