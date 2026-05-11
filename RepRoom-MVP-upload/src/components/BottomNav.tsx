import type { LucideIcon } from "lucide-react";
import { Dumbbell, Home, Trophy, User, Users, Utensils } from "lucide-react";
import type { Screen } from "../types/fitness";

const navItems: Array<{ id: Screen; label: string; icon: LucideIcon }> = [
  { id: "home", label: "Home", icon: Home },
  { id: "food", label: "Food", icon: Utensils },
  { id: "workout", label: "Lift", icon: Dumbbell },
  { id: "leaderboard", label: "Rank", icon: Trophy },
  { id: "checkins", label: "Gym", icon: Users },
  { id: "profile", label: "You", icon: User },
];

export function BottomNav({ active, onChange }: { active: Screen; onChange: (screen: Screen) => void }) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-20 border-t border-white/10 bg-ink/95 px-2 pb-[calc(env(safe-area-inset-bottom)+0.5rem)] pt-2 backdrop-blur">
      <div className="mx-auto grid max-w-md grid-cols-6 gap-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;

          return (
            <button
              key={item.id}
              className={`flex h-14 flex-col items-center justify-center rounded-lg text-[0.68rem] font-semibold transition ${
                isActive ? "bg-volt text-ink" : "text-white/45 hover:bg-white/[0.07] hover:text-white"
              }`}
              type="button"
              onClick={() => onChange(item.id)}
              aria-label={item.label}
              title={item.label}
            >
              <Icon className="mb-1 h-5 w-5" />
              {item.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
