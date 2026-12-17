import { db } from "./db";

export const DEFAULT_SETTINGS = {
  newWordsPerDay: 10,
  dailyGoal: 10,
  typoStrictness: "normal", // "strict" | "normal" | "lenient"
  dayStartHour: 0, // 0 = midnight; 4 = day starts at 4:00 AM
  lastBackupAt: null,
};

export const LIMITS = {
  newWordsPerDay: [0, 100],
  dailyGoal: [1, 200],
  dayStartHour: [0, 6],
};

export const STRICTNESS_OPTIONS = ["strict", "normal", "lenient"];

const KEY = "app";

function clampInt(value, [min, max], fallback) {
  if (value === "" || value === null || value === undefined) return fallback;

  const n = Math.round(Number(value));
  if (!Number.isFinite(n)) return fallback;

  return Math.min(max, Math.max(min, n));
}

function normalize(raw = {}) {
  return {
    newWordsPerDay: clampInt(
      raw.newWordsPerDay,
      LIMITS.newWordsPerDay,
      DEFAULT_SETTINGS.newWordsPerDay,
    ),
    dailyGoal: clampInt(
      raw.dailyGoal,
      LIMITS.dailyGoal,
      DEFAULT_SETTINGS.dailyGoal,
    ),
    dayStartHour: clampInt(
      raw.dayStartHour,
      LIMITS.dayStartHour,
      DEFAULT_SETTINGS.dayStartHour,
    ),
    typoStrictness: STRICTNESS_OPTIONS.includes(raw.typoStrictness)
      ? raw.typoStrictness
      : DEFAULT_SETTINGS.typoStrictness,
    lastBackupAt:
      typeof raw.lastBackupAt === "string" ? raw.lastBackupAt : null,
  };
}

export async function getSettings() {
  const row = await db.settings.get(KEY);
  return normalize(row || {});
}

export async function saveSettings(changes) {
  const current = await getSettings();
  const next = normalize({ ...current, ...changes });

  await db.settings.put({ key: KEY, ...next });
  return next;
}

export async function resetSettings() {
  await db.settings.delete(KEY);
  return { ...DEFAULT_SETTINGS };
}
