// Per-visitor learning-path progress, kept in this browser only.
// Every access is guarded: storage can be unavailable (private mode,
// blocked site data), and progress then simply doesn't persist.

export type Progress = { steps: string[]; checks: number[] };

const EMPTY: Progress = { steps: [], checks: [] };

const storageKey = (id: string) => `path-progress:${id}`;

export function loadProgress(id: string): Progress {
  try {
    const raw = window.localStorage.getItem(storageKey(id));
    if (!raw) return EMPTY;
    const parsed = JSON.parse(raw) as Partial<Progress>;
    return {
      steps: Array.isArray(parsed.steps) ? parsed.steps : [],
      checks: Array.isArray(parsed.checks) ? parsed.checks : [],
    };
  } catch {
    return EMPTY;
  }
}

export function saveProgress(id: string, progress: Progress) {
  try {
    window.localStorage.setItem(storageKey(id), JSON.stringify(progress));
  } catch {
    // Progress just won't persist.
  }
}
