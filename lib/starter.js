import { db } from "./db";
import { addWord } from "./words";

export const STARTER_WORDS = [
  {
    word: "diligent",
    part_of_speech: "adjective",
    definition: "hardworking and careful in your work or duties",
    example: "She was a diligent student who revised every night.",
    pronunciation: "DIL-i-jent",
    forms: { noun: "diligence", adverb: "diligently" },
  },
  {
    word: "ubiquitous",
    part_of_speech: "adjective",
    definition: "seeming to be present everywhere at the same time",
    example: "Smartphones have become ubiquitous in modern life.",
    pronunciation: "yoo-BIK-wi-tus",
    forms: { noun: "ubiquity" },
  },
  {
    word: "meticulous",
    part_of_speech: "adjective",
    definition: "showing great attention to detail; very careful and precise",
    example: "The editor was meticulous about checking every reference.",
    pronunciation: "meh-TIK-yuh-lus",
    forms: { adverb: "meticulously", noun: "meticulousness" },
  },
  {
    word: "resilient",
    part_of_speech: "adjective",
    definition: "able to recover quickly after difficulties",
    example: "Resilient communities rebuild quickly after floods.",
    pronunciation: "ri-ZIL-yent",
    forms: { noun: "resilience" },
  },
  {
    word: "ambiguous",
    part_of_speech: "adjective",
    definition: "having more than one possible meaning; unclear",
    example:
      "The instructions were ambiguous, so everyone read them differently.",
    pronunciation: "am-BIG-yoo-us",
    forms: { noun: "ambiguity", adverb: "ambiguously" },
  },
  {
    word: "reluctant",
    part_of_speech: "adjective",
    definition: "unwilling and hesitant to do something",
    example: "He was reluctant to speak in front of the whole class.",
    pronunciation: "ri-LUK-tent",
    forms: { noun: "reluctance", adverb: "reluctantly" },
  },
  {
    word: "thrive",
    part_of_speech: "verb",
    definition: "to grow, develop or succeed well",
    example: "Many small businesses thrive when the local economy is strong.",
    pronunciation: "THRYVE",
    forms: { adjective: "thriving" },
  },
  {
    word: "scrutinize",
    part_of_speech: "verb",
    definition: "to examine something very carefully",
    example: "Auditors scrutinize every transaction in the account.",
    pronunciation: "SKROO-ti-nyze",
    forms: { noun: "scrutiny" },
  },
  {
    word: "pragmatic",
    part_of_speech: "adjective",
    definition: "dealing with problems in a practical, realistic way",
    example:
      "She took a pragmatic approach and fixed the urgent problem first.",
    pronunciation: "prag-MAT-ik",
    forms: { adverb: "pragmatically", noun: "pragmatism" },
  },
  {
    word: "eloquent",
    part_of_speech: "adjective",
    definition: "able to express ideas fluently and persuasively",
    example: "The speaker gave an eloquent defence of public libraries.",
    pronunciation: "EL-uh-kwent",
    forms: { noun: "eloquence", adverb: "eloquently" },
  },
];

// Adds the pack, skipping words the user already has
export async function addStarterWords() {
  const existing = new Set(
    (await db.words.toArray()).map((w) => w.word.trim().toLowerCase()),
  );

  let added = 0;

  for (const entry of STARTER_WORDS) {
    if (existing.has(entry.word.toLowerCase())) continue;

    await addWord({ ...entry, language: "English" });
    added++;
  }

  return added;
}
