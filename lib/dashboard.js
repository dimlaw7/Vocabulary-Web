import { db } from "./db";
import { getStudyQueue } from "./words";
import { getSettings } from "./settings";
import { getProgressData } from "./progress";

export async function getDashboardData() {
  const words = await db.words.toArray();
  const reviews = await db.reviews.toArray();

  const [queue, settings, progress] = await Promise.all([
    getStudyQueue(),
    getSettings(),
    getProgressData(),
  ]);

  const learnedWords = words.filter((word) => word.repetitions > 0);

  const successfulReviews = reviews.filter(
    (review) => review.result !== "forgot",
  ).length;

  const recallRate =
    reviews.length > 0
      ? Math.round((successfulReviews / reviews.length) * 100)
      : 0;

  const recentWords = [...words]
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    .slice(0, 5);

  // Nudge toward a backup once there is something worth losing
  const daysSinceBackup = settings.lastBackupAt
    ? Math.floor(
        (Date.now() - new Date(settings.lastBackupAt).getTime()) / 86400000,
      )
    : null;

  const needsBackup =
    words.length >= 10 && (daysSinceBackup === null || daysSinceBackup > 30);

  return {
    totalWords: words.length,
    learnedWords: learnedWords.length,
    dueWords: queue.length,
    recallRate,
    recentWords,
    todayCount: progress.todayCount,
    dailyGoal: progress.dailyGoal,
    currentStreak: progress.currentStreak,
    needsBackup,
  };
}
