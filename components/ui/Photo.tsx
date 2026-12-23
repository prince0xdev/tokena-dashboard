import { Avatar } from "@heroui/react";
import type { Profile } from "@/lib/demo/types";

/** The photo of a person, or their initials. */
export function Photo({ profile, className }: { profile: Profile; className: string }) {
  const initials = profile.name.split(" ").map((word) => word.slice(0, 1));
  return (
    <Avatar className={`shrink-0 ${className}`}>
      {profile.photo && <Avatar.Image src={profile.photo} alt="" />}
      <Avatar.Fallback className="bg-brand-soft font-semibold text-brand-text">
        {initials.slice(0, 2).join("").toUpperCase()}
      </Avatar.Fallback>
    </Avatar>
  );
}
