import { sharesStem } from "./grading";

const normalize = (text) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

const tokenize = (text) => normalize(text).match(/\p{L}+/gu) || [];

/**
 * "too_short" | "missing" | "other_form" | "exact"
 */
export function checkSentence(sentence, word) {
  const tokens = tokenize(sentence);
  if (tokens.length < 5) return "too_short";

  const target = normalize(word.word.trim());

  // Multi-word entries (phrases): look for the whole phrase
  if (target.includes(" ")) {
    const phrase = tokenize(target).join(" ");
    return tokens.join(" ").includes(phrase) ? "exact" : "missing";
  }

  if (tokens.includes(target)) return "exact";

  const forms = Object.values(word.forms || {})
    .map(normalize)
    .filter(Boolean);

  const usedOtherForm = tokens.some(
    (token) => forms.includes(token) || sharesStem(token, target),
  );

  return usedOtherForm ? "other_form" : "missing";
}
