import type { FoodEntry, NutritionTotals, UserProfile, WorkoutEntry } from "../types/fitness";

export const getToday = () => new Date().toISOString().slice(0, 10);

export const getYesterday = () => {
  const date = new Date();
  date.setDate(date.getDate() - 1);
  return date.toISOString().slice(0, 10);
};

export const createId = () => {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
};

export const getAvatarLevel = (xp: number) => Math.floor(xp / 250) + 1;

export const getLevelProgress = (xp: number) => {
  const xpIntoLevel = xp % 250;
  return Math.round((xpIntoLevel / 250) * 100);
};

export const getNutritionTotals = (foods: FoodEntry[]): NutritionTotals =>
  foods.reduce(
    (totals, food) => ({
      calories: totals.calories + food.calories,
      protein: totals.protein + food.protein,
      carbs: totals.carbs + food.carbs,
      fats: totals.fats + food.fats,
    }),
    { calories: 0, protein: 0, carbs: 0, fats: 0 },
  );

export const getTodayFoods = (foods: FoodEntry[], today = getToday()) =>
  foods.filter((food) => food.date === today);

export const getTodayWorkouts = (workouts: WorkoutEntry[], today = getToday()) =>
  workouts.filter((workout) => workout.date === today);

export const isWorkoutDoneToday = (profile: UserProfile, workouts: WorkoutEntry[], today = getToday()) =>
  profile.lastWorkoutDate === today || workouts.some((workout) => workout.date === today && workout.completed);

export const getNextStreak = (profile: UserProfile, today = getToday()) => {
  if (profile.lastWorkoutDate === today) {
    return profile.streak;
  }

  if (profile.lastWorkoutDate === getYesterday()) {
    return profile.streak + 1;
  }

  return 1;
};

export const getDailyGoalXp = (
  totals: NutritionTotals,
  profile: UserProfile,
  workoutDone: boolean,
) => {
  const calorieHit =
    totals.calories >= profile.calorieTarget - 100 && totals.calories <= profile.calorieTarget + 150;
  const proteinHit = totals.protein >= profile.proteinTarget;

  return {
    calorieHit,
    proteinHit,
    workoutHit: workoutDone,
    bonusXp: (calorieHit ? 45 : 0) + (proteinHit ? 45 : 0) + (workoutDone ? 85 : 0),
  };
};

export const clampPercent = (value: number, max: number) => {
  if (max <= 0) return 0;
  return Math.min(100, Math.round((value / max) * 100));
};
