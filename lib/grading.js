// Lowercase, trim, strip accents (lenient for typing on any keyboard)
function normalize(text) {
  return text
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

// Levenshtein distance
function distance(a, b) {
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) dp[0][j] = j;

  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
    }
  }

  return dp[a.length][b.length];
}

// diligent / diligence share a long common prefix
function sharesStem(a, b) {
  let n = 0;
  while (n < a.length && n < b.length && a[n] === b[n]) n++;
  return n >= 4 && n >= Math.min(a.length, b.length) * 0.6;
}

/**
 * Returns one of:
 *  "correct"    exact match
 *  "typo"       tiny spelling slip, accepted
 *  "other_form" right word family, wrong form (e.g. noun instead of adjective)
 *  "wrong"      anything else
 */
export function gradeAnswer(input, word) {
  const answer = normalize(input);
  const target = normalize(word.word);

  if (answer === target) return "correct";

  const allowedTypos = target.length >= 8 ? 2 : target.length >= 5 ? 1 : 0;
  if (allowedTypos > 0 && distance(answer, target) <= allowedTypos) {
    return "typo";
  }

  const otherForms = Object.values(word.forms || {})
    .map(normalize)
    .filter(Boolean);

  if (otherForms.includes(answer) || sharesStem(answer, target)) {
    return "other_form";
  }

  return "wrong";
}
