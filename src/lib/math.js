// Utilitários matemáticos usados por geradores e widgets.
export const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
export const lcm = (a, b) => (a && b ? Math.abs(a * b) / gcd(a, b) : 0);
export const mod = (a, m) => ((a % m) + m) % m;
export function isPrime(n) {
  if (n < 2) return false;
  if (n % 2 === 0) return n === 2;
  for (let d = 3; d * d <= n; d += 2) if (n % d === 0) return false;
  return true;
}
export const primesUpTo = (n) => { const r = []; for (let i = 2; i <= n; i++) if (isPrime(i)) r.push(i); return r; };
// Fatoração: [[p, e], ...]
export function factorize(n) {
  n = Math.abs(n); const f = [];
  for (let p = 2; p * p <= n; p++) { let e = 0; while (n % p === 0) { n /= p; e++; } if (e) f.push([p, e]); }
  if (n > 1) f.push([n, 1]);
  return f;
}
export const factorTex = (n) => factorize(n).map(([p, e]) => (e > 1 ? `${p}^{${e}}` : `${p}`)).join(' \\cdot ');
export function divisors(n) {
  n = Math.abs(n); const s = [], b = [];
  for (let d = 1; d * d <= n; d++) if (n % d === 0) { s.push(d); if (d * d !== n) b.unshift(n / d); }
  return s.concat(b);
}
export const numDivisors = (n) => factorize(n).reduce((acc, [, e]) => acc * (e + 1), 1);
export const sumDivisors = (n) => divisors(n).reduce((a, b) => a + b, 0);
export const phi = (n) => factorize(n).reduce((acc, [p, e]) => acc * (p - 1) * p ** (e - 1), 1);
export function modpow(b, e, m) {
  let r = 1n, B = BigInt(mod(b, m)), E = BigInt(e), M = BigInt(m);
  while (E > 0n) { if (E & 1n) r = (r * B) % M; B = (B * B) % M; E >>= 1n; }
  return Number(r);
}
// Euclides estendido: retorna [g, x, y] com ax + by = g
export function egcd(a, b) {
  if (b === 0) return [a, 1, 0];
  const [g, x, y] = egcd(b, a % b);
  return [g, y, x - Math.floor(a / b) * y];
}
export function modinv(a, m) { const [g, x] = egcd(mod(a, m), m); return g === 1 ? mod(x, m) : null; }
export const fact = (n) => { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; };
export function binom(n, k) {
  if (k < 0 || k > n) return 0; k = Math.min(k, n - k); let r = 1;
  for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i;
  return Math.round(r);
}
export const arrangements = (n, k) => { let r = 1; for (let i = 0; i < k; i++) r *= n - i; return r; };
export function fracTex(p, q) {
  if (q < 0) { p = -p; q = -q; }
  const g = gcd(p, q) || 1; p /= g; q /= g;
  if (q === 1) return `${p}`;
  return `${p < 0 ? '-' : ''}\\frac{${Math.abs(p)}}{${q}}`;
}
export const fracStr = (p, q) => { if (q < 0) { p = -p; q = -q; } const g = gcd(p, q) || 1; p /= g; q /= g; return q === 1 ? `${p}` : `${p}/${q}`; };
// Número no formato brasileiro (vírgula decimal)
export const br = (x, casas = 2) => {
  if (Number.isInteger(x)) return String(x);
  return Number(x.toFixed(casas)).toString().replace('.', ',');
};
// Polinômio ax^2+bx+c em TeX limpo
export function polyTex(coefs, v = 'x') {
  const n = coefs.length - 1; let s = '';
  coefs.forEach((c, i) => {
    const e = n - i; if (c === 0) return;
    const sign = c < 0 ? ' - ' : s ? ' + ' : '';
    const a = Math.abs(c);
    const coef = a === 1 && e > 0 ? '' : String(a);
    const pw = e === 0 ? '' : e === 1 ? v : `${v}^{${e}}`;
    s += (s ? sign : c < 0 ? '-' : '') + coef + pw;
  });
  return s || '0';
}
export const toBase = (n, b) => n.toString(b).toUpperCase();
export const digitSum = (n) => String(Math.abs(n)).split('').reduce((a, d) => a + +d, 0);
