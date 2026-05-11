import { useState } from "react";
import { Dumbbell, Target, Zap } from "lucide-react";
import { demoProfile } from "../data/demoData";
import type { FitnessGoal, UserProfile } from "../types/fitness";
import { Card, fieldClass, labelClass, primaryButtonClass, secondaryButtonClass } from "./ui";

type OnboardingForm = Pick<
  UserProfile,
  "name" | "age" | "goal" | "currentWeight" | "goalWeight" | "calorieTarget" | "proteinTarget" | "gymFrequencyGoal"
>;

export function Onboarding({ onComplete }: { onComplete: (profile: UserProfile) => void }) {
  const [form, setForm] = useState<OnboardingForm>({
    name: demoProfile.name,
    age: demoProfile.age,
    goal: demoProfile.goal,
    currentWeight: demoProfile.currentWeight,
    goalWeight: demoProfile.goalWeight,
    calorieTarget: demoProfile.calorieTarget,
    proteinTarget: demoProfile.proteinTarget,
    gymFrequencyGoal: demoProfile.gymFrequencyGoal,
  });

  const updateField = <K extends keyof OnboardingForm>(key: K, value: OnboardingForm[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const submit = () => {
    onComplete({
      ...demoProfile,
      ...form,
      onboardedAt: new Date().toISOString(),
    });
  };

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col justify-center px-4 py-8">
      <div className="mb-6">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-volt text-ink shadow-glow">
          <Dumbbell className="h-6 w-6" />
        </div>
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-volt">RepRoom MVP</p>
        <h1 className="mt-2 text-4xl font-black leading-none text-white">Turn the campus gym into a game.</h1>
        <p className="mt-3 text-sm leading-6 text-white/60">
          Build your profile, log food and lifts, check in with friends, and climb the streak leaderboard.
        </p>
      </div>

      <Card>
        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-lg bg-ink/70 p-3">
            <Zap className="mb-2 h-4 w-4 text-volt" />
            <p className="text-xs font-semibold text-white">Streaks</p>
          </div>
          <div className="rounded-lg bg-ink/70 p-3">
            <Target className="mb-2 h-4 w-4 text-bolt" />
            <p className="text-xs font-semibold text-white">Macros</p>
          </div>
          <div className="rounded-lg bg-ink/70 p-3">
            <Dumbbell className="mb-2 h-4 w-4 text-ember" />
            <p className="text-xs font-semibold text-white">Lifts</p>
          </div>
        </div>

        <div className="mt-5 grid gap-3">
          <div>
            <label className={labelClass}>Name</label>
            <input className={fieldClass} value={form.name} onChange={(event) => updateField("name", event.target.value)} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>Age</label>
              <input
                className={fieldClass}
                type="number"
                value={form.age}
                onChange={(event) => updateField("age", Number(event.target.value))}
              />
            </div>
            <div>
              <label className={labelClass}>Goal</label>
              <select
                className={fieldClass}
                value={form.goal}
                onChange={(event) => updateField("goal", event.target.value as FitnessGoal)}
              >
                <option>Bulk</option>
                <option>Cut</option>
                <option>Maintain</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>Current weight</label>
              <input
                className={fieldClass}
                type="number"
                value={form.currentWeight}
                onChange={(event) => updateField("currentWeight", Number(event.target.value))}
              />
            </div>
            <div>
              <label className={labelClass}>Goal weight</label>
              <input
                className={fieldClass}
                type="number"
                value={form.goalWeight}
                onChange={(event) => updateField("goalWeight", Number(event.target.value))}
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>Calories</label>
              <input
                className={fieldClass}
                type="number"
                value={form.calorieTarget}
                onChange={(event) => updateField("calorieTarget", Number(event.target.value))}
              />
            </div>
            <div>
              <label className={labelClass}>Protein</label>
              <input
                className={fieldClass}
                type="number"
                value={form.proteinTarget}
                onChange={(event) => updateField("proteinTarget", Number(event.target.value))}
              />
            </div>
          </div>
          <div>
            <label className={labelClass}>Gym days per week</label>
            <input
              className={fieldClass}
              type="number"
              value={form.gymFrequencyGoal}
              onChange={(event) => updateField("gymFrequencyGoal", Number(event.target.value))}
            />
          </div>
        </div>

        <div className="mt-5 grid grid-cols-[1fr_auto] gap-3">
          <button className={primaryButtonClass} type="button" onClick={submit}>
            Enter demo
          </button>
          <button className={secondaryButtonClass} type="button" onClick={() => setForm({ ...demoProfile })}>
            Reset
          </button>
        </div>
      </Card>
    </main>
  );
}
