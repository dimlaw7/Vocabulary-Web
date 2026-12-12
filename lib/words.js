import { db } from "./db";
import { getSettings } from "./settings";
import { startOfStudyDay } from "./dates";

export async function addWord({
  word,
  definition,
  example = "",
  pronunciation = "",
  language = "English",
  part_of_speech = "",
  forms = {},
}) {
  const now = new Date().toISOString();

  return db.words.add({
    word,
    definition,
    example,
    pronunciation,
    language,
    part_of_speech,
    forms,

    repetitions: 0,
    interval: 0,
    ease_factor: 2.5,

    next_review_at: null,
    last_reviewed_at: null,

    created_at: now,
    updated_at: now,
  });
}

export async function getWords() {
  return db.words.orderBy("created_at").reverse().toArray();
}

export async function getWord(id) {
  return db.words.get(id);
}

export async function updateWord(id, changes) {
  return db.words.update(id, {
    ...changes,
    updated_at: new Date().toISOString(),
  });
}

export async function deleteWord(id) {
  await db.transaction("rw", db.words, db.reviews, async () => {
    await db.reviews.where("word_id").equals(id).delete();
    await db.words.delete(id);
  });
}

export async function updateWordAfterReview(id, scheduling) {
  return db.words.update(id, {
    repetitions: scheduling.repetitions,
    interval: scheduling.interval,
    ease_factor: scheduling.easeFactor,
    next_review_at: scheduling.nextReviewAt,
    last_reviewed_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  });
}

export async function getDueWords() {
  const words = await db.words.toArray();
  const now = new Date();

  return words.filter((word) => {
    if (!word.next_review_at) {
      return true;
    }

    return new Date(word.next_review_at) <= now;
  });
}

export const NEW_WORDS_PER_DAY = 10;

/**
 * Today's session queue:
 *  1. words already in rotation that are due, most overdue first
 *  2. brand-new words (oldest added first), capped per day
 */
export async function getStudyQueue({ newLimit } = {}) {
  const settings = await getSettings();
  const limit = newLimit ?? settings.newWordsPerDay;

  const words = await db.words.toArray();
  const now = new Date();

  // "Today" begins at the user's chosen day-start hour
  const startISO = startOfStudyDay(now, settings.dayStartHour).toISOString();

  const todaysReviews = await db.reviews
    .where("reviewed_at")
    .aboveOrEqual(startISO)
    .toArray();
  const earlierReviews = await db.reviews
    .where("reviewed_at")
    .below(startISO)
    .toArray();

  const seenBefore = new Set(earlierReviews.map((r) => r.word_id));
  const introducedToday = new Set(
    todaysReviews.map((r) => r.word_id).filter((id) => !seenBefore.has(id)),
  );

  const due = words
    .filter((w) => w.next_review_at && new Date(w.next_review_at) <= now)
    .sort((a, b) => new Date(a.next_review_at) - new Date(b.next_review_at));

  const remainingNew = Math.max(0, limit - introducedToday.size);

  const fresh = words
    .filter((w) => !w.next_review_at)
    .sort((a, b) => new Date(a.created_at) - new Date(b.created_at))
    .slice(0, remainingNew);

  return [...due, ...fresh];
}

export async function addUserSentence(id, text) {
  const word = await db.words.get(id);
  if (!word) return;

  const now = new Date().toISOString();

  // Keep the 10 most recent
  const sentences = [
    ...(word.user_sentences || []),
    { text, created_at: now },
  ].slice(-10);

  return db.words.update(id, { user_sentences: sentences, updated_at: now });
}
