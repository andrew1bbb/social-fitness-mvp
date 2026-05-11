import type { PropsWithChildren, ReactNode } from "react";
import { Flame, Swords, Trophy } from "lucide-react";
import { clampPercent, getAvatarLevel, getLevelProgress } from "../lib/fitness";

export function Card({ children, className = "" }: PropsWithChildren<{ className?: string }>) {
  return (
    <section className={`rounded-lg border border-white/10 bg-white/[0.06] p-4 shadow-glow ${className}`}>
      {children}
    </section>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  action,
}: {
  eyebrow?: string;
  title: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-3 flex items-end justify-between gap-3">
      <div>
        {eyebrow ? (
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-volt">{eyebrow}</p>
        ) : null}
        <h2 className="text-lg font-semibold text-white">{title}</h2>
      </div>
      {action}
    </div>
  );
}

export function StatCard({
  icon,
  label,
  value,
  sublabel,
  tone = "green",
}: {
  icon: ReactNode;
  label: string;
  value: string;
  sublabel: string;
  tone?: "green" | "blue" | "orange";
}) {
  const toneClass =
    tone === "green"
      ? "bg-volt/15 text-volt"
      : tone === "blue"
        ? "bg-bolt/15 text-bolt"
        : "bg-ember/15 text-ember";

  return (
    <div className="rounded-lg border border-white/10 bg-ink/70 p-3">
      <div className={`mb-3 flex h-9 w-9 items-center justify-center rounded-lg ${toneClass}`}>{icon}</div>
      <p className="text-xs text-white/55">{label}</p>
      <p className="mt-1 text-2xl font-bold text-white">{value}</p>
      <p className="mt-1 text-xs text-white/45">{sublabel}</p>
    </div>
  );
}

export function ProgressBar({
  value,
  max,
  tone = "green",
}: {
  value: number;
  max: number;
  tone?: "green" | "blue" | "orange";
}) {
  const percent = clampPercent(value, max);
  const toneClass = tone === "green" ? "bg-volt" : tone === "blue" ? "bg-bolt" : "bg-ember";

  return (
    <div className="h-2 w-full overflow-hidden rounded-md bg-white/10">
      <div className={`h-full rounded-md ${toneClass}`} style={{ width: `${percent}%` }} />
    </div>
  );
}

export function Badge({
  children,
  tone = "green",
}: PropsWithChildren<{ tone?: "green" | "blue" | "orange" | "muted" }>) {
  const toneClass =
    tone === "green"
      ? "border-volt/30 bg-volt/10 text-volt"
      : tone === "blue"
        ? "border-bolt/30 bg-bolt/10 text-bolt"
        : tone === "orange"
          ? "border-ember/30 bg-ember/10 text-ember"
          : "border-white/10 bg-white/10 text-white/65";

  return (
    <span className={`inline-flex items-center rounded-md border px-2 py-1 text-[0.7rem] font-semibold ${toneClass}`}>
      {children}
    </span>
  );
}

export function AvatarCard({
  xp,
  streak,
  workoutDone,
}: {
  xp: number;
  streak: number;
  workoutDone: boolean;
}) {
  const level = getAvatarLevel(xp);
  const progress = getLevelProgress(xp);

  return (
    <Card className="overflow-hidden bg-gradient-to-br from-white/[0.08] to-white/[0.03]">
      <div className="flex items-center gap-4">
        <div className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-lg border border-volt/30 bg-volt/10 shadow-glow">
          <div className="absolute right-2 top-2 h-2 w-2 rounded-md bg-volt" />
          <Swords className="h-9 w-9 text-volt" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="blue">Level {level}</Badge>
            <Badge tone={workoutDone ? "green" : "muted"}>{workoutDone ? "Workout locked" : "Workout open"}</Badge>
          </div>
          <h3 className="mt-2 text-xl font-bold text-white">Campus Crusher</h3>
          <div className="mt-3">
            <div className="mb-1 flex justify-between text-xs text-white/55">
              <span>{progress}% to next level</span>
              <span>{xp} XP</span>
            </div>
            <ProgressBar value={progress} max={100} tone="green" />
          </div>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <div className="rounded-lg bg-ink/70 p-3">
          <div className="flex items-center gap-2 text-ember">
            <Flame className="h-4 w-4" />
            <span className="text-sm font-semibold">{streak} day streak</span>
          </div>
          <p className="mt-1 text-xs text-white/45">Streak XP scales every week.</p>
        </div>
        <div className="rounded-lg bg-ink/70 p-3">
          <div className="flex items-center gap-2 text-bolt">
            <Trophy className="h-4 w-4" />
            <span className="text-sm font-semibold">Top 5 chase</span>
          </div>
          <p className="mt-1 text-xs text-white/45">Climb by staying consistent.</p>
        </div>
      </div>
    </Card>
  );
}

export const fieldClass =
  "w-full rounded-lg border border-white/10 bg-ink/80 px-3 py-3 text-sm text-white outline-none transition placeholder:text-white/35 focus:border-volt/60 focus:ring-2 focus:ring-volt/15";

export const labelClass = "mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-white/50";

export const primaryButtonClass =
  "inline-flex items-center justify-center gap-2 rounded-lg bg-volt px-4 py-3 text-sm font-bold text-ink transition hover:bg-volt/90 disabled:cursor-not-allowed disabled:bg-white/15 disabled:text-white/35";

export const secondaryButtonClass =
  "inline-flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.07] px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/[0.11]";
