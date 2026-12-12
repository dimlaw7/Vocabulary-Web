const hasForms = (word) =>
  Object.values(word.forms || {}).some((v) => v && v.trim());

function shuffle(items) {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const isLetter = (ch) => /\p{L}/u.test(ch);

// Blank out the word in its example sentence (whole-word matches only).
export function maskExample(example, target) {
  if (!example || !target) return null;

  const lowerExample = example.toLowerCase();
  const lowerTarget = target.toLowerCase();
  let from = 0;

  while (true) {
    const index = lowerExample.indexOf(lowerTarget, from);
    if (index === -1) return null;

    const end = index + lowerTarget.length;
    const before = index > 0 ? example[index - 1] : "";
    const after = end < example.length ? example[end] : "";

    if ((before && isLetter(before)) || (after && isLetter(after))) {
      from = index + 1;
      continue;
    }

    return example.slice(0, index) + "_____" + example.slice(end);
  }
}

function buildRecall(word) {
  const pos = word.part_of_speech;

  return {
    type: "recall",
    label: `What ${pos || "word"} means`,
    prompt: word.definition,
    quoted: true,
    target: word.word,
    forms: word.forms,
    retryMessage: pos
      ? `Close! That's a different form of the word. This one needs the ${pos}.`
      : "Close! That's a different form. Try the exact form from the definition.",
  };
}

function buildCloze(word, maskedSentence) {
  return {
    type: "cloze",
    label: "Fill in the blank",
    prompt: maskedSentence,
    quoted: true,
    badge: word.part_of_speech || null,
    target: word.word,
    forms: word.forms,
    retryMessage:
      "Close! Right word family, but a different form. Check the blank again.",
  };
}

function buildFamily(word) {
  const options = Object.entries(word.forms || {}).filter(
    ([pos, value]) => value && value.trim() && pos !== word.part_of_speech,
  );
  if (options.length === 0) return null;

  const [pos, value] = options[Math.floor(Math.random() * options.length)];

  return {
    type: "family",
    label: `Give the ${pos} form of`,
    prompt: word.word,
    quoted: false,
    sub: word.definition,
    badge: word.part_of_speech || null,
    target: value,
    forms: {},
    retryMessage: `Close, but that's a different form. Look for the ${pos} form.`,
  };
}

function buildChoice(word, allWords) {
  const pool = allWords.filter(
    (other) =>
      other.id !== word.id &&
      other.definition &&
      other.definition.trim().toLowerCase() !==
        word.definition.trim().toLowerCase(),
  );

  // Prefer distractors with the same part of speech so the answer isn't obvious
  const samePos = shuffle(
    pool.filter(
      (o) => word.part_of_speech && o.part_of_speech === word.part_of_speech,
    ),
  );
  const rest = shuffle(pool.filter((o) => !samePos.includes(o)));
  const distractors = [...samePos, ...rest].slice(0, 3);

  if (distractors.length < 2) return null;

  const options = shuffle([
    { text: word.definition, correct: true },
    ...distractors.map((o) => ({ text: o.definition, correct: false })),
  ]).map((option, index) => ({ ...option, key: `option-${index}` }));

  return {
    type: "choice",
    label: "Choose the meaning",
    badge: word.part_of_speech || null,
    options,
  };
}

function buildSentence(word) {
  return {
    type: "sentence",
    label: "Use it in a sentence",
    badge: word.part_of_speech || null,
    sub: word.definition,
  };
}

// Try the saved example and the user's own sentences, in random order
function maskRandomSentence(sentences, target) {
  return (
    shuffle(sentences)
      .map((sentence) => maskExample(sentence, target))
      .find(Boolean) || null
  );
}

/**
 * Pick the exercise from how well the word is known:
 *   new (0 reps)        -> multiple choice (recognition)
 *   learning (1-2 reps) -> cloze (recall with context)
 *   strong (3+ reps)    -> typed recall, sometimes a word-family drill
 * Each step falls back gracefully if the word lacks the data it needs.
 */
export function pickExercise(word, allWords) {
  const reps = word.repetitions || 0;

  const sentences = [
    word.example,
    ...(word.user_sentences || []).map((s) => s.text),
  ].filter(Boolean);
  const maskedSentence = maskRandomSentence(sentences, word.word);

  if (reps === 0) {
    const choice = buildChoice(word, allWords);
    if (choice) return choice;
  }

  if (reps <= 2 && maskedSentence) {
    return buildCloze(word, maskedSentence);
  }

  if (reps >= 3) {
    const roll = Math.random();

    if (roll < 0.25) return buildSentence(word);

    if (roll < 0.45 && hasForms(word)) {
      const family = buildFamily(word);
      if (family) return family;
    }
  }

  return buildRecall(word);
}
