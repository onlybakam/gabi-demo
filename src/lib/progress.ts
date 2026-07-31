// Progress is kept in localStorage: how many rounds each set has been shown.
// This is the frontend-only stand-in for a backend. It works on one device and
// resets if storage is cleared. Moving this to the cloud — so a family can pick
// up on any device — is exactly the moment we'd add a database. That's where
// this demo stops.

const KEY = "gabi-lee-progress";

export type Progress = Record<string, number>;

export function loadProgress(): Progress {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(window.localStorage.getItem(KEY) ?? "{}");
  } catch {
    return {};
  }
}

export function recordRound(setId: string) {
  const progress = loadProgress();
  progress[setId] = (progress[setId] ?? 0) + 1;
  window.localStorage.setItem(KEY, JSON.stringify(progress));
}
