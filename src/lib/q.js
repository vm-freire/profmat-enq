// Ajudantes para montar questões de múltipla escolha.
// mcOptions(rng, correta, erradas) -> { opcoes, correta }
// - Remove duplicatas e valores iguais à correta, completa até 5 alternativas se 'fill' for dado.
export function mcOptions(rng, correct, wrongs, { total = 5, fill } = {}) {
  const key = (v) => String(v).trim();
  const seen = new Set([key(correct)]);
  const ws = [];
  for (const w of wrongs) { if (w === undefined || w === null) continue; const k = key(w); if (!seen.has(k)) { seen.add(k); ws.push(w); } }
  let guard = 0;
  while (fill && ws.length < total - 1 && guard++ < 200) { const w = fill(); const k = key(w); if (!seen.has(k)) { seen.add(k); ws.push(w); } }
  const opts = rng.shuffle([correct, ...ws.slice(0, total - 1)]);
  return { opcoes: opts.map(String), correta: opts.findIndex((o) => key(o) === key(correct)) };
}
// Distratores numéricos próximos (inteiros)
export const nearInts = (rng, x, spread = 5) => () => x + rng.intExcept(-spread, spread, [0]);
// Envolve número em TeX inline
export const tx = (v) => `$${v}$`;
