import { db } from "./db";
import { saveSettings } from "./settings";

const FORMAT = "leximind-backup";
const VERSION = 1;

export async function createBackup() {
  const [words, reviews, settings] = await Promise.all([
    db.words.toArray(),
    db.reviews.toArray(),
    db.settings.get("app"),
  ]);

  return {
    format: FORMAT,
    version: VERSION,
    exportedAt: new Date().toISOString(),
    words,
    reviews,
    settings: settings || null,
  };
}

export async function downloadBackup() {
  const backup = await createBackup();

  const blob = new Blob([JSON.stringify(backup, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = `leximind-backup-${backup.exportedAt.slice(0, 10)}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);

  await saveSettings({ lastBackupAt: backup.exportedAt });

  return {
    words: backup.words.length,
    reviews: backup.reviews.length,
    exportedAt: backup.exportedAt,
  };
}

function validate(data) {
  if (!data || data.format !== FORMAT) {
    throw new Error("This file isn't a LexiMind backup.");
  }

  if (!Array.isArray(data.words) || !Array.isArray(data.reviews)) {
    throw new Error("The backup file is incomplete.");
  }

  const invalid = data.words.find(
    (w) => !w || typeof w.word !== "string" || typeof w.definition !== "string",
  );

  if (invalid) {
    throw new Error("The backup contains an invalid word entry.");
  }
}

// Replaces everything currently saved in this browser
export async function restoreBackup(file) {
  let data;

  try {
    data = JSON.parse(await file.text());
  } catch {
    throw new Error("That file isn't valid JSON.");
  }

  validate(data);

  await db.transaction("rw", db.words, db.reviews, db.settings, async () => {
    await db.words.clear();
    await db.reviews.clear();

    await db.words.bulkAdd(data.words);
    await db.reviews.bulkAdd(data.reviews);

    if (data.settings && typeof data.settings === "object") {
      await db.settings.put({ ...data.settings, key: "app" });
    }
  });

  return { words: data.words.length, reviews: data.reviews.length };
}
