export type FitnessGoal = "Bulk" | "Cut" | "Maintain";

export type Screen =
  | "home"
  | "food"
  | "workout"
  | "leaderboard"
  | "checkins"
  | "profile";

export type UserProfile = {
  name: string;
  age: number;
  goal: FitnessGoal;
  currentWeight: number;
  goalWeight: number;
  calorieTarget: number;
  proteinTarget: number;
  gymFrequencyGoal: number;
  streak: number;
  avatarXp: number;
  checkedIn: boolean;
  onboardedAt: string;
  lastWorkoutDate?: string;
};

export type FoodEntry = {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  date: string;
};

export type WorkoutEntry = {
  id: string;
  exercise: string;
  sets: number;
  reps: number;
  weight: number;
  date: string;
  completed: boolean;
};

export type Friend = {
  id: string;
  name: string;
  handle: string;
  avatarLevel: number;
  streak: number;
  weeklyWorkouts: number;
  checkedIn: boolean;
  lastCheckIn: string;
  badge: string;
  xp: number;
  accent: "volt" | "bolt" | "ember";
};

export type NutritionTotals = {
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
};
