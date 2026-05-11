import { MapPin, Radio, Users } from "lucide-react";
import type { Friend, UserProfile } from "../types/fitness";
import { Badge, Card, SectionTitle, primaryButtonClass, secondaryButtonClass } from "./ui";

export function CheckIns({
  profile,
  friends,
  onToggleCheckIn,
}: {
  profile: UserProfile;
  friends: Friend[];
  onToggleCheckIn: () => void;
}) {
  const activeFriends = friends.filter((friend) => friend.checkedIn);
  const gymCount = activeFriends.length + (profile.checkedIn ? 1 : 0);

  return (
    <div className="space-y-5">
      <header className="pt-2">
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-volt">Gym check-ins</p>
        <h1 className="mt-1 text-3xl font-black text-white">Who’s lifting?</h1>
        <p className="mt-1 text-sm text-white/55">Mocked location status for the social demo.</p>
      </header>

      <Card className={profile.checkedIn ? "border-volt/30" : "border-white/10"}>
        <SectionTitle eyebrow="Your status" title={profile.checkedIn ? "You are at Main Rec" : "You are offline"} />
        <button className={profile.checkedIn ? secondaryButtonClass : primaryButtonClass} type="button" onClick={onToggleCheckIn}>
          <MapPin className="h-4 w-4" />
          {profile.checkedIn ? "Leave gym" : "Check in now"}
        </button>
      </Card>

      <Card>
        <SectionTitle eyebrow="Live board" title={`${gymCount} friends in the gym`} action={<Badge tone="green">Live mock</Badge>} />
        <div className="grid gap-3">
          {profile.checkedIn ? (
            <div className="flex items-center gap-3 rounded-lg bg-volt/10 p-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-volt text-ink">
                <Radio className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">{profile.name} (you)</p>
                <p className="text-xs text-white/45">Main Rec • checked in now</p>
              </div>
            </div>
          ) : null}

          {activeFriends.map((friend) => (
            <div key={friend.id} className="flex items-center gap-3 rounded-lg bg-ink/70 p-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-bolt/10 text-bolt">
                <Users className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-white">{friend.name}</p>
                <p className="text-xs text-white/45">
                  {friend.lastCheckIn} • {friend.streak} day streak
                </p>
              </div>
              <Badge tone="green">In gym</Badge>
            </div>
          ))}
        </div>
      </Card>

      <Card className="border-bolt/20">
        <SectionTitle eyebrow="Campus map" title="Mock gym zones" />
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-lg border border-volt/20 bg-volt/10 p-4">
            <p className="text-2xl font-black text-white">{profile.checkedIn ? "You + " : ""}{activeFriends.filter((friend) => friend.lastCheckIn === "Main Rec").length}</p>
            <p className="mt-1 text-xs text-white/50">Main Rec</p>
          </div>
          <div className="rounded-lg border border-bolt/20 bg-bolt/10 p-4">
            <p className="text-2xl font-black text-white">{activeFriends.filter((friend) => friend.lastCheckIn === "North Gym").length}</p>
            <p className="mt-1 text-xs text-white/50">North Gym</p>
          </div>
          <div className="rounded-lg border border-ember/20 bg-ember/10 p-4">
            <p className="text-2xl font-black text-white">2</p>
            <p className="mt-1 text-xs text-white/50">Dining hall post-lift</p>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/[0.06] p-4">
            <p className="text-2xl font-black text-white">5</p>
            <p className="mt-1 text-xs text-white/50">Friends training today</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
