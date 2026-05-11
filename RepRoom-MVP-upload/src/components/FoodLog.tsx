import { FormEvent, useState } from "react";
import { Camera, Plus, ScanLine, Trash2, Utensils } from "lucide-react";
import { quickFoods } from "../data/demoData";
import { createId } from "../lib/fitness";
import type { FoodEntry, NutritionTotals, UserProfile } from "../types/fitness";
import { Badge, Card, ProgressBar, SectionTitle, fieldClass, labelClass, primaryButtonClass, secondaryButtonClass } from "./ui";

type FoodForm = Omit<FoodEntry, "id" | "date">;

const emptyFood: FoodForm = {
  name: "",
  calories: 0,
  protein: 0,
  carbs: 0,
  fats: 0,
};

export function FoodLog({
  profile,
  foods,
  totals,
  today,
  onAddFood,
  onDeleteFood,
}: {
  profile: UserProfile;
  foods: FoodEntry[];
  totals: NutritionTotals;
  today: string;
  onAddFood: (food: FoodEntry) => void;
  onDeleteFood: (foodId: string) => void;
}) {
  const [form, setForm] = useState<FoodForm>(emptyFood);

  const updateField = <K extends keyof FoodForm>(key: K, value: FoodForm[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.name.trim()) return;

    onAddFood({
      ...form,
      id: createId(),
      name: form.name.trim(),
      date: today,
    });
    setForm(emptyFood);
  };

  return (
    <div className="space-y-5">
      <header className="pt-2">
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-volt">Food log</p>
        <h1 className="mt-1 text-3xl font-black text-white">Fuel tracker</h1>
        <p className="mt-1 text-sm text-white/55">Fast macro logging for dining hall meals and late-night protein.</p>
      </header>

      <Card>
        <SectionTitle eyebrow="Today" title="Macro totals" action={<Badge tone="green">{foods.length} entries</Badge>} />
        <div className="space-y-4">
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
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg bg-ink/70 p-3">
              <p className="text-xl font-bold text-white">{totals.carbs}g</p>
              <p className="text-xs text-white/45">Carbs</p>
            </div>
            <div className="rounded-lg bg-ink/70 p-3">
              <p className="text-xl font-bold text-white">{totals.fats}g</p>
              <p className="text-xs text-white/45">Fats</p>
            </div>
          </div>
        </div>
      </Card>

      <Card className="border-bolt/20">
        <SectionTitle eyebrow="Future AI" title="Photo meal scan" action={<Badge tone="blue">Mockup</Badge>} />
        <div className="flex items-center gap-4 rounded-lg border border-dashed border-bolt/30 bg-bolt/10 p-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-bolt/15 text-bolt">
            <Camera className="h-7 w-7" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-white">Snap a plate, estimate calories, confirm macros.</p>
            <p className="mt-1 text-xs text-white/50">Manual entry is live in this MVP.</p>
          </div>
          <ScanLine className="hidden h-6 w-6 text-bolt sm:block" />
        </div>
      </Card>

      <Card>
        <SectionTitle eyebrow="Quick add" title="Common campus meals" />
        <div className="grid gap-2">
          {quickFoods.map((food) => (
            <button
              key={food.name}
              className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-ink/70 p-3 text-left transition hover:border-volt/40"
              type="button"
              onClick={() => onAddFood({ ...food, id: createId(), date: today })}
            >
              <div>
                <p className="font-semibold text-white">{food.name}</p>
                <p className="mt-1 text-xs text-white/45">
                  {food.calories} cal • {food.protein}g protein
                </p>
              </div>
              <Plus className="h-5 w-5 shrink-0 text-volt" />
            </button>
          ))}
        </div>
      </Card>

      <Card>
        <SectionTitle eyebrow="Manual" title="Add food" />
        <form className="grid gap-3" onSubmit={submit}>
          <div>
            <label className={labelClass}>Food name</label>
            <input
              className={fieldClass}
              placeholder="Turkey sandwich"
              value={form.name}
              onChange={(event) => updateField("name", event.target.value)}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>Calories</label>
              <input
                className={fieldClass}
                type="number"
                value={form.calories || ""}
                onChange={(event) => updateField("calories", Number(event.target.value))}
              />
            </div>
            <div>
              <label className={labelClass}>Protein</label>
              <input
                className={fieldClass}
                type="number"
                value={form.protein || ""}
                onChange={(event) => updateField("protein", Number(event.target.value))}
              />
            </div>
            <div>
              <label className={labelClass}>Carbs</label>
              <input
                className={fieldClass}
                type="number"
                value={form.carbs || ""}
                onChange={(event) => updateField("carbs", Number(event.target.value))}
              />
            </div>
            <div>
              <label className={labelClass}>Fats</label>
              <input
                className={fieldClass}
                type="number"
                value={form.fats || ""}
                onChange={(event) => updateField("fats", Number(event.target.value))}
              />
            </div>
          </div>
          <button className={primaryButtonClass} type="submit">
            <Utensils className="h-4 w-4" />
            Save meal
          </button>
        </form>
      </Card>

      <Card>
        <SectionTitle eyebrow="History" title="Today’s foods" />
        <div className="space-y-2">
          {foods.length === 0 ? (
            <p className="rounded-lg bg-ink/70 p-4 text-sm text-white/50">No food logged today.</p>
          ) : (
            foods.map((food) => (
              <div key={food.id} className="flex items-center gap-3 rounded-lg bg-ink/70 p-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-volt/10 text-volt">
                  <Utensils className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-white">{food.name}</p>
                  <p className="text-xs text-white/45">
                    {food.calories} cal • {food.protein}p • {food.carbs}c • {food.fats}f
                  </p>
                </div>
                <button
                  className={secondaryButtonClass}
                  type="button"
                  onClick={() => onDeleteFood(food.id)}
                  aria-label={`Delete ${food.name}`}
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
