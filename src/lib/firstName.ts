// Public pages show reviewers by first name only (AJ, 15 Dec).
export function firstName(name?: string): string {
  return (name ?? '').trim().split(/\s+/)[0] ?? '';
}
export function firstInitial(name?: string): string {
  return firstName(name).charAt(0).toUpperCase();
}
