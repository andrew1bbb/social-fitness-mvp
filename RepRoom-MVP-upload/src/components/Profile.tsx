import { useState } from "react";
import { RotateCcw, Save, User } from "lucide-react";
import type { FitnessGoal, UserProfile } from "../types/fitness";
import { Badge, Card, SectionTitle, fieldClass, labelClass, primaryButtonClass, secondaryButtonClass } from "./ui";

export function Profile({
  profile,
  onSave,
  onResetDemo,
}: {
  profile: UserProfile;
  onSave: (profile: UserProfile) => void;
  onResetDemo: () => void;
}) {
  const [draft, setDraft] = useState(profile);

  const updateField = <K extends keyof UserProfile>(key: K, value: UserProfile[K]) => {
    setDraft((current) => ({ ...current, [key]: value }));
  };

  return (
    <div className="space-y-5">
      <header className="pt-2">
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-volt">Onboarding</p>
        <h1 className="mt-1 text-3xl font-black text-white">Your profile</h1>
        <p className="mt-1 text-sm text-white/55">The first-run setup stays editable for demos and testing.</p>
      </header>

      <Card>
        <SectionTitle eyebrow="Account" title="Goal setup" action={<Badge tone="blue">{draft.goal}</Badge>} />
        <div className="grid gap-3">
          <div>
            <label className={labelClass}>Name</label>
            <input className={fieldClass} value={draft.name} onChange={(event) => updateField("name", event.target.value)} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>Age</label>
              <input
                className={fieldClass}
                type="number"
                value={draft.age}
                onChange={(event) => updateField("age", Number(event.target.value))}
              />
            </div>
            <div>
              <label className={labelClass}>Goal</label>
              <select
                className={fieldClass}
                value={draft.goal}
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
                value={draft.currentWeight}
                onChange={(event) => updateField("currentWeight", Number(event.target.value))}
              />
            </div>
            <div>
              <label className={labelClass}>Goal weight</label>
              <input
                className={fieldClass}
                type="number"
                value={draft.goalWeight}
                onChange={(event) => updateField("goalWeight", Number(event.target.value))}
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>Daily calories</label>
              <input
                className={fieldClass}
                type="number"
                value={draft.calorieTarget}
                onChange={(event) => updateField("calorieTarget", Number(event.target.value))}
              />
            </div>
            <div>
              <label className={labelClass}>Protein target</label>
              <input
                className={fieldClass}
                type="number"
                value={draft.proteinTarget}
                onChange={(event) => updateField("proteinTarget", Number(event.target.value))}
              />
            </div>
          </div>
          <div>
            <label className={labelClass}>Gym frequency goal</label>
            <input
              className={fieldClass}
              type="number"
              value={draft.gymFrequencyGoal}
              onChange={(event) => updateField("gymFrequencyGoal", Number(event.target.value))}
            />
          </div>
          <button className={primaryButtonClass} type="button" onClick={() => onSave(draft)}>
            <Save className="h-4 w-4" />
            Save profile
          </button>
        </div>
      </Card>

      <Card>
        <SectionTitle eyebrow="Demo" title="Pitch controls" />
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-lg bg-ink/70 p-3">
            <User className="mb-2 h-4 w-4 text-volt" />
            <p className="text-lg font-bold text-white">{profile.streak}</p>
            <p className="text-xs text-white/45">Current streak</p>
          </div>
          <div className="rounded-lg bg-ink/70 p-3">
            <Save className="mb-2 h-4 w-4 text-bolt" />
            <p className="text-lg font-bold text-white">{profile.avatarXp}</p>
            <p className="text-xs text-white/45">Base XP</p>
          </div>
        </div>
        <button className={`mt-4 w-full ${secondaryButtonClass}`} type="button" onClick={onResetDemo}>
          <RotateCcw className="h-4 w-4" />
          Reset demo data
        </button>
      </Card>
    </div>
  );
}
