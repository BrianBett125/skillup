const normalize = (value) => String(value ?? '').trim().toLowerCase().replace(/\s+/g, ' ');

export function levenshteinDistance(a, b) {
  const s = normalize(a);
  const t = normalize(b);

  if (s === t) return 0;
  if (s.length === 0) return t.length;
  if (t.length === 0) return s.length;

  const prev = new Array(t.length + 1);
  const curr = new Array(t.length + 1);

  for (let j = 0; j <= t.length; j += 1) {
    prev[j] = j;
  }

  for (let i = 1; i <= s.length; i += 1) {
    curr[0] = i;
    for (let j = 1; j <= t.length; j += 1) {
      const cost = s[i - 1] === t[j - 1] ? 0 : 1;
      curr[j] = Math.min(
        curr[j - 1] + 1,
        prev[j] + 1,
        prev[j - 1] + cost
      );
    }
    for (let j = 0; j <= t.length; j += 1) {
      prev[j] = curr[j];
    }
  }

  return prev[t.length];
}

export function areSimilar(a, b, threshold = 0.8) {
  const s = normalize(a);
  const t = normalize(b);

  if (!s && !t) return true;
  if (!s || !t) return false;
  if (s === t) return true;

  const maxLen = Math.max(s.length, t.length);
  const similarity = 1 - levenshteinDistance(s, t) / maxLen;
  return similarity >= threshold;
}

export default areSimilar;
