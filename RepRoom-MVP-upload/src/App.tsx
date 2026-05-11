import { useMemo, useState } from "react";
import { BottomNav } from "./components/BottomNav";
import { CheckIns } from "./components/CheckIns";
import { Dashboard } from "./components/Dashboard";
import { FoodLog } from "./components/FoodLog";
import { Leaderboard } from "./components/Leaderboard";
import { Onboarding } from "./components/Onboarding";
import { Profile } from "./components/Profile";
import { WorkoutLog } from "./components/WorkoutLog";
import { demoProfile, friends, seedFoodEntries, seedWorkoutEntries } from "./data/demoData";
import { useLocalStorage } from "./hooks/useLocalStorage";
import {
  createId,
  getDailyGoalXp,
  getNextStreak,
  getNutritionTotals,
  getToday,
  getTodayFoods,
  getTodayWorkouts,
  getYesterday,
  isWorkoutDoneToday,
} from "./lib/fitness";
import type { FoodEntry, Screen, UserProfile, WorkoutEntry } from "./types/fitness";

const makeDemoProfile = (profile?: Partial<UserProfile>): UserProfile => ({
  ...demoProfile,
  ...profile,
  onboardedAt: new Date().toISOString(),
  checkedIn: profile?.checkedIn ?? false,
  lastWorkoutDate: getYesterday(),
});

export default function App() {
  const today = getToday();
  const [screen, setScreen] = useState<Screen>("home");
  const [profile, setProfile] = useLocalStorage<UserProfile | null>("reproom-profile", null);
  const [foods, setFoods] = useLocalStorage<FoodEntry[]>("reproom-foods", []);
  const [workouts, setWorkouts] = useLocalStorage<WorkoutEntry[]>("reproom-workouts", []);

  const todayFoods = useMemo(() => getTodayFoods(foods, today), [foods, today]);
  const todayWorkouts = useMemo(() => getTodayWorkouts(workouts, today), [workouts, today]);
  const totals = useMemo(() => getNutritionTotals(todayFoods), [todayFoods]);

  const workoutDone = profile ? isWorkoutDoneToday(profile, workouts, today) : false;
  const dailyGoalXp = profile ? getDailyGoalXp(totals, profile, workoutDone) : null;
  const dailyXp = dailyGoalXp?.bonusXp ?? 0;
  const weeklyWorkouts = Math.min(profile?.gymFrequencyGoal ?? 5, 3 + (workoutDone ? 1 : 0));

  const startDemo = (nextProfile: UserProfile) => {
    setProfile(makeDemoProfile(nextProfile));
    setFoods(seedFoodEntries(today));
    setWorkouts(seedWorkoutEntries(today));
    setScreen("home");
  };

  const resetDemoData = () => {
    setProfile(makeDemoProfile());
    setFoods(seedFoodEntries(today));
    setWorkouts(seedWorkoutEntries(today));
    setScreen("home");
  };

  const completeWorkout = () => {
    if (!profile || workoutDone) return;

    const nextStreak = getNextStreak(profile, today);
    setProfile({
      ...profile,
      streak: nextStreak,
      lastWorkoutDate: today,
    });

    setWorkouts((current) => {
      const hasWorkoutToday = current.some((workout) => workout.date === today);
      if (!hasWorkoutToday) {
        return [
          {
            id: createId(),
            exercise: "Full body lift",
            sets: 4,
            reps: 8,
            weight: 135,
            date: today,
            completed: true,
          },
          ...current,
        ];
      }

      return current.map((workout) => (workout.date === today ? { ...workout, completed: true } : workout));
    });
  };

  if (!profile) {
    return <Onboarding onComplete={startDemo} />;
  }

  const renderScreen = () => {
    switch (screen) {
      case "food":
        return (
          <FoodLog
            profile={profile}
            foods={todayFoods}
            totals={totals}
            today={today}
            onAddFood={(food) => setFoods((current) => [food, ...current])}
            onDeleteFood={(foodId) => setFoods((current) => current.filter((food) => food.id !== foodId))}
          />
        );
      case "workout":
        return (
          <WorkoutLog
            profile={profile}
            workouts={todayWorkouts}
            today={today}
            workoutDone={workoutDone}
            onAddWorkout={(workout) => setWorkouts((current) => [workout, ...current])}
            onDeleteWorkout={(workoutId) =>
              setWorkouts((current) => current.filter((workout) => workout.id !== workoutId))
            }
            onCompleteWorkout={completeWorkout}
          />
        );
      case "leaderboard":
        return <Leaderboard profile={profile} friends={friends} weeklyWorkouts={weeklyWorkouts} dailyXp={dailyXp} />;
      case "checkins":
        return (
          <CheckIns
            profile={profile}
            friends={friends}
            onToggleCheckIn={() => setProfile({ ...profile, checkedIn: !profile.checkedIn })}
          />
        );
      case "profile":
        return (
          <Profile
            profile={profile}
            onSave={(nextProfile) => setProfile(nextProfile)}
            onResetDemo={resetDemoData}
          />
        );
      case "home":
      default:
        return (
          <Dashboard
            profile={profile}
            totals={totals}
            workoutDone={workoutDone}
            dailyXp={dailyXp}
            friends={friends}
            weeklyWorkouts={weeklyWorkouts}
            onCompleteWorkout={completeWorkout}
            onToggleCheckIn={() => setProfile({ ...profile, checkedIn: !profile.checkedIn })}
            onNavigate={setScreen}
          />
        );
    }
  };

  return (
    <div className="min-h-screen px-4 pb-28 pt-5">
      <main className="mx-auto w-full max-w-md">{renderScreen()}</main>
      <BottomNav active={screen} onChange={setScreen} />
    </div>
  );
}
