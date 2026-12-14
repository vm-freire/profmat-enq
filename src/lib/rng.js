// Gerador pseudoaleatório com semente (mulberry32) + utilitários.
export function hashString(s) {
  let h = 1779033703 ^ s.length;
  for (let i = 0; i < s.length; i++) {
    h = Math.imul(h ^ s.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  h = Math.imul(h ^ (h >>> 16), 2246822507);
  h = Math.imul(h ^ (h >>> 13), 3266489909);
  return (h ^= h >>> 16) >>> 0;
}

export function makeRng(seed) {
  let a = typeof seed === 'number' ? seed >>> 0 : hashString(String(seed));
  const next = () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const rng = {
    next,
    float: (a = 0, b = 1) => a + (b - a) * next(),
    int: (a, b) => Math.floor(a + (b - a + 1) * next()), // inteiro em [a, b]
    pick: (arr) => arr[Math.floor(next() * arr.length)],
    chance: (p = 0.5) => next() < p,
    sign: () => (next() < 0.5 ? -1 : 1),
    shuffle: (arr) => {
      const r = arr.slice();
      for (let i = r.length - 1; i > 0; i--) {
        const j = Math.floor(next() * (i + 1));
        [r[i], r[j]] = [r[j], r[i]];
      }
      return r;
    },
    sample: (arr, k) => rng.shuffle(arr).slice(0, k),
    intExcept: (a, b, except = []) => {
      for (let i = 0; i < 200; i++) { const v = rng.int(a, b); if (!except.includes(v)) return v; }
      return a;
    },
  };
  return rng;
}

export const randomSeed = () => Math.random().toString(36).slice(2, 8).toUpperCase();
