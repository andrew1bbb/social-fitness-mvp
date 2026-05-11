import { Camera, CheckCircle2, Flame, Target, Trophy, Utensils, Users } from "lucide-react";
import type { Friend, NutritionTotals, Screen, UserProfile } from "../types/fitness";
import { clampPercent, getAvatarLevel } from "../lib/fitness";
import {
  AvatarCard,
  Badge,
  Card,
  ProgressBar,
  SectionTitle,
  StatCard,
  primaryButtonClass,
  secondaryButtonClass,
} from "./ui";

export function Dashboard({
  profile,
  totals,
  workoutDone,
  dailyXp,
  friends,
  weeklyWorkouts,
  onCompleteWorkout,
  onToggleCheckIn,
  onNavigate,
}: {
  profile: UserProfile;
  totals: NutritionTotals;
  workoutDone: boolean;
  dailyXp: number;
  friends: Friend[];
  weeklyWorkouts: number;
  onCompleteWorkout: () => void;
  onToggleCheckIn: () => void;
  onNavigate: (screen: Screen) => void;
}) {
  const leaderboardPreview = [
    ...friends,
    {
      id: "you",
      name: profile.name || "You",
      handle: "@you",
      avatarLevel: getAvatarLevel(profile.avatarXp + dailyXp),
      streak: profile.streak,
      weeklyWorkouts,
      checkedIn: profile.checkedIn,
      lastCheckIn: profile.checkedIn ? "Main Rec" : "Offline",
      badge: profile.streak >= 7 ? "Hot streak" : "Climbing",
      xp: profile.avatarXp + dailyXp,
      accent: "volt" as const,
    },
  ]
    .sort((a, b) => b.streak - a.streak)
    .slice(0, 4);

  return (
    <div className="space-y-5">
      <header className="pt-2">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-volt">RepRoom</p>
            <h1 className="mt-1 text-3xl font-black text-white">Hey, {profile.name}.</h1>
            <p className="mt-1 text-sm text-white/55">
              {profile.goal} phase: {profile.currentWeight} lb to {profile.goalWeight} lb
            </p>
          </div>
          <button
            className={`rounded-lg px-3 py-2 text-xs font-bold ${
              profile.checkedIn ? "bg-volt text-ink" : "border border-white/10 bg-white/[0.07] text-white"
            }`}
            type="button"
            onClick={onToggleCheckIn}
          >
            {profile.checkedIn ? "Checked in" : "Check in"}
          </button>
        </div>
      </header>

      <div className="grid grid-cols-2 gap-3">
        <StatCard
          icon={<Flame className="h-5 w-5" />}
          label="Workout streak"
          value={`${profile.streak}`}
          sublabel="days active"
          tone="orange"
        />
        <StatCard
          icon={<CheckCircle2 className="h-5 w-5" />}
          label="Today"
          value={workoutDone ? "Done" : "Open"}
          sublabel={workoutDone ? "+85 XP earned" : "lift still available"}
          tone={workoutDone ? "green" : "blue"}
        />
      </div>

      <Card>
        <SectionTitle eyebrow="Nutrition" title="Daily fuel" action={<Badge tone="blue">+{dailyXp} XP today</Badge>} />
        <div className="grid gap-4">
          <div>
            <div className="mb-2 flex justify-between text-sm">
              <span className="text-white/65">Calories</span>
              <span className="font-semibold text-white">
                {totals.calories} / {profile.calorieTarget}
              </span>
            </div>
            <ProgressBar value={totals.calories} max={profile.calorieTarget} tone="green" />
          </div>
          <div>
            <div className="mb-2 flex justify-between text-sm">
              <span className="text-white/65">Protein</span>
              <span className="font-semibold text-white">
                {totals.protein}g / {profile.proteinTarget}g
              </span>
            </div>
            <ProgressBar value={totals.protein} max={profile.proteinTarget} tone="blue" />
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-lg bg-ink/70 p-3">
              <p className="text-lg font-bold text-white">{totals.carbs}g</p>
              <p className="text-xs text-white/45">Carbs</p>
            </div>
            <div className="rounded-lg bg-ink/70 p-3">
              <p className="text-lg font-bold text-white">{totals.fats}g</p>
              <p className="text-xs text-white/45">Fats</p>
            </div>
            <div className="rounded-lg bg-ink/70 p-3">
              <p className="text-lg font-bold text-white">{clampPercent(totals.calories, profile.calorieTarget)}%</p>
              <p className="text-xs text-white/45">Goal</p>
            </div>
          </div>
        </div>
      </Card>

      <AvatarCard xp={profile.avatarXp + dailyXp} streak={profile.streak} workoutDone={workoutDone} />

      <div className="grid grid-cols-2 gap-3">
        <button className={primaryButtonClass} type="button" onClick={() => onNavigate("food")}>
          <Utensils className="h-4 w-4" />
          Log food
        </button>
        <button
          className={workoutDone ? secondaryButtonClass : primaryButtonClass}
          type="button"
          onClick={onCompleteWorkout}
          disabled={workoutDone}
        >
          <CheckCircle2 className="h-4 w-4" />
          {workoutDone ? "Workout done" : "Complete lift"}
        </button>
      </div>

      <Card>
        <SectionTitle
          eyebrow="Leaderboard"
          title="Friend chase"
          action={
            <button className="text-xs font-semibold text-bolt" type="button" onClick={() => onNavigate("leaderboard")}>
              Full rank
            </button>
          }
        />
        <div className="space-y-3">
          {leaderboardPreview.map((friend, index) => (
            <div key={friend.id} className="flex items-center gap-3 rounded-lg bg-ink/70 p-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-sm font-black text-white">
                {index + 1}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="truncate text-sm font-semibold text-white">{friend.name}</p>
                  {friend.streak >= 7 ? <Flame className="h-4 w-4 text-ember" /> : null}
                </div>
                <p className="text-xs text-white/45">
                  {friend.streak} day streak • Lv {friend.avatarLevel}
                </p>
              </div>
              <Badge tone={friend.checkedIn ? "green" : "muted"}>{friend.checkedIn ? "Gym" : "Away"}</Badge>
            </div>
          ))}
        </div>
      </Card>

      <Card className="border-bolt/20 shadow-blueglow">
        <SectionTitle eyebrow="Coming next" title="Photo food scan" />
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-bolt/15 text-bolt">
            <Camera className="h-7 w-7" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Calorie AI-style photo logging placeholder</p>
            <p className="mt-1 text-xs leading-5 text-white/50">
              The MVP keeps manual logging now, with a clear spot for image recognition later.
            </p>
          </div>
        </div>
      </Card>

      <button className={secondaryButtonClass} type="button" onClick={() => onNavigate("checkins")}>
        <Users className="h-4 w-4" />
        See who is at the gym
      </button>
    </div>
  );
}
