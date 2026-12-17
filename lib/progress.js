import { db } from "./db";
import { getSettings } from "./settings";
import { startOfStudyDay } from "./dates";

const pad = (n) => String(n).padStart(2, "0");

function dayKey(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function stageOf(word) {
  if (!word.last_reviewed_at) return "new";
  if (word.interval >= 21) return "mastered";
  if (word.interval >= 7) return "familiar";
  return "learning";
}

export async function getProgressData() {
  const { dayStartHour, dailyGoal } = await getSettings();

  const words = await db.words.toArray();
  const reviews = await db.reviews.toArray();

  // Which study day a moment belongs to
  const keyFor = (date) => dayKey(startOfStudyDay(date, dayStartHour));

  const byDay = {};
  for (const review of reviews) {
    const key = keyFor(new Date(review.reviewed_at));
    byDay[key] = (byDay[key] || 0) + 1;
  }

  const todayStart = startOfStudyDay(new Date(), dayStartHour);

  // Last 14 study days
  const last14 = [];
  for (let i = 13; i >= 0; i--) {
    const date = new Date(todayStart);
    date.setDate(date.getDate() - i);
    const key = dayKey(date);

    last14.push({
      key,
      label: date.toLocaleDateString(undefined, { weekday: "short" }),
      count: byDay[key] || 0,
    });
  }

  // Current streak: today doesn't break it until the day is over
  const cursor = new Date(todayStart);
  if (!byDay[dayKey(cursor)]) cursor.setDate(cursor.getDate() - 1);

  let currentStreak = 0;
  while (byDay[dayKey(cursor)]) {
    currentStreak++;
    cursor.setDate(cursor.getDate() - 1);
  }

  // Best streak
  let bestStreak = 0;
  let run = 0;
  let previous = null;

  for (const key of Object.keys(byDay).sort()) {
    const [y, m, d] = key.split("-").map(Number);
    const date = new Date(y, m - 1, d);

    if (previous && Math.round((date - previous) / 86400000) === 1) {
      run++;
    } else {
      run = 1;
    }

    bestStreak = Math.max(bestStreak, run);
    previous = date;
  }

  const stages = { new: 0, learning: 0, familiar: 0, mastered: 0 };
  for (const word of words) stages[stageOf(word)]++;

  const byType = {};
  for (const review of reviews) {
    const type = review.exercise_type || "recall";
    if (!byType[type]) byType[type] = { total: 0, passed: 0 };

    byType[type].total++;
    if (review.result !== "forgot") byType[type].passed++;
  }

  const misses = {};
  for (const review of reviews) {
    if (review.result === "forgot") {
      misses[review.word_id] = (misses[review.word_id] || 0) + 1;
    }
  }

  const wordById = new Map(words.map((w) => [w.id, w]));

  const trickiest = Object.entries(misses)
    .map(([id, count]) => ({ word: wordById.get(Number(id)), misses: count }))
    .filter((item) => item.word)
    .sort((a, b) => b.misses - a.misses)
    .slice(0, 5);

  return {
    totalWords: words.length,
    totalReviews: reviews.length,
    todayCount: byDay[dayKey(todayStart)] || 0,
    dailyGoal,
    currentStreak,
    bestStreak,
    last14,
    stages,
    byType,
    trickiest,
  };
}

export async function getStreak() {
  const data = await getProgressData();

  return {
    currentStreak: data.currentStreak,
    todayCount: data.todayCount,
    dailyGoal: data.dailyGoal,
  };
}
