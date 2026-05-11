import { Flame, Medal, Swords, Trophy } from "lucide-react";
import type { Friend, UserProfile } from "../types/fitness";
import { getAvatarLevel } from "../lib/fitness";
import { Badge, Card, ProgressBar, SectionTitle } from "./ui";

export function Leaderboard({
  profile,
  friends,
  weeklyWorkouts,
  dailyXp,
}: {
  profile: UserProfile;
  friends: Friend[];
  weeklyWorkouts: number;
  dailyXp: number;
}) {
  const ranked = [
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
  ].sort((a, b) => b.streak - a.streak || b.weeklyWorkouts - a.weeklyWorkouts);

  const userRank = ranked.findIndex((friend) => friend.id === "you") + 1;

  return (
    <div className="space-y-5">
      <header className="pt-2">
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-volt">Leaderboard</p>
        <h1 className="mt-1 text-3xl font-black text-white">Campus rank</h1>
        <p className="mt-1 text-sm text-white/55">Friends ranked by streak, weekly consistency, and avatar grind.</p>
      </header>

      <Card className="border-volt/20">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-volt text-ink shadow-glow">
            <Trophy className="h-9 w-9" />
          </div>
          <div>
            <p className="text-sm text-white/55">Your current rank</p>
            <p className="text-4xl font-black text-white">#{userRank}</p>
          </div>
        </div>
        <div className="mt-4">
          <div className="mb-2 flex justify-between text-sm">
            <span className="text-white/60">Chase top 3</span>
            <span className="font-semibold text-white">{Math.max(0, ranked[2]?.streak - profile.streak + 1)} streak days</span>
          </div>
          <ProgressBar value={ranked.length - userRank + 1} max={ranked.length} tone="green" />
        </div>
      </Card>

      <Card>
        <SectionTitle eyebrow="Friends" title="Streak table" />
        <div className="space-y-3">
          {ranked.map((friend, index) => {
            const isYou = friend.id === "you";
            const tone = friend.accent === "volt" ? "green" : friend.accent === "bolt" ? "blue" : "orange";

            return (
              <div
                key={friend.id}
                className={`rounded-lg border p-3 ${
                  isYou ? "border-volt/40 bg-volt/10" : "border-white/10 bg-ink/70"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-lg font-black ${
                      index === 0 ? "bg-volt text-ink" : index === 1 ? "bg-bolt text-ink" : "bg-white/10 text-white"
                    }`}
                  >
                    {index < 3 ? <Medal className="h-5 w-5" /> : index + 1}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="truncate font-semibold text-white">{isYou ? `${friend.name} (you)` : friend.name}</p>
                      {friend.streak >= 7 ? <Flame className="h-4 w-4 text-ember" /> : null}
                    </div>
                    <p className="text-xs text-white/45">{friend.handle}</p>
                  </div>
                  <Badge tone={tone}>Lv {friend.avatarLevel}</Badge>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-lg bg-ink/70 p-2">
                    <p className="text-lg font-bold text-white">{friend.streak}</p>
                    <p className="text-[0.68rem] text-white/45">Streak</p>
                  </div>
                  <div className="rounded-lg bg-ink/70 p-2">
                    <p className="text-lg font-bold text-white">{friend.weeklyWorkouts}</p>
                    <p className="text-[0.68rem] text-white/45">Week</p>
                  </div>
                  <div className="rounded-lg bg-ink/70 p-2">
                    <p className="text-lg font-bold text-white">{friend.xp}</p>
                    <p className="text-[0.68rem] text-white/45">XP</p>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <Badge tone={friend.streak >= 7 ? "orange" : "muted"}>{friend.badge}</Badge>
                  <div className="flex items-center gap-1 text-xs text-white/45">
                    <Swords className="h-3.5 w-3.5" />
                    {friend.checkedIn ? "At gym" : friend.lastCheckIn}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
