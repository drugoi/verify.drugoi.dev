export type CompareTone = "danger" | "success" | "muted" | "default" | undefined;

export function compareToneClass(tone: CompareTone): string {
  switch (tone) {
    case "danger":
      return "font-medium text-[var(--danger)]";
    case "success":
      return "font-medium text-[var(--success)]";
    case "muted":
      return "text-[var(--ink-secondary)]";
    case "default":
    case undefined:
      return "text-[var(--ink)]";
    default: {
      const _exhaustive: never = tone;
      return _exhaustive;
    }
  }
}
