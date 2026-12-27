export function isFixtureLocked(kickoffIso: string, nowMs = Date.now()): boolean {
    const kickoffMs = new Date(kickoffIso).getTime();
    return Number.isFinite(kickoffMs) && nowMs >= kickoffMs;
  }
  
  export function formatKickoffLocal(kickoffIso: string): string {
    return new Intl.DateTimeFormat(undefined, {
      weekday: "short",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(kickoffIso));
  }