import { Badge, type BadgeVariant } from "@/components/ui/Badge";

export function FixtureStatusBadge({
  isFinished,
  isScored,
  isLocked,
}: {
  isFinished: boolean;
  isScored: boolean;
  isLocked: boolean;
}) {
  const label = isFinished ? (isScored ? "Scored" : "FT") : isLocked ? "Locked" : "Upcoming";
  const variant: BadgeVariant = isFinished ? "solid" : isLocked ? "muted" : "outline";

  return <Badge variant={variant}>{label}</Badge>;
}
