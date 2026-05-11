import { FormEvent, useState } from "react";
import { CheckCircle2, Dumbbell, Flame, Plus, Trash2 } from "lucide-react";
import { createId } from "../lib/fitness";
import type { UserProfile, WorkoutEntry } from "../types/fitness";
import { Badge, Card, SectionTitle, fieldClass, labelClass, primaryButtonClass, secondaryButtonClass } from "./ui";

type WorkoutForm = Omit<WorkoutEntry, "id" | "date" | "completed">;

const emptyWorkout: WorkoutForm = {
  exercise: "",
  sets: 3,
  reps: 10,
  weight: 135,
};

export function WorkoutLog({
  profile,
  workouts,
  today,
  workoutDone,
  onAddWorkout,
  onDeleteWorkout,
  onCompleteWorkout,
}: {
  profile: UserProfile;
  workouts: WorkoutEntry[];
  today: string;
  workoutDone: boolean;
  onAddWorkout: (workout: WorkoutEntry) => void;
  onDeleteWorkout: (workoutId: string) => void;
  onCompleteWorkout: () => void;
}) {
  const [form, setForm] = useState<WorkoutForm>(emptyWorkout);

  const updateField = <K extends keyof WorkoutForm>(key: K, value: WorkoutForm[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.exercise.trim()) return;

    onAddWorkout({
      ...form,
      id: createId(),
      exercise: form.exercise.trim(),
      date: today,
      completed: workoutDone,
    });
    setForm(emptyWorkout);
  };

  return (
    <div className="space-y-5">
      <header className="pt-2">
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-volt">Workout log</p>
        <h1 className="mt-1 text-3xl font-black text-white">Lift card</h1>
        <p className="mt-1 text-sm text-white/55">Track sets, lock the workout, and keep the streak alive.</p>
      </header>

      <Card className="border-ember/20">
        <SectionTitle
          eyebrow="Streak"
          title={`${profile.streak} days strong`}
          action={<Badge tone={workoutDone ? "green" : "orange"}>{workoutDone ? "Completed" : "Open"}</Badge>}
        />
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-ember/15 text-ember">
            <Flame className="h-9 w-9" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm leading-6 text-white/60">
              Goal: {profile.gymFrequencyGoal} workouts per week. Finishing today adds XP and moves your leaderboard rank.
            </p>
          </div>
        </div>
        <button className="mt-4 w-full rounded-lg bg-ember px-4 py-3 text-sm font-bold text-ink transition hover:bg-ember/90 disabled:cursor-not-allowed disabled:bg-white/15 disabled:text-white/35" type="button" onClick={onCompleteWorkout} disabled={workoutDone}>
          <CheckCircle2 className="mr-2 inline h-4 w-4" />
          {workoutDone ? "Workout complete" : "Mark workout complete"}
        </button>
      </Card>

      <Card>
        <SectionTitle eyebrow="Manual" title="Add exercise" />
        <form className="grid gap-3" onSubmit={submit}>
          <div>
            <label className={labelClass}>Exercise name</label>
            <input
              className={fieldClass}
              placeholder="Squat"
              value={form.exercise}
              onChange={(event) => updateField("exercise", event.target.value)}
            />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className={labelClass}>Sets</label>
              <input
                className={fieldClass}
                type="number"
                value={form.sets}
                onChange={(event) => updateField("sets", Number(event.target.value))}
              />
            </div>
            <div>
              <label className={labelClass}>Reps</label>
              <input
                className={fieldClass}
                type="number"
                value={form.reps}
                onChange={(event) => updateField("reps", Number(event.target.value))}
              />
            </div>
            <div>
              <label className={labelClass}>Weight</label>
              <input
                className={fieldClass}
                type="number"
                value={form.weight}
                onChange={(event) => updateField("weight", Number(event.target.value))}
              />
            </div>
          </div>
          <button className={primaryButtonClass} type="submit">
            <Plus className="h-4 w-4" />
            Add set
          </button>
        </form>
      </Card>

      <Card>
        <SectionTitle eyebrow="Today" title="Exercises" action={<Badge tone="blue">{today}</Badge>} />
        <div className="space-y-2">
          {workouts.length === 0 ? (
            <p className="rounded-lg bg-ink/70 p-4 text-sm text-white/50">No exercises added today.</p>
          ) : (
            workouts.map((workout) => (
              <div key={workout.id} className="flex items-center gap-3 rounded-lg bg-ink/70 p-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-ember/10 text-ember">
                  <Dumbbell className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-white">{workout.exercise}</p>
                  <p className="text-xs text-white/45">
                    {workout.sets} sets x {workout.reps} reps • {workout.weight} lb
                  </p>
                </div>
                <Badge tone={workout.completed ? "green" : "muted"}>{workout.completed ? "Done" : "Planned"}</Badge>
                <button
                  className={secondaryButtonClass}
                  type="button"
                  onClick={() => onDeleteWorkout(workout.id)}
                  aria-label={`Delete ${workout.exercise}`}
                  title="Delete"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))
          )}
        </div>
      </Card>
    </div>
  );
}
