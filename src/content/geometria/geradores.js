// Geradores paramétricos — Geometria (MA13)
import { gcd, binom } from '../../lib/math.js';
import { mcOptions } from '../../lib/q.js';

// ---------- utilitários ----------
const M = (s) => '$' + s + '$';
const G = '^\\circ';
const deg = (x) => M(x + G);
// fatoração n = k^2 * m (m livre de quadrados)
function sqf(n) {
  let k = 1, m = n;
  for (let d = 2; d * d <= m; d++) while (m % (d * d) === 0) { m /= d * d; k *= d; }
  return [k, m];
}
// c·√n simplificado (c inteiro)
function radTex(c, n) {
  const [k, m] = sqf(n);
  const cc = c * k;
  if (m === 1) return String(cc);
  return (cc === 1 ? '' : cc) + '\\sqrt{' + m + '}';
}
// (p/q)·√n simplificado
function fracRad(p, q, n = 1) {
  const [k, m] = sqf(n);
  p *= k;
  const g = gcd(p, q) || 1; p /= g; q /= g;
  const r = m === 1 ? '' : '\\sqrt{' + m + '}';
  if (q === 1) return (p === 1 && r ? '' : String(p)) + r;
  return '\\frac{' + (p === 1 && r ? '' : p) + r + '}{' + q + '}';
}
// (p/q)·π
function piTex(p, q = 1) {
  const g = gcd(p, q) || 1; p /= g; q /= g;
  if (q === 1) return (p === 1 ? '' : p) + '\\pi';
  return '\\frac{' + (p === 1 ? '' : p) + '\\pi}{' + q + '}';
}
// a·x + b
function lin(a, b, v = 'x') {
  const s = (a === 1 ? '' : a) + v;
  return b > 0 ? s + ' + ' + b : b < 0 ? s + ' - ' + -b : s;
}
const posFill = (rng, x, s = 8) => () => Math.max(1, x + rng.intExcept(-s, s, [0]));
const numFill = (rng, x, s = 8) => () => M(Math.max(1, x + rng.intExcept(-s, s, [0])));
const dec = (x) => String(x).replace('.', '{,}');

const TRIPLES = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41], [12, 35, 37]];
function triple(rng, max = 100) {
  const t = rng.pick(TRIPLES.filter((x) => x[2] <= max));
  const kmax = Math.max(1, Math.floor(max / t[2]));
  const k = rng.int(1, Math.min(kmax, 6));
  return [t[0] * k, t[1] * k, t[2] * k];
}
// catetos (a < b) com a^2 + b^2 = c^2
function legsFor(c) {
  const r = [];
  for (let a = 1; a < c; a++) { const b = Math.sqrt(c * c - a * a); if (Number.isInteger(b) && a < b) r.push([a, b]); }
  return r;
}
// triângulos inteiros primitivos com ângulo de 120° e de 60°
const T120 = [], T60 = [];
for (let a = 1; a <= 30; a++) for (let b = a; b <= 30; b++) {
  const c1 = Math.sqrt(a * a + b * b + a * b);
  if (Number.isInteger(c1) && gcd(a, b) === 1) T120.push([a, b, c1]);
  const c2 = Math.sqrt(a * a + b * b - a * b);
  if (Number.isInteger(c2) && gcd(a, b) === 1 && a !== b && c2 !== a && c2 !== b) T60.push([a, b, c2]);
}
// seno de ângulos notáveis = √m / d  -> [d, m]
const SIN = { 30: [2, 1], 45: [2, 2], 60: [2, 3], 90: [1, 1], 120: [2, 3], 135: [2, 2], 150: [2, 1] };
const sinTex = (A) => { const [d, m] = SIN[A]; return fracRad(1, d, m); };

const FIG_ZIGZAG = '<svg viewBox="0 0 320 170"><line x1="20" y1="30" x2="300" y2="30" stroke="currentColor" stroke-width="2"/><line x1="20" y1="140" x2="300" y2="140" stroke="currentColor" stroke-width="2"/><polyline points="90,30 210,85 110,140" fill="none" stroke="var(--accent)" stroke-width="2.5"/><text x="302" y="26" fill="currentColor" font-size="14">r</text><text x="302" y="136" fill="currentColor" font-size="14">s</text><text x="80" y="22" fill="currentColor" font-size="13">A</text><text x="216" y="90" fill="currentColor" font-size="13">P</text><text x="100" y="158" fill="currentColor" font-size="13">B</text></svg>';
const FIG_CORDAS = '<svg viewBox="0 0 220 200"><circle cx="110" cy="100" r="80" fill="none" stroke="currentColor" stroke-width="2"/><line x1="40" y1="62" x2="186" y2="124" stroke="var(--accent)" stroke-width="2.5"/><line x1="80" y1="174" x2="150" y2="31" stroke="var(--accent-2)" stroke-width="2.5"/><text x="26" y="60" fill="currentColor" font-size="13">A</text><text x="190" y="132" fill="currentColor" font-size="13">B</text><text x="150" y="26" fill="currentColor" font-size="13">C</text><text x="70" y="190" fill="currentColor" font-size="13">D</text><text x="120" y="108" fill="currentColor" font-size="13">P</text></svg>';
const FIG_SECANTE = '<svg viewBox="0 0 300 200"><circle cx="190" cy="100" r="70" fill="none" stroke="currentColor" stroke-width="2"/><line x1="20" y1="100" x2="260" y2="100" stroke="var(--accent)" stroke-width="2.5"/><line x1="20" y1="100" x2="173" y2="32" stroke="var(--accent-2)" stroke-width="2.5"/><circle cx="20" cy="100" r="3" fill="currentColor"/><text x="8" y="120" fill="currentColor" font-size="13">P</text><text x="112" y="118" fill="currentColor" font-size="13">A</text><text x="262" y="118" fill="currentColor" font-size="13">B</text><text x="170" y="24" fill="currentColor" font-size="13">T</text></svg>';

// famílias de poliedros convexos descritas pelas faces {lados: quantidade}
const NOMEN = { 3: 'triangular', 4: 'quadrangular', 5: 'pentagonal', 6: 'hexagonal', 7: 'heptagonal', 8: 'octogonal', 9: 'eneagonal', 10: 'decagonal' };
function poliedroAleatorio(rng) {
  const tipo = rng.int(0, 4);
  const n = rng.int(3, 10);
  const add = (o, k, q) => { o[k] = (o[k] || 0) + q; return o; };
  if (tipo === 0) return { nome: 'prisma ' + NOMEN[n], faces: add(add({}, n, 2), 4, n) };
  if (tipo === 1) return { nome: 'pirâmide ' + NOMEN[n], faces: add(add({}, n, 1), 3, n) };
  if (tipo === 2) return { nome: 'antiprisma ' + NOMEN[n], faces: add(add({}, n, 2), 3, 2 * n) };
  if (tipo === 3) return { nome: 'bipirâmide ' + NOMEN[n], faces: { 3: 2 * n } };
  return rng.pick([
    { nome: 'tetraedro truncado', faces: { 3: 4, 6: 4 } },
    { nome: 'cuboctaedro', faces: { 3: 8, 4: 6 } },
    { nome: 'octaedro truncado', faces: { 4: 6, 6: 8 } },
    { nome: 'icosaedro truncado (a "bola de futebol")', faces: { 5: 12, 6: 20 } },
    { nome: 'icosidodecaedro', faces: { 3: 20, 5: 12 } },
    { nome: 'rombicuboctaedro', faces: { 3: 8, 4: 18 } },
    { nome: 'cubo achatado', faces: { 3: 32, 4: 6 } },
    { nome: 'cubo truncado', faces: { 3: 8, 8: 6 } },
  ]);
}
const NOMEFACE = { 3: 'triangulares', 4: 'quadrangulares', 5: 'pentagonais', 6: 'hexagonais', 7: 'heptagonais', 8: 'octogonais', 9: 'eneagonais', 10: 'decagonais' };
function contaPoliedro(p) {
  let F = 0, S = 0;
  const es = Object.entries(p.faces);
  for (const [k, q] of es) { F += q; S += Number(k) * q; }
  const A = S / 2, V = A - F + 2;
  const desc = es.map(([k, q]) => q + ' faces ' + NOMEFACE[k]).join(' e ');
  const somaTex = es.map(([k, q]) => q + '\\cdot ' + k).join(' + ');
  return { F, A, V, S, desc, somaTex };
}

const PLATAO = [
  { nome: 'tetraedro', V: 4, A: 6, F: 4, p: 3, q: 3, face: 'triângulos equiláteros' },
  { nome: 'hexaedro (cubo)', V: 8, A: 12, F: 6, p: 4, q: 3, face: 'quadrados' },
  { nome: 'octaedro', V: 6, A: 12, F: 8, p: 3, q: 4, face: 'triângulos equiláteros' },
  { nome: 'dodecaedro', V: 20, A: 30, F: 12, p: 5, q: 3, face: 'pentágonos regulares' },
  { nome: 'icosaedro', V: 12, A: 30, F: 20, p: 3, q: 5, face: 'triângulos equiláteros' },
];

const GENS = {
  // =================== MÓDULO 1 — ÂNGULOS ===================
  'ge-gen-paralelas-expr': {
    modulo: 'angulos', titulo: 'Ângulos entre paralelas com expressões', categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const tipo = rng.pick(['alternos internos', 'correspondentes', 'colaterais internos']);
      const x = rng.int(6, 30), a = rng.int(2, 7), c = rng.intExcept(1, 7, [a]);
      const t1 = rng.int(40, 140);
      const t2 = tipo === 'colaterais internos' ? 180 - t1 : t1;
      const b = t1 - a * x, d = t2 - c * x;
      const en = `Duas retas paralelas $r$ e $s$ são cortadas por uma transversal $t$. Dois ângulos ${tipo} medem $(${lin(a, b)})${G}$ e $(${lin(c, d)})${G}$. Qual é o valor de $x$?`;
      const sol = tipo === 'colaterais internos'
        ? `Ângulos colaterais internos entre paralelas são **suplementares**: $$(${lin(a, b)}) + (${lin(c, d)}) = 180 \\Rightarrow ${lin(a + c, b + d)} = 180 \\Rightarrow x = ${x}.$$ Conferindo: os ângulos medem $${t1}${G}$ e $${t2}${G}$, que somam $180${G}$.`
        : `Ângulos ${tipo} entre paralelas são **congruentes**: $$${lin(a, b)} = ${lin(c, d)} \\Rightarrow ${a - c}x = ${d - b} \\Rightarrow x = ${x}.$$ Conferindo: ambos medem $${t1}${G}$.`;
      return { tipo: 'num', enunciado: en, resposta: x, solucao: sol };
    },
  },
  'ge-gen-angulo-externo': {
    modulo: 'angulos', titulo: 'Teorema do ângulo externo', categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const a = rng.int(25, 85), b = rng.int(25, 85);
      if (a + b >= 170) return null;
      let en, ans, sol;
      if (rng.chance(0.5)) {
        ans = a + b;
        en = `Em um triângulo $ABC$, $\\hat A = ${a}${G}$ e $\\hat B = ${b}${G}$. Qual a medida do ângulo externo em $C$?`;
        sol = `O ângulo externo em $C$ é igual à soma dos internos não adjacentes: $${a}${G} + ${b}${G} = ${ans}${G}$. (Ou: $\\hat C = 180${G} - ${a + b}${G} = ${180 - a - b}${G}$, e o externo é $180${G} - ${180 - a - b}${G} = ${ans}${G}$.)`;
      } else {
        ans = b;
        en = `Em um triângulo $ABC$, o ângulo externo em $C$ mede $${a + b}${G}$ e $\\hat A = ${a}${G}$. Quanto mede $\\hat B$?`;
        sol = `Pelo teorema do ângulo externo, $e_C = \\hat A + \\hat B$, logo $\\hat B = ${a + b}${G} - ${a}${G} = ${b}${G}$.`;
      }
      const { opcoes, correta } = mcOptions(rng, deg(ans), [deg(180 - ans), deg(180 - a - b), deg(Math.abs(a - b) || 5), deg(ans + 10)], { fill: () => deg(ans + rng.intExcept(-20, 20, [0])) });
      return { tipo: 'mc', enunciado: en, opcoes, correta, solucao: sol };
    },
  },
  'ge-gen-zigzag': {
    modulo: 'angulos', titulo: 'Ângulo "bico" entre paralelas', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const a = rng.int(18, 75), b = rng.int(18, 75);
      const base = `Na figura, $r \\parallel s$, $A \\in r$, $B \\in s$ e $P$ está entre as paralelas. O ângulo entre $\\overline{PA}$ e $r$ mede `;
      if (rng.chance(0.5)) {
        return { tipo: 'num', figura: FIG_ZIGZAG, enunciado: base + `$${a}${G}$ e o ângulo entre $\\overline{PB}$ e $s$ mede $${b}${G}$. Quanto mede $A\\hat PB$ (em graus)?`, resposta: a + b,
          solucao: `Trace por $P$ a reta $u$ paralela a $r$ (e a $s$). Ela divide $A\\hat PB$ em duas partes: uma é alterna interna do ângulo de $${a}${G}$ (paralelas $r$ e $u$) e a outra é alterna interna do ângulo de $${b}${G}$ (paralelas $u$ e $s$). Logo $A\\hat PB = ${a}${G} + ${b}${G} = ${a + b}${G}$.` };
      }
      return { tipo: 'num', figura: FIG_ZIGZAG, enunciado: base + `$${a}${G}$ e $A\\hat PB = ${a + b}${G}$. Quanto mede o ângulo entre $\\overline{PB}$ e $s$ (em graus)?`, resposta: b,
        solucao: `Pela paralela auxiliar por $P$, $A\\hat PB$ é a soma dos dois ângulos com as paralelas: $${a + b} = ${a} + y$, logo $y = ${b}${G}$.` };
    },
  },
  'ge-gen-supl-compl': {
    modulo: 'angulos', titulo: 'Complemento e suplemento', categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const v = rng.int(0, 2);
      if (v === 0) {
        const k = rng.pick([3, 4, 6, 7, 10]);
        const x = (90 * (k - 2)) / (k - 1);
        return { tipo: 'num', enunciado: `O suplemento de um ângulo é igual a ${k} vezes o seu complemento. Quanto mede esse ângulo, em graus?`, resposta: x,
          solucao: `Seja $x$ o ângulo. Então $180 - x = ${k}(90 - x) \\Rightarrow 180 - x = ${90 * k} - ${k}x \\Rightarrow ${k - 1}x = ${90 * k - 180} \\Rightarrow x = ${x}${G}$.` };
      }
      if (v === 1) {
        const x = rng.int(10, 80), T = 270 - 2 * x;
        return { tipo: 'num', enunciado: `A soma do complemento com o suplemento de um ângulo agudo é $${T}${G}$. Quanto mede o ângulo, em graus?`, resposta: x,
          solucao: `$(90 - x) + (180 - x) = ${T} \\Rightarrow 270 - 2x = ${T} \\Rightarrow x = ${x}${G}$.` };
      }
      const k = rng.pick([3, 4, 6, 7, 10]);
      const x = (90 * (k - 2)) / (k - 1);
      const parte = { 3: 'terça parte', 4: 'quarta parte', 6: 'sexta parte', 7: 'sétima parte', 10: 'décima parte' }[k];
      return { tipo: 'num', enunciado: `O complemento de um ângulo é a ${parte} do seu suplemento. Quanto mede o ângulo, em graus?`, resposta: x,
        solucao: `$90 - x = \\frac{180 - x}{${k}} \\Rightarrow ${90 * k} - ${k}x = 180 - x \\Rightarrow ${k - 1}x = ${90 * k - 180} \\Rightarrow x = ${x}${G}$.` };
    },
  },
  'ge-gen-razao-angulos': {
    modulo: 'angulos', titulo: 'Ângulos do triângulo em razão dada', categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      let p, q, r;
      do { p = rng.int(1, 9); q = rng.int(1, 9); r = rng.int(1, 9); } while (180 % (p + q + r) !== 0 || (p === q && q === r));
      const u = 180 / (p + q + r);
      const angs = [p * u, q * u, r * u];
      const maior = rng.chance(0.5);
      const ans = maior ? Math.max(...angs) : Math.min(...angs);
      const { opcoes, correta } = mcOptions(rng, deg(ans), angs.filter((a) => a !== ans).map(deg).concat([deg(u), deg(180 - ans)]), { fill: () => deg(ans + rng.intExcept(-15, 15, [0])) });
      return { tipo: 'mc', enunciado: `Os ângulos internos de um triângulo são proporcionais a $${p}$, $${q}$ e $${r}$. O ${maior ? 'maior' : 'menor'} deles mede:`, opcoes, correta,
        solucao: `Escreva os ângulos como $${p}k$, $${q}k$, $${r}k$. Soma: $${p + q + r}k = 180${G} \\Rightarrow k = ${u}${G}$. Ângulos: $${angs.join(G + ',\\ ')}${G}$. O ${maior ? 'maior' : 'menor'} é $${ans}${G}$.` };
    },
  },

  // =================== MÓDULO 2 — CONGRUÊNCIA ===================
  'ge-gen-terceiro-lado': {
    modulo: 'congruencia', titulo: 'Desigualdade triangular: terceiro lado', categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const a = rng.int(3, 20), b = rng.intExcept(3, 20, [a]);
      const lo = Math.abs(a - b), hi = a + b;
      const v = rng.int(0, 2);
      const intro = `Dois lados de um triângulo medem $${a}$ e $${b}$, e o terceiro lado mede $x$, com $x$ inteiro.`;
      const sol0 = `Pela desigualdade triangular, $|${a} - ${b}| < x < ${a} + ${b}$, isto é, $${lo} < x < ${hi}$.`;
      if (v === 0) return { tipo: 'num', enunciado: intro + ' Quantos valores $x$ pode assumir?', resposta: hi - lo - 1, solucao: sol0 + ` Os inteiros são $${lo + 1}, \\dots, ${hi - 1}$: são $${hi - 1} - ${lo + 1} + 1 = ${hi - lo - 1}$ valores.` };
      if (v === 1) return { tipo: 'num', enunciado: intro + ' Qual o maior perímetro possível?', resposta: a + b + hi - 1, solucao: sol0 + ` O maior inteiro é $x = ${hi - 1}$, e o perímetro é $${a} + ${b} + ${hi - 1} = ${a + b + hi - 1}$.` };
      return { tipo: 'num', enunciado: intro + ' Qual o menor valor possível de $x$?', resposta: lo + 1, solucao: sol0 + ` O menor inteiro maior que $${lo}$ é $${lo + 1}$.` };
    },
  },
  'ge-gen-isosceles-perimetro': {
    modulo: 'congruencia', titulo: 'Triângulo isósceles e desigualdade triangular', categoria: 'conceito', dificuldade: 2,
    gen: (rng) => {
      const a = rng.int(3, 12), b = rng.int(2 * a, 2 * a + 12);
      const ans = 2 * b + a;
      const { opcoes, correta } = mcOptions(rng, M(ans), [M(2 * a + b), M(a + b), M(2 * a + 2 * b), M(3 * b)], { fill: numFill(rng, ans, 10) });
      return { tipo: 'mc', enunciado: `Um triângulo isósceles tem dois de seus lados medindo $${a}$ cm e $${b}$ cm. Seu perímetro, em cm, é:`, opcoes, correta,
        solucao: `Há duas possibilidades: lados $${a}, ${a}, ${b}$ ou $${b}, ${b}, ${a}$. No primeiro caso, $${a} + ${a} = ${2 * a} \\le ${b}$, violando a desigualdade triangular — não existe. No segundo, $${b} < ${b} + ${a}$ e $${a} < 2\\cdot ${b}$: existe. Perímetro $= 2\\cdot ${b} + ${a} = ${ans}$ cm.` };
    },
  },
  'ge-gen-existe-triangulo': {
    modulo: 'congruencia', titulo: 'Qual terno forma um triângulo?', categoria: 'conceito', dificuldade: 1,
    gen: (rng) => {
      const fmt = (t) => M(rng.shuffle(t).join(',\\ '));
      const a = rng.int(2, 15), b = rng.int(a, 18), c = rng.int(b, a + b - 1);
      const bons = fmt([a, b, c]);
      const ruins = [];
      for (let i = 0; i < 10; i++) { const x = rng.int(1, 12), y = rng.int(x, 15), z = x + y + rng.int(0, 6); ruins.push(fmt([x, y, z])); }
      const { opcoes, correta } = mcOptions(rng, bons, ruins);
      const un = rng.pick(['cm', 'm', 'dm', 'mm', 'km', 'unidades de comprimento']);
      return { tipo: 'mc', enunciado: `Qual dos ternos abaixo pode representar as medidas, em ${un}, dos lados de um triângulo?`, opcoes, correta,
        solucao: `Basta testar se o **maior** lado é menor que a soma dos outros dois. Para $${a}, ${b}, ${c}$: $${c} < ${a} + ${b} = ${a + b}$ ✓. Nos demais ternos o maior lado é maior ou igual à soma dos outros dois (no caso de igualdade, os três pontos seriam colineares).` };
    },
  },
  'ge-gen-caso-congruencia': {
    modulo: 'congruencia', titulo: 'Identificar o caso de congruência', categoria: 'conceito', dificuldade: 2,
    gen: (rng) => {
      const s1 = rng.int(4, 15), s2 = rng.intExcept(3, 14, [s1]);
      const t1 = rng.int(30, 80), t2 = rng.int(30, 80);
      const casos = {
        LAL: [`$AB = DE = ${s1}$, $\\hat B = \\hat E = ${t1}${G}$ e $BC = EF = ${s2}$`, 'Dois lados e o ângulo **entre** eles: caso LAL.'],
        ALA: [`$\\hat A = \\hat D = ${t1}${G}$, $AB = DE = ${s1}$ e $\\hat B = \\hat E = ${t2}${G}$`, 'Dois ângulos e o lado **entre** eles: caso ALA.'],
        LLL: [`$AB = DE = ${Math.max(s1, s2)}$, $BC = EF = ${Math.max(s1, s2) + 1}$ e $CA = FD = ${Math.min(s1, s2) + 2}$`, 'Três lados respectivamente congruentes: caso LLL.'],
        LAAo: [`$AB = DE = ${s1}$, $\\hat B = \\hat E = ${t1}${G}$ e $\\hat C = \\hat F = ${t2}${G}$`, 'Um lado, um ângulo adjacente a ele e o ângulo **oposto** a ele: caso LAAo.'],
        LLA: [`$AB = DE = ${Math.max(s1, s2)}$, $AC = DF = ${Math.min(s1, s2)}$ e $\\hat B = \\hat E = ${Math.min(t1, 40)}${G}$`, 'Dois lados e um ângulo **não compreendido** entre eles (LLA) não garantem a congruência: quando o menor lado é oposto ao ângulo dado, podem existir dois triângulos diferentes.'],
        AAA: [`$\\hat A = \\hat D = ${t1}${G}$, $\\hat B = \\hat E = ${t2}${G}$ e $\\hat C = \\hat F = ${180 - t1 - t2}${G}$`, 'Três ângulos iguais garantem apenas **semelhança**, não congruência (um triângulo pode ser uma ampliação do outro).'],
      };
      const k = rng.pick(Object.keys(casos));
      const NENHUM = 'Nenhum: os dados não garantem a congruência';
      const certo = k === 'LLA' || k === 'AAA' ? NENHUM : k;
      const { opcoes, correta } = mcOptions(rng, certo, ['LAL', 'ALA', 'LLL', 'LAAo', NENHUM]);
      return { tipo: 'mc', enunciado: `Nos triângulos $ABC$ e $DEF$ sabe-se que ${casos[k][0]}. Qual caso garante que $ABC \\equiv DEF$?`, opcoes, correta, solucao: casos[k][1] };
    },
  },
  'ge-gen-isosceles-base': {
    modulo: 'congruencia', titulo: 'Ângulos do triângulo isósceles', categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      if (rng.chance(0.5)) {
        const v = 2 * rng.int(10, 75);
        return { tipo: 'num', enunciado: `Em um triângulo isósceles, o ângulo do vértice (oposto à base) mede $${v}${G}$. Quanto mede cada ângulo da base, em graus?`, resposta: (180 - v) / 2,
          solucao: `Os ângulos da base de um isósceles são congruentes (consequência de LAL aplicado ao triângulo e a seu "espelho"). Assim $2\\beta + ${v} = 180 \\Rightarrow \\beta = ${(180 - v) / 2}${G}$.` };
      }
      const b = rng.int(20, 85);
      return { tipo: 'num', enunciado: `Em um triângulo isósceles, cada ângulo da base mede $${b}${G}$. Quanto mede o ângulo do vértice, em graus?`, resposta: 180 - 2 * b,
        solucao: `$\\hat A = 180${G} - 2\\cdot ${b}${G} = ${180 - 2 * b}${G}$.` };
    },
  },

  // =================== MÓDULO 3 — POLÍGONOS ===================
  'ge-gen-soma-internos': {
    modulo: 'poligonos', titulo: 'Soma dos ângulos internos', categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const n = rng.int(5, 24), S = (n - 2) * 180;
      if (rng.chance(0.5)) return { tipo: 'num', enunciado: `Qual a soma dos ângulos internos de um polígono convexo de $${n}$ lados (em graus)?`, resposta: S,
        solucao: `As diagonais traçadas de um vértice dividem o polígono em $${n} - 2 = ${n - 2}$ triângulos, logo $S_i = (n-2)\\cdot 180${G} = ${n - 2}\\cdot 180${G} = ${S}${G}$.` };
      return { tipo: 'num', enunciado: `A soma dos ângulos internos de um polígono convexo é $${S}${G}$. Quantos lados ele tem?`, resposta: n,
        solucao: `$(n - 2)\\cdot 180 = ${S} \\Rightarrow n - 2 = ${n - 2} \\Rightarrow n = ${n}$.` };
    },
  },
  'ge-gen-diagonais': {
    modulo: 'poligonos', titulo: 'Número de diagonais', categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const n = rng.int(5, 22), d = (n * (n - 3)) / 2;
      if (rng.chance(0.5)) {
        const { opcoes, correta } = mcOptions(rng, M(d), [M(n * (n - 3)), M((n * (n - 1)) / 2), M(n - 3), M((n * (n - 2)) / 2)], { fill: numFill(rng, d, 12) });
        return { tipo: 'mc', enunciado: `Quantas diagonais tem um polígono convexo de $${n}$ lados?`, opcoes, correta,
          solucao: `De cada vértice saem $n - 3 = ${n - 3}$ diagonais (ele não se liga a si mesmo nem aos 2 vizinhos). Contando por vértice, cada diagonal aparece 2 vezes: $d = \\frac{n(n-3)}{2} = \\frac{${n}\\cdot ${n - 3}}{2} = ${d}$.` };
      }
      const { opcoes, correta } = mcOptions(rng, M(n), [M(n + 1), M(n - 1), M(n + 2), M(n - 2)]);
      return { tipo: 'mc', enunciado: `Um polígono convexo tem $${d}$ diagonais. Quantos lados ele tem?`, opcoes, correta,
        solucao: `$\\frac{n(n-3)}{2} = ${d} \\Rightarrow n^2 - 3n - ${2 * d} = 0 \\Rightarrow n = \\frac{3 + \\sqrt{9 + ${8 * d}}}{2} = \\frac{3 + ${2 * n - 3}}{2} = ${n}$.` };
    },
  },
  'ge-gen-regular-angulo-interno': {
    modulo: 'poligonos', titulo: 'Polígono regular a partir do ângulo interno', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const n = rng.pick([5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36]);
      const th = 180 - 360 / n, d = (n * (n - 3)) / 2;
      return { tipo: 'num', enunciado: `Cada ângulo interno de um polígono regular mede $${th}${G}$. Quantas diagonais esse polígono possui?`, resposta: d,
        solucao: `O ângulo externo mede $180${G} - ${th}${G} = ${360 / n}${G}$. Como a soma dos externos é $360${G}$, $n = \\frac{360}{${360 / n}} = ${n}$. Diagonais: $\\frac{${n}\\cdot ${n - 3}}{2} = ${d}$.` };
    },
  },
  'ge-gen-externo-regular': {
    modulo: 'poligonos', titulo: 'Ângulo externo do polígono regular', categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const n = rng.pick([3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36, 40, 45]);
      const e = 360 / n;
      if (rng.chance(0.5)) return { tipo: 'num', enunciado: `O ângulo externo de um polígono regular mede $${e}${G}$. Quantos lados tem o polígono?`, resposta: n,
        solucao: `A soma dos ângulos externos de qualquer polígono convexo é $360${G}$. Sendo todos iguais: $n = 360/${e} = ${n}$.` };
      return { tipo: 'num', enunciado: `O ângulo externo de um polígono regular mede $${e}${G}$. Qual a soma de seus ângulos internos, em graus?`, resposta: (n - 2) * 180,
        solucao: `$n = 360/${e} = ${n}$ e $S_i = (${n} - 2)\\cdot 180${G} = ${(n - 2) * 180}${G}$.` };
    },
  },
  'ge-gen-paralelogramo': {
    modulo: 'poligonos', titulo: 'Ângulos do paralelogramo', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const x = rng.int(5, 25), a = rng.int(2, 6), c = rng.intExcept(1, 6, [a]);
      if (rng.chance(0.5)) {
        let t1 = rng.int(40, 140); if (t1 === 90) t1 = 100;
        const b = t1 - a * x, d = 180 - t1 - c * x;
        return { tipo: 'num', enunciado: `Em um paralelogramo $ABCD$, $\\hat A = (${lin(a, b)})${G}$ e $\\hat B = (${lin(c, d)})${G}$. Quanto mede o maior ângulo do paralelogramo, em graus?`, resposta: Math.max(t1, 180 - t1),
          solucao: `Ângulos consecutivos de um paralelogramo são suplementares ($AD \\parallel BC$, colaterais internos): $${lin(a + c, b + d)} = 180 \\Rightarrow x = ${x}$. Logo $\\hat A = ${t1}${G}$, $\\hat B = ${180 - t1}${G}$; o maior é $${Math.max(t1, 180 - t1)}${G}$.` };
      }
      const t = rng.int(40, 140), b = t - a * x, d = t - c * x;
      return { tipo: 'num', enunciado: `Em um paralelogramo $ABCD$, $\\hat A = (${lin(a, b)})${G}$ e $\\hat C = (${lin(c, d)})${G}$. Quanto mede $\\hat B$, em graus?`, resposta: 180 - t,
        solucao: `Ângulos opostos de um paralelogramo são congruentes: $${lin(a, b)} = ${lin(c, d)} \\Rightarrow x = ${x}$, e $\\hat A = ${t}${G}$. Como $\\hat A$ e $\\hat B$ são consecutivos, $\\hat B = 180${G} - ${t}${G} = ${180 - t}${G}$.` };
    },
  },
  'ge-gen-trapezio-base-media': {
    modulo: 'poligonos', titulo: 'Base média do trapézio', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const b = rng.int(3, 20), B = b + 2 * rng.int(1, 10);
      const v = rng.int(0, 2);
      if (v === 0) return { tipo: 'num', enunciado: `As bases de um trapézio medem $${B}$ e $${b}$. Quanto mede sua base média (segmento que une os pontos médios dos lados não paralelos)?`, resposta: (B + b) / 2,
        solucao: `A base média é paralela às bases e mede a média aritmética delas: $\\frac{${B} + ${b}}{2} = ${(B + b) / 2}$.` };
      if (v === 1) return { tipo: 'num', enunciado: `As bases de um trapézio medem $${B}$ e $${b}$. Quanto mede o segmento que une os pontos médios das **diagonais**?`, resposta: (B - b) / 2,
        solucao: `Esse segmento está sobre a base média, que mede $\\frac{${B} + ${b}}{2} = ${(B + b) / 2}$. As diagonais cortam a base média em três partes: as duas das pontas são bases médias de triângulos cuja base é a base menor, e medem $\\frac{${b}}{2}$ cada. Sobra $\\frac{${B} + ${b}}{2} - ${b} = \\frac{${B} - ${b}}{2} = ${(B - b) / 2}$.` };
      const m = (B + b) / 2;
      return { tipo: 'num', enunciado: `A base média de um trapézio mede $${m}$ e a base maior mede $${B}$. Quanto mede a base menor?`, resposta: b,
        solucao: `$\\frac{${B} + b}{2} = ${m} \\Rightarrow b = ${2 * m} - ${B} = ${b}$.` };
    },
  },

  // =================== MÓDULO 4 — SEMELHANÇA ===================
  'ge-gen-tales': {
    modulo: 'semelhanca', titulo: 'Teorema de Tales', categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const q = rng.pick([1, 2, 3]);
      let p; do { p = rng.int(2, 7); } while (gcd(p, q) !== 1 || p === q);
      const a = q * rng.int(1, 4), b = q * rng.int(1, 5);
      const c = (a * p) / q, x = (b * p) / q;
      return { tipo: 'num', enunciado: `Três retas paralelas cortam duas transversais. Na primeira transversal determinam segmentos de medidas $${a}$ e $${b}$; na segunda, os segmentos correspondentes medem $${c}$ e $x$. Quanto vale $x$?`, resposta: x,
        solucao: `Pelo Teorema de Tales, segmentos correspondentes são proporcionais: $\\frac{${a}}{${b}} = \\frac{${c}}{x} \\Rightarrow ${a}x = ${b}\\cdot ${c} \\Rightarrow x = \\frac{${b * c}}{${a}} = ${x}$.` };
    },
  },
  'ge-gen-sombra': {
    modulo: 'semelhanca', titulo: 'Sombras e semelhança', categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const h = rng.int(1, 4), s = rng.intExcept(2, 6, [h]), m = rng.int(3, 15);
      return { tipo: 'num', enunciado: `Em um mesmo instante, uma haste vertical de $${h}$ m projeta uma sombra de $${s}$ m, e um prédio projeta uma sombra de $${s * m}$ m. Qual a altura do prédio, em metros?`, resposta: h * m,
        solucao: `Os raios solares são paralelos, então os triângulos (objeto, sombra, raio) são semelhantes (AA): $\\frac{H}{${s * m}} = \\frac{${h}}{${s}} \\Rightarrow H = \\frac{${h}\\cdot ${s * m}}{${s}} = ${h * m}$ m.` };
    },
  },
  'ge-gen-razao-areas': {
    modulo: 'semelhanca', titulo: 'Razão de semelhança, perímetros e áreas', categoria: 'conceito', dificuldade: 2,
    gen: (rng) => {
      let p, q; do { p = rng.int(1, 5); q = rng.int(p + 1, 8); } while (gcd(p, q) !== 1);
      const t = rng.int(1, 6);
      if (rng.chance(0.5)) {
        const A = p * p * t, ans = q * q * t;
        const { opcoes, correta } = mcOptions(rng, M(ans), [M(q * p * t), M(q ** 3 * t), M(A * q), M(A + q * q - p * p)], { fill: numFill(rng, ans, 20) });
        return { tipo: 'mc', enunciado: `Dois triângulos são semelhantes na razão $${p}:${q}$ (lados do menor para o maior). Se a área do menor é $${A}$, a área do maior é:`, opcoes, correta,
          solucao: `Áreas de figuras semelhantes estão na razão do **quadrado** da razão de semelhança: $\\frac{A'}{${A}} = \\left(\\frac{${q}}{${p}}\\right)^2 = \\frac{${q * q}}{${p * p}} \\Rightarrow A' = ${ans}$.` };
      }
      const P = p * t * 3, ans = q * t * 3;
      const { opcoes, correta } = mcOptions(rng, M(ans), [M(q * q * t * 3), M(P + q - p), M(P * q), M(q * q * P)], { fill: numFill(rng, ans, 15) });
      return { tipo: 'mc', enunciado: `Dois polígonos são semelhantes na razão $${p}:${q}$ (do menor para o maior). Se o perímetro do menor é $${P}$, o perímetro do maior é:`, opcoes, correta,
        solucao: `Perímetros estão na **mesma** razão dos lados: $P' = ${P}\\cdot \\frac{${q}}{${p}} = ${ans}$. (As áreas é que vão com o quadrado da razão.)` };
    },
  },
  'ge-gen-paralela-base': {
    modulo: 'semelhanca', titulo: 'Paralela a um lado do triângulo', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const m = rng.int(1, 8), n = rng.int(1, 8), t = rng.int(1, 5);
      const BC = (m + n) * t;
      if (rng.chance(0.6)) return { tipo: 'num', enunciado: `No triângulo $ABC$, $D \\in AB$ e $E \\in AC$ com $DE \\parallel BC$. Se $AD = ${m}$, $DB = ${n}$ e $BC = ${BC}$, quanto mede $DE$?`, resposta: m * t,
        solucao: `Como $DE \\parallel BC$, $\\triangle ADE \\sim \\triangle ABC$ (AA). Razão: $\\frac{AD}{AB} = \\frac{${m}}{${m + n}}$. Logo $DE = ${BC}\\cdot \\frac{${m}}{${m + n}} = ${m * t}$.` };
      return { tipo: 'num', enunciado: `No triângulo $ABC$, $D \\in AB$ e $E \\in AC$ com $DE \\parallel BC$, $AD = ${m}$ e $DB = ${n}$. A área de $ADE$ é $${m * m * t}$. Qual a área do trapézio $DECB$?`, resposta: ((m + n) ** 2 - m * m) * t,
        solucao: `Razão de semelhança $\\frac{AD}{AB} = \\frac{${m}}{${m + n}}$, então $\\frac{[ADE]}{[ABC]} = \\frac{${m * m}}{${(m + n) ** 2}}$ e $[ABC] = ${(m + n) ** 2 * t}$. Trapézio: $${(m + n) ** 2 * t} - ${m * m * t} = ${((m + n) ** 2 - m * m) * t}$.` };
    },
  },

  // =================== MÓDULO 5 — TRIÂNGULO RETÂNGULO ===================
  'ge-gen-pitagoras': {
    modulo: 'triangulo-retangulo', titulo: 'Teorema de Pitágoras', categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const [a, b, c] = triple(rng, 100);
      const [x, y] = rng.chance(0.5) ? [a, b] : [b, a];
      if (rng.chance(0.5)) return { tipo: 'num', enunciado: `Os catetos de um triângulo retângulo medem $${x}$ e $${y}$. Quanto mede a hipotenusa?`, resposta: c,
        solucao: `$a^2 = ${x}^2 + ${y}^2 = ${x * x} + ${y * y} = ${c * c} \\Rightarrow a = ${c}$.` };
      return { tipo: 'num', enunciado: `A hipotenusa de um triângulo retângulo mede $${c}$ e um cateto mede $${x}$. Quanto mede o outro cateto?`, resposta: y,
        solucao: `$b^2 = ${c}^2 - ${x}^2 = ${c * c} - ${x * x} = ${y * y} \\Rightarrow b = ${y}$.` };
    },
  },
  'ge-gen-projecoes': {
    modulo: 'triangulo-retangulo', titulo: 'Relações métricas: altura e projeções', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const h = rng.int(2, 12);
      const ds = []; for (let d = 1; d < h; d++) if ((h * h) % d === 0) ds.push(d);
      const m = rng.pick(ds), n = (h * h) / m, a = m + n;
      const v = rng.int(0, 2);
      if (v === 0) {
        const { opcoes, correta } = mcOptions(rng, M(h), [M((m + n) / 2), M(m * n), M(radTex(1, m * m + n * n)), M(h + 1)], { fill: numFill(rng, h, 5) });
        return { tipo: 'mc', enunciado: `A altura relativa à hipotenusa de um triângulo retângulo a divide em segmentos de medidas $${m}$ e $${n}$. A altura mede:`, opcoes, correta,
          solucao: `Os dois triângulos formados pela altura são semelhantes, o que dá $h^2 = m\\cdot n = ${m}\\cdot ${n} = ${h * h}$, logo $h = ${h}$.` };
      }
      if (v === 1) {
        const ans = M(radTex(1, m * a));
        const { opcoes, correta } = mcOptions(rng, ans, [M(radTex(1, n * a)), M(radTex(1, m * n)), M(radTex(1, m * m + h)), M(radTex(1, a * a - m))], { fill: () => M(radTex(rng.int(1, 6), rng.pick([2, 3, 5, 6, 7]))) });
        return { tipo: 'mc', enunciado: `A altura relativa à hipotenusa de um triângulo retângulo determina sobre ela as projeções $m = ${m}$ e $n = ${n}$ dos catetos. O cateto cuja projeção é $m$ mede:`, opcoes, correta,
          solucao: `Cada cateto é média geométrica entre a hipotenusa e sua projeção: $b^2 = a\\cdot m$, com $a = m + n = ${a}$. Logo $b^2 = ${a}\\cdot ${m} = ${a * m}$ e $b = ${radTex(1, a * m)}$.` };
      }
      const { opcoes, correta } = mcOptions(rng, M(a), [M(n), M(m + h), M(h * h), M(2 * h)], { fill: numFill(rng, a, 6) });
      return { tipo: 'mc', enunciado: `Em um triângulo retângulo, a altura relativa à hipotenusa mede $${h}$ e uma das projeções dos catetos sobre a hipotenusa mede $${m}$. A hipotenusa mede:`, opcoes, correta,
        solucao: `$h^2 = m\\cdot n \\Rightarrow ${h * h} = ${m}\\cdot n \\Rightarrow n = ${n}$. A hipotenusa é $m + n = ${m} + ${n} = ${a}$.` };
    },
  },
  'ge-gen-diagonais-solidos': {
    modulo: 'triangulo-retangulo', titulo: 'Diagonais (quadrado, cubo, paralelepípedo)', categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const v = rng.int(0, 2);
      const fill = () => M(radTex(rng.int(1, 12), rng.pick([2, 3, 5, 6, 7, 10])));
      if (v === 0) {
        const a = rng.int(2, 15);
        const { opcoes, correta } = mcOptions(rng, M(radTex(a, 2)), [M(radTex(a, 3)), M(2 * a), M(radTex(1, 2 * a)), M(a * a)], { fill });
        return { tipo: 'mc', enunciado: `A diagonal de um quadrado de lado $${a}$ mede:`, opcoes, correta, solucao: `$d^2 = ${a}^2 + ${a}^2 = 2\\cdot ${a * a} \\Rightarrow d = ${radTex(a, 2)}$.` };
      }
      if (v === 1) {
        const a = rng.int(2, 15);
        const { opcoes, correta } = mcOptions(rng, M(radTex(a, 3)), [M(radTex(a, 2)), M(3 * a), M(radTex(1, 3 * a)), M(radTex(2 * a, 2))], { fill });
        return { tipo: 'mc', enunciado: `A diagonal de um cubo de aresta $${a}$ mede:`, opcoes, correta,
          solucao: `A diagonal da face mede $${radTex(a, 2)}$. A diagonal do cubo é hipotenusa de um triângulo retângulo com catetos $${radTex(a, 2)}$ e $${a}$: $D^2 = 2\\cdot ${a * a} + ${a * a} = 3\\cdot ${a * a}$, logo $D = ${radTex(a, 3)}$.` };
      }
      const a = rng.int(1, 10), b = rng.int(1, 10), c = rng.int(1, 12);
      const s = a * a + b * b + c * c;
      const { opcoes, correta } = mcOptions(rng, M(radTex(1, s)), [M(radTex(1, a * a + b * b)), M(a + b + c), M(radTex(1, s + 2 * a)), M(radTex(1, s + 7))], { fill });
      return { tipo: 'mc', enunciado: `A diagonal de um paralelepípedo retângulo de dimensões $${a}$, $${b}$ e $${c}$ mede:`, opcoes, correta,
        solucao: `Aplicando Pitágoras duas vezes: $D^2 = a^2 + b^2 + c^2 = ${a * a} + ${b * b} + ${c * c} = ${s}$, logo $D = ${radTex(1, s)}$.` };
    },
  },
  'ge-gen-escada': {
    modulo: 'triangulo-retangulo', titulo: 'A escada que escorrega', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const L = rng.pick([25, 50, 65, 75, 85]);
      const alturas = [...new Set(legsFor(L).flat())];
      const [u, w] = rng.sample(alturas, 2);
      const top1 = Math.max(u, w), top2 = Math.min(u, w);
      const foot1 = Math.sqrt(L * L - top1 * top1), foot2 = Math.sqrt(L * L - top2 * top2);
      return { tipo: 'num', enunciado: `Uma escada de $${L}$ dm está apoiada em uma parede vertical, com o topo a $${top1}$ dm do chão (horizontal). O topo escorrega $${top1 - top2}$ dm para baixo. Quantos decímetros o pé da escada se afasta da parede?`, resposta: foot2 - foot1,
        solucao: `Antes: pé a $\\sqrt{${L}^2 - ${top1}^2} = \\sqrt{${L * L - top1 * top1}} = ${foot1}$ dm. Depois o topo fica a $${top2}$ dm: pé a $\\sqrt{${L * L} - ${top2 * top2}} = ${foot2}$ dm. O pé se afasta $${foot2} - ${foot1} = ${foot2 - foot1}$ dm (bem mais que os $${top1 - top2}$ dm que o topo desceu!).` };
    },
  },
  'ge-gen-altura-isosceles': {
    modulo: 'triangulo-retangulo', titulo: 'Altura do triângulo isósceles', categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const [p, q, r] = triple(rng, 60);
      const [x, y] = rng.chance(0.5) ? [p, q] : [q, p];
      if (rng.chance(0.5)) return { tipo: 'num', enunciado: `Um triângulo isósceles tem lados congruentes medindo $${r}$ e base $${2 * x}$. Quanto mede a altura relativa à base?`, resposta: y,
        solucao: `No isósceles, a altura relativa à base é também mediana: divide a base em duas metades de $${x}$. Pitágoras: $h^2 = ${r}^2 - ${x}^2 = ${r * r - x * x}$, logo $h = ${y}$.` };
      return { tipo: 'num', enunciado: `Um triângulo isósceles tem lados congruentes medindo $${r}$ e base $${2 * x}$. Qual a sua área?`, resposta: x * y,
        solucao: `A altura relativa à base cai no ponto médio: $h = \\sqrt{${r}^2 - ${x}^2} = ${y}$. Área $= \\frac{${2 * x}\\cdot ${y}}{2} = ${x * y}$.` };
    },
  },

  // =================== MÓDULO 6 — TRIGONOMETRIA ===================
  'ge-gen-cossenos-lado': {
    modulo: 'trigonometria', titulo: 'Lei dos cossenos: calcular um lado', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const usa120 = rng.chance(0.5);
      const [a, b, c] = rng.pick(usa120 ? T120 : T60);
      const [x, y] = rng.chance(0.5) ? [a, b] : [b, a];
      const ang = usa120 ? 120 : 60;
      return { tipo: 'num', enunciado: `Em um triângulo, dois lados medem $${x}$ e $${y}$ e formam entre si um ângulo de $${ang}${G}$. Quanto mede o terceiro lado?`, resposta: c,
        solucao: `Lei dos cossenos: $c^2 = ${x}^2 + ${y}^2 - 2\\cdot ${x}\\cdot ${y}\\cos ${ang}${G}$. Como $\\cos ${ang}${G} = ${usa120 ? '-' : ''}\\frac{1}{2}$: $c^2 = ${x * x} + ${y * y} ${usa120 ? '+' : '-'} ${x * y} = ${c * c}$, logo $c = ${c}$.` };
    },
  },
  'ge-gen-cossenos-angulo': {
    modulo: 'trigonometria', titulo: 'Lei dos cossenos: calcular um ângulo', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const v = rng.int(0, 2);
      let a, b, c, ang;
      if (v === 0) { [a, b, c] = rng.pick(T120); ang = 120; }
      else if (v === 1) { [a, b, c] = rng.pick(T60); ang = 60; }
      else { [a, b, c] = triple(rng, 60); ang = 90; }
      const k = v === 2 ? 1 : rng.int(1, 3); a *= k; b *= k; c *= k;
      const num = a * a + b * b - c * c, den = 2 * a * b;
      const { opcoes, correta } = mcOptions(rng, deg(ang), [30, 45, 60, 90, 120, 135, 150].filter((t) => t !== ang).map(deg));
      return { tipo: 'mc', enunciado: `Os lados de um triângulo medem $${a}$, $${b}$ e $${c}$. O ângulo oposto ao lado de medida $${c}$ mede:`, opcoes, correta,
        solucao: `$\\cos \\gamma = \\frac{${a}^2 + ${b}^2 - ${c}^2}{2\\cdot ${a}\\cdot ${b}} = \\frac{${num}}{${den}} = ${ang === 90 ? '0' : (ang === 120 ? '-' : '') + '\\frac{1}{2}'}$, logo $\\gamma = ${ang}${G}$.` };
    },
  },
  'ge-gen-senos': {
    modulo: 'trigonometria', titulo: 'Lei dos senos', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const angs = [30, 45, 60, 90, 120, 135, 150];
      const A = rng.pick([30, 45, 60, 90, 120, 135]);
      const B = rng.pick(angs.filter((t) => t !== A && t + A < 180));
      const [dA, mA] = SIN[A], [dB, mB] = SIN[B];
      // AC = a·sinB/sinA = a·(dA/dB)·√mB/√mA = (a·dA/(dB·mA))·√(mA·mB)
      const a = mA * rng.int(1, 6) * dB;
      const certo = fracRad(a * dA, dB * mA, mA * mB);
      const fill = () => M(fracRad(rng.int(1, 12), 1, rng.pick([1, 2, 3, 6])));
      const { opcoes, correta } = mcOptions(rng, M(certo), [M(fracRad(a * dB, dA * mB, mA * mB)), M(fracRad(a, 1, mB)), M(fracRad(a * dA, dB, 1)), M(fracRad(2 * a, 1, mB))], { fill });
      return { tipo: 'mc', enunciado: `Em um triângulo $ABC$, $\\hat A = ${A}${G}$, $\\hat B = ${B}${G}$ e $BC = ${a}$. A medida de $AC$ é:`, opcoes, correta,
        solucao: `Lei dos senos: $\\frac{BC}{\\operatorname{sen} \\hat A} = \\frac{AC}{\\operatorname{sen} \\hat B}$. Assim $AC = ${a}\\cdot \\frac{\\operatorname{sen} ${B}${G}}{\\operatorname{sen} ${A}${G}} = ${a}\\cdot \\frac{${sinTex(B)}}{${sinTex(A)}} = ${certo}$.` };
    },
  },
  'ge-gen-area-seno': {
    modulo: 'trigonometria', titulo: 'Área com seno', categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const a = rng.int(2, 12), b = rng.int(2, 12);
      const C = rng.pick([30, 45, 60, 90, 120, 135, 150]);
      const [d, m] = SIN[C];
      const certo = fracRad(a * b, 2 * d, m);
      const fill = () => M(fracRad(rng.int(1, 40), rng.pick([1, 2, 4]), rng.pick([1, 2, 3])));
      const { opcoes, correta } = mcOptions(rng, M(certo), [M(fracRad(a * b, d, m)), M(fracRad(a * b, 2, 1)), M(fracRad(a * b, 4 * d, m)), M(fracRad(a + b, 2 * d, m))], { fill });
      return { tipo: 'mc', enunciado: `Dois lados de um triângulo medem $${a}$ e $${b}$ e o ângulo entre eles mede $${C}${G}$. A área do triângulo é:`, opcoes, correta,
        solucao: `$\\text{Área} = \\frac{1}{2}ab\\operatorname{sen} C = \\frac{1}{2}\\cdot ${a}\\cdot ${b}\\cdot ${sinTex(C)} = ${certo}$.` };
    },
  },
  'ge-gen-natureza': {
    modulo: 'trigonometria', titulo: 'Acutângulo, retângulo ou obtusângulo?', categoria: 'conceito', dificuldade: 2,
    gen: (rng) => {
      let a, b, c;
      if (rng.chance(0.25)) [a, b, c] = triple(rng, 40);
      else { a = rng.int(2, 15); b = rng.int(a, 16); c = rng.int(b, Math.min(a + b + 2, 30)); }
      const OPS = ['acutângulo', 'retângulo', 'obtusângulo', 'não existe triângulo com esses lados'];
      let certo, sol;
      if (c >= a + b) { certo = OPS[3]; sol = `O maior lado não é menor que a soma dos outros: $${c} \\ge ${a} + ${b}$. Não há triângulo.`; }
      else {
        const s = a * a + b * b, cc = c * c;
        certo = cc < s ? OPS[0] : cc === s ? OPS[1] : OPS[2];
        sol = `Existe triângulo ($${c} < ${a + b}$). Comparamos o quadrado do maior lado com a soma dos quadrados dos outros (pela lei dos cossenos, o sinal de $\\cos \\gamma$ é o sinal de $a^2 + b^2 - c^2$): $${c}^2 = ${cc}$ e $${a}^2 + ${b}^2 = ${s}$. Como $${cc} ${cc < s ? '<' : cc === s ? '=' : '>'} ${s}$, o triângulo é **${certo}**.`;
      }
      const { opcoes, correta } = mcOptions(rng, certo, OPS.concat(['equilátero']));
      return { tipo: 'mc', enunciado: `Um triângulo de lados $${a}$, $${b}$ e $${c}$ é:`, opcoes, correta, solucao: sol };
    },
  },
  'ge-gen-raio-circunscrito': {
    modulo: 'trigonometria', titulo: 'Raio da circunferência circunscrita', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const A = rng.pick([30, 45, 60, 90, 120, 135, 150]);
      const a = rng.int(2, 18);
      const [d, m] = SIN[A];
      // R = a/(2 sinA) = a·d/(2√m) = (a·d/(2m))·√m
      const certo = fracRad(a * d, 2 * m, m);
      const fill = () => M(fracRad(rng.int(1, 20), rng.pick([1, 2, 3]), rng.pick([1, 2, 3])));
      const { opcoes, correta } = mcOptions(rng, M(certo), [M(fracRad(a * d, m, m)), M(fracRad(a, 2 * d, m)), M(fracRad(4 * a, 1, 1)), M(fracRad(a * d, 4 * m, m))], { fill });
      return { tipo: 'mc', enunciado: `Em um triângulo $ABC$, $BC = ${a}$ e $\\hat A = ${A}${G}$. O raio da circunferência circunscrita ao triângulo mede:`, opcoes, correta,
        solucao: `Lei dos senos (forma estendida): $\\frac{a}{\\operatorname{sen} \\hat A} = 2R$. Logo $R = \\frac{${a}}{2\\cdot ${sinTex(A)}} = ${certo}$.` };
    },
  },

  // =================== MÓDULO 7 — CÍRCULO ===================
  'ge-gen-inscrito-central': {
    modulo: 'circulo', titulo: 'Ângulo inscrito e ângulo central', categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const v = rng.int(0, 2);
      if (v === 0) {
        const c = 2 * rng.int(15, 85);
        return { tipo: 'num', enunciado: `Em uma circunferência de centro $O$, o ângulo central $A\\hat OB$ mede $${c}${G}$. Quanto mede um ângulo inscrito $A\\hat PB$, com $P$ no arco maior $AB$?`, resposta: c / 2,
          solucao: `O ângulo inscrito mede a metade do ângulo central que subtende o mesmo arco: $\\frac{${c}${G}}{2} = ${c / 2}${G}$.` };
      }
      if (v === 1) {
        const i = rng.int(15, 85);
        return { tipo: 'num', enunciado: `Em uma circunferência de centro $O$, o ângulo inscrito $A\\hat PB$ mede $${i}${G}$. Quanto mede o arco $AB$ que não contém $P$, em graus?`, resposta: 2 * i,
          solucao: `O arco subtendido mede o dobro do ângulo inscrito: $2\\cdot ${i}${G} = ${2 * i}${G}$.` };
      }
      const a = rng.int(15, 75);
      return { tipo: 'num', enunciado: `O triângulo $ABC$ está inscrito em uma circunferência, e $AB$ é um diâmetro. Se $\\hat A = ${a}${G}$, quanto mede $\\hat B$?`, resposta: 90 - a,
        solucao: `$A\\hat CB$ é inscrito em uma semicircunferência, logo mede $\\frac{180${G}}{2} = 90${G}$. Então $\\hat B = 90${G} - ${a}${G} = ${90 - a}${G}$.` };
    },
  },
  'ge-gen-cordas': {
    modulo: 'circulo', titulo: 'Potência de ponto: cordas que se cortam', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const pa = rng.int(2, 15), pb = rng.int(2, 15), pr = pa * pb;
      const ds = []; for (let d = 2; d <= 24; d++) if (pr % d === 0 && d !== pa && d !== pb && pr / d <= 40) ds.push(d);
      if (!ds.length) return null;
      const pc = rng.pick(ds), pd = pr / pc;
      if (rng.chance(0.5)) return { tipo: 'num', figura: FIG_CORDAS, enunciado: `As cordas $AB$ e $CD$ de uma circunferência se cortam em $P$. Se $PA = ${pa}$, $PB = ${pb}$ e $PC = ${pc}$, quanto mede $PD$?`, resposta: pd,
        solucao: `Potência do ponto $P$: $PA\\cdot PB = PC\\cdot PD$ (os triângulos $PAC$ e $PDB$ são semelhantes por AA, pois têm ângulos inscritos no mesmo arco). $${pa}\\cdot ${pb} = ${pc}\\cdot PD \\Rightarrow PD = \\frac{${pr}}{${pc}} = ${pd}$.` };
      return { tipo: 'num', figura: FIG_CORDAS, enunciado: `As cordas $AB$ e $CD$ de uma circunferência se cortam em $P$. Se $PA = ${pa}$, $PB = ${pb}$ e $PC = ${pc}$, quanto mede a corda $CD$?`, resposta: pc + pd,
        solucao: `$PA\\cdot PB = PC\\cdot PD \\Rightarrow PD = \\frac{${pr}}{${pc}} = ${pd}$. Logo $CD = PC + PD = ${pc + pd}$.` };
    },
  },
  'ge-gen-tangente-secante': {
    modulo: 'circulo', titulo: 'Potência de ponto: tangente e secante', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const t = rng.int(3, 15);
      const ds = []; for (let d = 1; d < t; d++) if ((t * t) % d === 0) ds.push(d);
      const pa = rng.pick(ds), pb = (t * t) / pa, ab = pb - pa;
      if (rng.chance(0.5)) return { tipo: 'num', figura: FIG_SECANTE, enunciado: `De um ponto $P$ exterior a uma circunferência traçam-se a tangente $PT$ ($T$ ponto de tangência) e uma secante que corta a circunferência em $A$ e $B$ ($A$ entre $P$ e $B$). Se $PA = ${pa}$ e $AB = ${ab}$, quanto mede $PT$?`, resposta: t,
        solucao: `Potência de $P$: $PT^2 = PA\\cdot PB = ${pa}\\cdot (${pa} + ${ab}) = ${pa}\\cdot ${pb} = ${t * t}$, logo $PT = ${t}$.` };
      return { tipo: 'num', figura: FIG_SECANTE, enunciado: `De um ponto $P$ exterior a uma circunferência traçam-se a tangente $PT$ e uma secante que corta a circunferência em $A$ e $B$ ($A$ entre $P$ e $B$). Se $PT = ${t}$ e $PA = ${pa}$, quanto mede a corda $AB$?`, resposta: ab,
        solucao: `$PT^2 = PA\\cdot PB \\Rightarrow ${t * t} = ${pa}\\cdot PB \\Rightarrow PB = ${pb}$. Logo $AB = PB - PA = ${pb} - ${pa} = ${ab}$.` };
    },
  },
  'ge-gen-ciclico': {
    modulo: 'circulo', titulo: 'Quadrilátero inscrito', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const x = rng.int(5, 25), a = rng.int(2, 6), c = rng.intExcept(1, 6, [a]);
      const t1 = rng.int(50, 130), b = t1 - a * x, d = 180 - t1 - c * x;
      const B = rng.int(50, 130);
      if (rng.chance(0.5)) return { tipo: 'num', enunciado: `O quadrilátero $ABCD$ está inscrito em uma circunferência, com $\\hat A = (${lin(a, b)})${G}$ e $\\hat C = (${lin(c, d)})${G}$. Quanto vale $x$?`, resposta: x,
        solucao: `Em um quadrilátero inscrito, ângulos opostos são suplementares (cada um é metade de um arco, e os dois arcos somam $360${G}$): $${lin(a + c, b + d)} = 180 \\Rightarrow x = ${x}$.` };
      return { tipo: 'num', enunciado: `O quadrilátero $ABCD$ está inscrito em uma circunferência, com $\\hat A = ${t1}${G}$ e $\\hat B = ${B}${G}$. Quanto vale $\\hat C + 2\\hat D$, em graus?`, resposta: 180 - t1 + 2 * (180 - B),
        solucao: `Ângulos opostos são suplementares: $\\hat C = 180${G} - ${t1}${G} = ${180 - t1}${G}$ e $\\hat D = 180${G} - ${B}${G} = ${180 - B}${G}$. Logo $\\hat C + 2\\hat D = ${180 - t1} + ${2 * (180 - B)} = ${180 - t1 + 2 * (180 - B)}$.` };
    },
  },
  'ge-gen-angulo-arcos': {
    modulo: 'circulo', titulo: 'Ângulos excêntricos (interior e exterior)', categoria: 'calculo', dificuldade: 3,
    gen: (rng) => {
      if (rng.chance(0.5)) {
        const a1 = 2 * rng.int(20, 80), a2 = 2 * rng.int(10, 70);
        return { tipo: 'num', enunciado: `Duas cordas $AB$ e $CD$ se cortam em um ponto $P$ interior à circunferência. Os arcos $AC$ e $BD$ (que não contêm os outros pontos) medem $${a1}${G}$ e $${a2}${G}$. Quanto mede $A\\hat PC$?`, resposta: (a1 + a2) / 2,
          solucao: `Ligue $A$ a $D$. O ângulo $A\\hat PC$ é externo ao triângulo $APD$: $A\\hat PC = A\\hat DC + D\\hat AB = \\frac{${a1}${G}}{2} + \\frac{${a2}${G}}{2} = ${(a1 + a2) / 2}${G}$ (semissoma dos arcos).` };
      }
      const a2 = 2 * rng.int(10, 50), a1 = a2 + 2 * rng.int(10, 60);
      if (a1 + a2 >= 360) return null;
      return { tipo: 'num', enunciado: `De um ponto $P$ exterior a uma circunferência partem duas secantes, que determinam na circunferência, entre elas, um arco maior de $${a1}${G}$ e um arco menor de $${a2}${G}$. Quanto mede o ângulo entre as secantes?`, resposta: (a1 - a2) / 2,
        solucao: `O ângulo de vértice exterior mede a semidiferença dos arcos compreendidos: $\\frac{${a1}${G} - ${a2}${G}}{2} = ${(a1 - a2) / 2}${G}$. (Prova: o ângulo inscrito que enxerga o arco maior é externo a um triângulo cujos outros ângulos são o ângulo em $P$ e o inscrito que enxerga o arco menor.)` };
    },
  },
  'ge-gen-tangentes-ponto': {
    modulo: 'circulo', titulo: 'Duas tangentes por um ponto exterior', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const th = 2 * rng.int(10, 80);
      const v = rng.int(0, 2);
      const intro = `Por um ponto $P$ exterior a uma circunferência de centro $O$ traçam-se as tangentes $PA$ e $PB$, com $A\\hat PB = ${th}${G}$.`;
      const base = `Os raios $OA$ e $OB$ são perpendiculares às tangentes, então no quadrilátero $PAOB$: $A\\hat OB = 360${G} - 90${G} - 90${G} - ${th}${G} = ${180 - th}${G}$.`;
      if (v === 0) return { tipo: 'num', enunciado: intro + ' Quanto mede $A\\hat OB$?', resposta: 180 - th, solucao: base };
      if (v === 1) return { tipo: 'num', enunciado: intro + ' Quanto mede o arco maior $AB$, em graus?', resposta: 180 + th, solucao: base + ` O arco menor mede $${180 - th}${G}$ e o maior, $360${G} - ${180 - th}${G} = ${180 + th}${G}$.` };
      return { tipo: 'num', enunciado: intro + ' Se $Q$ é um ponto do arco maior $AB$, quanto mede $A\\hat QB$?', resposta: (180 - th) / 2, solucao: base + ` O ângulo inscrito $A\\hat QB$ subtende o arco menor: $\\frac{${180 - th}${G}}{2} = ${(180 - th) / 2}${G}$.` };
    },
  },

  // =================== MÓDULO 8 — PONTOS NOTÁVEIS ===================
  'ge-gen-baricentro': {
    modulo: 'pontos-notaveis', titulo: 'Baricentro divide a mediana na razão 2:1', categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const k = rng.int(2, 15), m = 3 * k;
      const v = rng.int(0, 2);
      if (v === 0) return { tipo: 'num', enunciado: `A mediana $AM$ de um triângulo mede $${m}$ e $G$ é o baricentro. Quanto mede $AG$?`, resposta: 2 * k,
        solucao: `O baricentro divide cada mediana na razão $2:1$ a partir do vértice: $AG = \\frac{2}{3}\\cdot ${m} = ${2 * k}$.` };
      if (v === 1) return { tipo: 'num', enunciado: `No triângulo $ABC$, $G$ é o baricentro e $M$ o ponto médio de $BC$. Se $GM = ${k}$, quanto mede a mediana $AM$?`, resposta: m,
        solucao: `$AG = 2\\,GM = ${2 * k}$, logo $AM = AG + GM = 3\\,GM = ${m}$.` };
      const xb = 3 * rng.int(1, 6), xc = rng.int(-5, 12);
      return { tipo: 'num', enunciado: `Os vértices de um triângulo são $A(0, 0)$, $B(${xb}, 0)$ e $C(${xc}, ${m})$. Qual a ordenada do baricentro?`, resposta: k,
        solucao: `As coordenadas do baricentro são as médias das coordenadas dos vértices: $y_G = \\frac{0 + 0 + ${m}}{3} = ${k}$.` };
    },
  },
  'ge-gen-inraio': {
    modulo: 'pontos-notaveis', titulo: 'Inraio e circunraio', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const v = rng.int(0, 2);
      if (v === 2) {
        const k = rng.int(1, 4), a = 13 * k, b = 14 * k, c = 15 * k;
        return { tipo: 'num', enunciado: `Qual o raio da circunferência inscrita em um triângulo de lados $${a}$, $${b}$ e $${c}$?`, resposta: 4 * k,
          solucao: `Semiperímetro $p = ${21 * k}$. Heron: $A = \\sqrt{${21 * k}\\cdot ${8 * k}\\cdot ${7 * k}\\cdot ${6 * k}} = ${84 * k * k}$. Como $A = p\\cdot r$: $r = \\frac{${84 * k * k}}{${21 * k}} = ${4 * k}$.` };
      }
      const [b, c, a] = triple(rng, 60);
      if (v === 0) return { tipo: 'num', enunciado: `Qual o raio da circunferência inscrita em um triângulo retângulo de catetos $${b}$ e $${c}$?`, resposta: (b + c - a) / 2,
        solucao: `Hipotenusa: $a = ${a}$. Área $= \\frac{${b}\\cdot ${c}}{2} = ${(b * c) / 2}$ e $p = \\frac{${b} + ${c} + ${a}}{2} = ${(a + b + c) / 2}$. $r = \\frac{A}{p} = ${(b + c - a) / 2}$. (Atalho no triângulo retângulo: $r = \\frac{b + c - a}{2}$.)` };
      return { tipo: 'num', enunciado: `Qual o raio da circunferência circunscrita a um triângulo retângulo de catetos $${b}$ e $${c}$?`, resposta: a / 2, tolerancia: 0.01,
        solucao: `O ângulo reto é inscrito, logo subtende uma semicircunferência: a hipotenusa é diâmetro. $a = \\sqrt{${b * b} + ${c * c}} = ${a}$ e $R = \\frac{a}{2} = ${dec(a / 2)}$.` };
    },
  },
  'ge-gen-bissetriz': {
    modulo: 'pontos-notaveis', titulo: 'Teorema da bissetriz interna', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      let a, b, c, guard = 0;
      do { b = rng.int(3, 16); c = rng.intExcept(3, 16, [b]); a = rng.int(Math.abs(b - c) + 1, b + c - 1); guard++; } while ((a * c) % (b + c) !== 0 && guard < 400);
      if ((a * c) % (b + c) !== 0) return null;
      const bd = (a * c) / (b + c), dc = a - bd;
      return { tipo: 'num', enunciado: `No triângulo $ABC$, $AB = ${c}$, $AC = ${b}$ e $BC = ${a}$. A bissetriz interna do ângulo $\\hat A$ corta $BC$ em $D$. Quanto mede $BD$?`, resposta: bd,
        solucao: `Teorema da bissetriz interna: $\\frac{BD}{DC} = \\frac{AB}{AC} = \\frac{${c}}{${b}}$. Com $BD + DC = ${a}$: $BD = ${a}\\cdot \\frac{${c}}{${b + c}} = ${bd}$ (e $DC = ${dc}$).` };
    },
  },
  'ge-gen-angulos-pontos': {
    modulo: 'pontos-notaveis', titulo: 'Ângulos com incentro, circuncentro e ortocentro', categoria: 'calculo', dificuldade: 3,
    gen: (rng) => {
      const A = 2 * rng.int(15, 42);
      const v = rng.int(0, 2);
      if (v === 0) return { tipo: 'num', enunciado: `No triângulo $ABC$, $\\hat A = ${A}${G}$ e $I$ é o incentro. Quanto mede $B\\hat IC$?`, resposta: 90 + A / 2,
        solucao: `$I$ está nas bissetrizes: $I\\hat BC + I\\hat CB = \\frac{\\hat B + \\hat C}{2} = \\frac{180${G} - ${A}${G}}{2} = ${(180 - A) / 2}${G}$. Logo $B\\hat IC = 180${G} - ${(180 - A) / 2}${G} = ${90 + A / 2}${G}$ $\\left(= 90${G} + \\frac{\\hat A}{2}\\right)$.` };
      if (v === 1) return { tipo: 'num', enunciado: `O triângulo $ABC$ é acutângulo, $\\hat A = ${A}${G}$ e $O$ é o circuncentro. Quanto mede $B\\hat OC$?`, resposta: 2 * A,
        solucao: `$O$ é o centro da circunferência circunscrita; $B\\hat OC$ é o ângulo central do arco $BC$, e $\\hat A$ é inscrito no mesmo arco. Logo $B\\hat OC = 2\\hat A = ${2 * A}${G}$.` };
      return { tipo: 'num', enunciado: `O triângulo $ABC$ é acutângulo, $\\hat A = ${A}${G}$ e $H$ é o ortocentro. Quanto mede $B\\hat HC$?`, resposta: 180 - A,
        solucao: `Sejam $E$ e $F$ os pés das alturas por $B$ e $C$. No quadrilátero $AFHE$, os ângulos em $E$ e $F$ são retos, logo $E\\hat HF = 180${G} - \\hat A$. Como $B\\hat HC$ é oposto pelo vértice a $E\\hat HF$: $B\\hat HC = 180${G} - ${A}${G} = ${180 - A}${G}$.` };
    },
  },
  'ge-gen-conceito-pontos': {
    modulo: 'pontos-notaveis', titulo: 'Qual é o ponto notável?', categoria: 'conceito', dificuldade: 1,
    gen: (rng) => {
      const props = [
        ['encontro das medianas', 'baricentro'], ['centro de gravidade de uma placa triangular homogênea', 'baricentro'], ['ponto que divide cada mediana na razão 2:1 a partir do vértice', 'baricentro'],
        ['encontro das bissetrizes internas', 'incentro'], ['ponto interior equidistante das retas dos três lados', 'incentro'], ['centro da circunferência inscrita', 'incentro'],
        ['encontro das mediatrizes dos lados', 'circuncentro'], ['ponto equidistante dos três vértices', 'circuncentro'], ['centro da circunferência circunscrita', 'circuncentro'], ['ponto médio da hipotenusa, num triângulo retângulo', 'circuncentro'],
        ['encontro das retas suporte das alturas', 'ortocentro'], ['vértice do ângulo reto, num triângulo retângulo', 'ortocentro'],
        ['encontro da bissetriz interna de um ângulo com as bissetrizes externas dos outros dois', 'ex-incentro'], ['centro de uma circunferência tangente a um lado e aos prolongamentos dos outros dois', 'ex-incentro'],
      ];
      const [p, ans] = rng.pick(props);
      const { opcoes, correta } = mcOptions(rng, ans, ['baricentro', 'incentro', 'circuncentro', 'ortocentro', 'ex-incentro']);
      const expl = { baricentro: 'O baricentro é o encontro das medianas; divide cada uma na razão 2:1 e é o centro de massa.', incentro: 'O incentro é o encontro das bissetrizes internas; equidista dos lados e é o centro da circunferência inscrita.', circuncentro: 'O circuncentro é o encontro das mediatrizes; equidista dos vértices e é o centro da circunferência circunscrita (no triângulo retângulo, é o ponto médio da hipotenusa).', ortocentro: 'O ortocentro é o encontro das alturas (no triângulo retângulo, é o vértice do ângulo reto).', 'ex-incentro': 'O ex-incentro é o encontro de uma bissetriz interna com duas externas; é o centro de uma circunferência ex-inscrita.' };
      return { tipo: 'mc', enunciado: `Qual ponto do triângulo corresponde à descrição: "${p}"?`, opcoes, correta, solucao: expl[ans] };
    },
  },

  // =================== MÓDULO 9 — ÁREAS ===================
  'ge-gen-heron': {
    modulo: 'areas', titulo: 'Fórmula de Heron', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const base = rng.pick([[5, 5, 6], [5, 5, 8], [13, 14, 15], [9, 10, 17], [10, 13, 13], [13, 13, 24], [6, 25, 29], [11, 13, 20], [7, 15, 20], [13, 20, 21], [4, 13, 15], [10, 17, 21]]);
      const k = rng.int(1, 3);
      const [a, b, c] = base.map((x) => x * k);
      const p = (a + b + c) / 2;
      const A = Math.sqrt(p * (p - a) * (p - b) * (p - c));
      if (!Number.isInteger(A)) return null;
      return { tipo: 'num', enunciado: `Calcule a área de um triângulo de lados $${a}$, $${b}$ e $${c}$.`, resposta: A,
        solucao: `Semiperímetro: $p = \\frac{${a} + ${b} + ${c}}{2} = ${p}$. Heron: $A = \\sqrt{p(p-a)(p-b)(p-c)} = \\sqrt{${p}\\cdot ${p - a}\\cdot ${p - b}\\cdot ${p - c}} = \\sqrt{${A * A}} = ${A}$.` };
    },
  },
  'ge-gen-setor': {
    modulo: 'areas', titulo: 'Área do setor circular', categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const r = rng.int(2, 12), th = rng.pick([30, 36, 40, 45, 60, 72, 90, 120, 135, 150, 180, 240, 270]);
      const certo = piTex(th * r * r, 360);
      const fill = () => M(piTex(rng.int(1, 80), rng.pick([1, 2, 3, 4])));
      const { opcoes, correta } = mcOptions(rng, M(certo), [M(piTex(th * r, 180)), M(piTex(r * r)), M(piTex(th * r * r, 180)), M(piTex(th * r, 360))], { fill });
      return { tipo: 'mc', enunciado: `A área de um setor circular de raio $${r}$ e ângulo central $${th}${G}$ é:`, opcoes, correta,
        solucao: `A área do setor é proporcional ao ângulo: $A = \\frac{${th}}{360}\\cdot \\pi\\cdot ${r}^2 = ${certo}$. (Cuidado: $${piTex(th * r, 180)}$ é o **comprimento do arco**.)` };
    },
  },
  'ge-gen-trapezio-area': {
    modulo: 'areas', titulo: 'Área do trapézio isósceles', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const [p, q, r] = triple(rng, 40);
      const [x, h] = rng.chance(0.5) ? [p, q] : [q, p];
      const b = rng.int(2, 20), B = b + 2 * x;
      return { tipo: 'num', enunciado: `Um trapézio isósceles tem bases $${B}$ e $${b}$ e lados oblíquos medindo $${r}$. Qual a sua área?`, resposta: ((B + b) * h) / 2,
        solucao: `Baixando as alturas pelos extremos da base menor, sobram dois triângulos retângulos com base $\\frac{${B} - ${b}}{2} = ${x}$ e hipotenusa $${r}$: $h = \\sqrt{${r * r} - ${x * x}} = ${h}$. Área $= \\frac{(${B} + ${b})\\cdot ${h}}{2} = ${((B + b) * h) / 2}$.` };
    },
  },
  'ge-gen-hexagono': {
    modulo: 'areas', titulo: 'Triângulo equilátero e hexágono regular', categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const l = rng.int(2, 14);
      const v = rng.int(0, 2);
      const fill = () => M(fracRad(rng.int(1, 300), rng.pick([1, 2, 4]), 3));
      if (v === 0) {
        const { opcoes, correta } = mcOptions(rng, M(fracRad(l * l, 4, 3)), [M(fracRad(l * l, 2, 3)), M(fracRad(l * l, 4, 1)), M(fracRad(l, 2, 3)), M(fracRad(3 * l * l, 2, 3))], { fill });
        return { tipo: 'mc', enunciado: `A área de um triângulo equilátero de lado $${l}$ é:`, opcoes, correta,
          solucao: `Altura: $h = \\frac{${l}\\sqrt{3}}{2}$. Área $= \\frac{1}{2}\\cdot ${l}\\cdot h = \\frac{${l}^2\\sqrt{3}}{4} = ${fracRad(l * l, 4, 3)}$.` };
      }
      const txt = v === 1 ? `A área de um hexágono regular de lado $${l}$ é:` : `A área de um hexágono regular inscrito em uma circunferência de raio $${l}$ é:`;
      const { opcoes, correta } = mcOptions(rng, M(fracRad(3 * l * l, 2, 3)), [M(fracRad(l * l, 4, 3)), M(fracRad(3 * l * l, 4, 3)), M(fracRad(6 * l * l, 1, 3)), M(fracRad(3 * l * l, 1, 2))], { fill });
      return { tipo: 'mc', enunciado: txt, opcoes, correta,
        solucao: `${v === 2 ? `No hexágono regular, o lado é igual ao raio da circunferência circunscrita: $\\ell = ${l}$. ` : ''}O hexágono regular se decompõe em 6 triângulos equiláteros de lado $${l}$: $A = 6\\cdot \\frac{${l}^2\\sqrt{3}}{4} = ${fracRad(3 * l * l, 2, 3)}$.` };
    },
  },
  'ge-gen-coroa': {
    modulo: 'areas', titulo: 'Coroa circular', categoria: 'calculo', dificuldade: 3,
    gen: (rng) => {
      const fill = () => M(piTex(rng.int(1, 200)));
      if (rng.chance(0.5)) {
        const t = rng.int(2, 15);
        const { opcoes, correta } = mcOptions(rng, M(piTex(t * t)), [M(piTex(4 * t * t)), M(piTex(2 * t * t)), M(piTex(2 * t)), M(piTex(t * t, 2))], { fill });
        return { tipo: 'mc', enunciado: `Duas circunferências são concêntricas. Uma corda da maior, tangente à menor, mede $${2 * t}$. A área da coroa circular entre elas é:`, opcoes, correta,
          solucao: `Sejam $R$ e $r$ os raios. O raio da menor até o ponto de tangência é perpendicular à corda e a divide ao meio. Pitágoras: $R^2 = r^2 + ${t}^2$, ou seja, $R^2 - r^2 = ${t * t}$. Área da coroa $= \\pi(R^2 - r^2) = ${piTex(t * t)}$ — sem precisar saber $R$ nem $r$!` };
      }
      const r = rng.int(1, 10), R = rng.int(r + 1, 14);
      const certo = piTex(R * R - r * r);
      const { opcoes, correta } = mcOptions(rng, M(certo), [M(piTex((R - r) * (R - r))), M(piTex(2 * (R - r))), M(piTex(R * R + r * r)), M(piTex(R * R))], { fill });
      return { tipo: 'mc', enunciado: `A área da coroa circular determinada por circunferências concêntricas de raios $${R}$ e $${r}$ é:`, opcoes, correta,
        solucao: `$A = \\pi R^2 - \\pi r^2 = \\pi(${R * R} - ${r * r}) = ${certo}$.` };
    },
  },

  // =================== MÓDULO 10 — POLIEDROS ===================
  'ge-gen-euler-faces': {
    modulo: 'poliedros', titulo: 'Relação de Euler a partir das faces', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const p = poliedroAleatorio(rng);
      const { F, A, V, S, desc, somaTex } = contaPoliedro(p);
      const pedeV = rng.chance(0.6);
      return { tipo: 'num', enunciado: `Um poliedro convexo possui ${desc}. ${pedeV ? 'Quantos vértices' : 'Quantas arestas'} ele tem?`, resposta: pedeV ? V : A,
        solucao: `Cada aresta é lado de exatamente duas faces, então $2A = ${somaTex} = ${S}$ e $A = ${A}$. Há $F = ${F}$ faces.${pedeV ? ` Euler: $V - A + F = 2 \\Rightarrow V = 2 + ${A} - ${F} = ${V}$.` : ''} (Trata-se de um ${p.nome}.)` };
    },
  },
  'ge-gen-euler-graus': {
    modulo: 'poliedros', titulo: 'Euler com vértices de mesmo grau', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const v = rng.int(0, 2);
      if (v === 0) {
        const V = 2 * rng.int(2, 15), A = (3 * V) / 2, F = A - V + 2;
        return { tipo: 'num', enunciado: `Um poliedro convexo tem $${V}$ vértices, e em cada vértice concorrem exatamente 3 arestas. Quantas faces ele tem?`, resposta: F,
          solucao: `Contando pares (vértice, aresta): cada aresta tem 2 extremos, logo $2A = 3V = ${3 * V}$ e $A = ${A}$. Euler: $F = 2 - V + A = 2 - ${V} + ${A} = ${F}$.` };
      }
      if (v === 1) {
        const V = 2 * rng.int(3, 15), A = 2 * V, F = A - V + 2;
        return { tipo: 'num', enunciado: `Um poliedro convexo tem $${V}$ vértices, e em cada vértice concorrem exatamente 4 arestas. Quantas faces ele tem?`, resposta: F,
          solucao: `$2A = 4V = ${4 * V} \\Rightarrow A = ${A}$. Euler: $F = 2 - ${V} + ${A} = ${F}$.` };
      }
      const F = 2 * rng.int(2, 20), A = (3 * F) / 2, V = A - F + 2;
      return { tipo: 'num', enunciado: `Um poliedro convexo tem $${F}$ faces, todas triangulares. Quantos vértices ele tem?`, resposta: V,
        solucao: `Cada face tem 3 arestas e cada aresta está em 2 faces: $2A = 3F = ${3 * F} \\Rightarrow A = ${A}$. Euler: $V = 2 + A - F = 2 + ${A} - ${F} = ${V}$.` };
    },
  },
  'ge-gen-platao-contagem': {
    modulo: 'poliedros', titulo: 'Contagens nos poliedros de Platão', categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const s = rng.pick(PLATAO);
      const k = rng.pick(['V', 'A', 'F']);
      const nome = { V: 'Quantos vértices', A: 'Quantas arestas', F: 'Quantas faces' }[k];
      return { tipo: 'num', enunciado: `${nome} tem o ${s.nome} regular, cujas faces são ${s.face}, com ${s.q} arestas concorrendo em cada vértice?`, resposta: s[k],
        solucao: `Com faces de $p = ${s.p}$ lados e $q = ${s.q}$ arestas por vértice: $pF = 2A = qV$. Substituindo em $V - A + F = 2$: $\\frac{2A}{${s.q}} - A + \\frac{2A}{${s.p}} = 2 \\Rightarrow A = ${s.A}$. Daí $F = \\frac{2\\cdot ${s.A}}{${s.p}} = ${s.F}$ e $V = \\frac{2\\cdot ${s.A}}{${s.q}} = ${s.V}$.` };
    },
  },
  'ge-gen-platao-identifica': {
    modulo: 'poliedros', titulo: 'Identificar o poliedro de Platão', categoria: 'conceito', dificuldade: 2,
    gen: (rng) => {
      const s = rng.pick(PLATAO);
      const v = rng.int(0, 2);
      const en = v === 0 ? `Um poliedro regular tem $${s.A}$ arestas e $${s.V}$ vértices. Esse poliedro é o:`
        : v === 1 ? `Um poliedro regular tem faces que são ${s.face} e, em cada vértice, concorrem ${s.q} arestas. Esse poliedro é o:`
          : `Um poliedro regular tem $${s.F}$ faces. Esse poliedro é o:`;
      const { opcoes, correta } = mcOptions(rng, s.nome, PLATAO.map((x) => x.nome));
      return { tipo: 'mc', enunciado: en, opcoes, correta,
        solucao: `Os cinco poliedros de Platão ($p$ = lados por face, $q$ = arestas por vértice; $V$, $A$, $F$): tetraedro $(3,3)$: $4, 6, 4$; cubo $(4,3)$: $8, 12, 6$; octaedro $(3,4)$: $6, 12, 8$; dodecaedro $(5,3)$: $20, 30, 12$; icosaedro $(3,5)$: $12, 30, 20$. O único compatível com os dados é o **${s.nome}**.` };
    },
  },
  'ge-gen-diagonais-poliedro': {
    modulo: 'poliedros', titulo: 'Diagonais de um poliedro', categoria: 'calculo', dificuldade: 3,
    gen: (rng) => {
      if (rng.chance(0.7)) {
        const n = rng.int(3, 12);
        const V = 2 * n, A = 3 * n, df = n * (n - 3) + 2 * n, D = binom(V, 2) - A - df;
        return { tipo: 'num', enunciado: `Quantas diagonais (segmentos que unem dois vértices e não estão contidos em uma face) tem um prisma cuja base é um polígono convexo de $${n}$ lados?`, resposta: D,
          solucao: `$V = ${V}$, $A = ${A}$. Pares de vértices: $\\binom{${V}}{2} = ${binom(V, 2)}$. Tiramos as arestas ($${A}$) e as diagonais das faces: as duas bases têm $2\\cdot \\frac{${n}\\cdot ${n - 3}}{2} = ${n * (n - 3)}$ e as $${n}$ faces laterais (quadriláteros) têm 2 cada, $${2 * n}$. Total: $${binom(V, 2)} - ${A} - ${df} = ${D}$ $(= n(n-3))$.` };
      }
      const s = rng.pick(PLATAO.slice(1));
      const dfFace = s.F * ((s.p * (s.p - 3)) / 2);
      const D = binom(s.V, 2) - s.A - dfFace;
      return { tipo: 'num', enunciado: `Quantas diagonais (segmentos que unem dois vértices e não estão contidos em uma face) tem o ${s.nome} regular?`, resposta: D,
        solucao: `$V = ${s.V}$, $A = ${s.A}$, $F = ${s.F}$ faces de ${s.p} lados (cada uma com $${(s.p * (s.p - 3)) / 2}$ diagonais). $D = \\binom{${s.V}}{2} - ${s.A} - ${dfFace} = ${binom(s.V, 2)} - ${s.A} - ${dfFace} = ${D}$.` };
    },
  },
  'ge-gen-soma-angulos-faces': {
    modulo: 'poliedros', titulo: 'Soma dos ângulos das faces', categoria: 'calculo', dificuldade: 3,
    gen: (rng) => {
      const p = poliedroAleatorio(rng);
      const { F, A, V } = contaPoliedro(p);
      return { tipo: 'num', enunciado: `Um poliedro convexo tem $${F}$ faces e $${A}$ arestas. Qual a soma dos ângulos internos de todas as suas faces, em graus?`, resposta: 360 * (V - 2),
        solucao: `Se a face $i$ tem $n_i$ lados, a soma de seus ângulos é $(n_i - 2)180${G}$. Somando: $S = 180${G}\\left(\\sum n_i - 2F\\right) = 180${G}(2A - 2F) = 360${G}(A - F)$. Por Euler, $A - F = V - 2$. Aqui $V = 2 + ${A} - ${F} = ${V}$ e $S = 360${G}\\cdot ${V - 2} = ${360 * (V - 2)}${G}$.` };
    },
  },

  // =================== MÓDULO 11 — VOLUMES ===================
  'ge-gen-cilindro-cone': {
    modulo: 'volumes', titulo: 'Volume de cilindro e cone', categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const r = rng.int(2, 10), h = rng.int(2, 15);
      const cone = rng.chance(0.5);
      const certo = cone ? piTex(r * r * h, 3) : piTex(r * r * h);
      const fill = () => M(piTex(rng.int(4, 600), rng.pick([1, 3])));
      const { opcoes, correta } = mcOptions(rng, M(certo), [M(cone ? piTex(r * r * h) : piTex(r * r * h, 3)), M(piTex(2 * r * h)), M(piTex(r * h)), M(cone ? piTex(r * r * h, 2) : piTex(2 * r * r * h))], { fill });
      return { tipo: 'mc', enunciado: `O volume de um ${cone ? 'cone circular reto' : 'cilindro circular reto'} de raio da base $${r}$ e altura $${h}$ é:`, opcoes, correta,
        solucao: cone ? `$V = \\frac{1}{3}\\pi r^2 h = \\frac{1}{3}\\pi\\cdot ${r * r}\\cdot ${h} = ${certo}$ (um terço do cilindro de mesma base e altura).` : `$V = \\pi r^2 h = \\pi\\cdot ${r * r}\\cdot ${h} = ${certo}$ (área da base vezes altura, pelo Princípio de Cavalieri).` };
    },
  },
  'ge-gen-esfera': {
    modulo: 'volumes', titulo: 'Volume e área da esfera', categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const r = rng.int(1, 12);
      const vol = rng.chance(0.5);
      const certo = vol ? piTex(4 * r ** 3, 3) : piTex(4 * r * r);
      const fill = () => M(piTex(rng.int(4, 900), rng.pick([1, 3])));
      const { opcoes, correta } = mcOptions(rng, M(certo), [M(vol ? piTex(4 * r * r) : piTex(4 * r ** 3, 3)), M(piTex(r ** 3)), M(piTex(2 * r * r)), M(piTex(4 * r ** 3)), M(piTex(4 * r * r, 3))], { fill });
      return { tipo: 'mc', enunciado: `${vol ? 'O volume' : 'A área da superfície'} de uma esfera de raio $${r}$ é:`, opcoes, correta,
        solucao: vol ? `$V = \\frac{4}{3}\\pi r^3 = \\frac{4}{3}\\pi\\cdot ${r ** 3} = ${certo}$.` : `$S = 4\\pi r^2 = 4\\pi\\cdot ${r * r} = ${certo}$.` };
    },
  },
  'ge-gen-tronco-piramide': {
    modulo: 'volumes', titulo: 'Volume do tronco de pirâmide', categoria: 'calculo', dificuldade: 3,
    gen: (rng) => {
      const l = rng.int(1, 8), L = rng.int(l + 1, 12);
      const s = L * L + L * l + l * l;
      const hs = []; for (let h = 1; h <= 15; h++) if ((s * h) % 3 === 0) hs.push(h);
      const h = rng.pick(hs);
      return { tipo: 'num', enunciado: `Um tronco de pirâmide regular quadrangular tem bases de lados $${L}$ e $${l}$ e altura $${h}$. Qual o seu volume?`, resposta: (s * h) / 3,
        solucao: `$V = \\frac{h}{3}\\left(B + b + \\sqrt{Bb}\\right)$, com $B = ${L * L}$, $b = ${l * l}$ e $\\sqrt{Bb} = ${L * l}$. Logo $V = \\frac{${h}}{3}(${L * L} + ${l * l} + ${L * l}) = \\frac{${h}\\cdot ${s}}{3} = ${(s * h) / 3}$. (Equivale a subtrair da pirâmide inteira a pirâmide pequena, semelhante, que foi cortada.)` };
    },
  },
  'ge-gen-corte-cone': {
    modulo: 'volumes', titulo: 'Seção paralela e razão de volumes', categoria: 'conceito', dificuldade: 3,
    gen: (rng) => {
      let p, q; do { p = rng.int(1, 4); q = rng.int(p + 1, 6); } while (gcd(p, q) !== 1);
      const t = rng.int(1, 5), V = q ** 3 * t;
      const cone = rng.chance(0.5);
      const pedeTronco = rng.chance(0.5);
      const pequeno = p ** 3 * t;
      return { tipo: 'num', enunciado: `${cone ? 'Um cone' : 'Uma pirâmide'} de volume $${V}$ e altura $H$ é cortad${cone ? 'o' : 'a'} por um plano paralelo à base, a uma distância $\\frac{${p}}{${q}}H$ do vértice. Qual o volume ${pedeTronco ? 'do tronco obtido' : (cone ? 'do cone menor' : 'da pirâmide menor') + ' (que contém o vértice)'}?`, resposta: pedeTronco ? V - pequeno : pequeno,
        solucao: `O sólido menor é semelhante ao original na razão $k = \\frac{${p}}{${q}}$. Volumes vão com $k^3$: $V_{\\text{peq}} = ${V}\\cdot \\frac{${p ** 3}}{${q ** 3}} = ${pequeno}$.${pedeTronco ? ` O tronco tem $${V} - ${pequeno} = ${V - pequeno}$.` : ''}` };
    },
  },
  'ge-gen-piramide-regular': {
    modulo: 'volumes', titulo: 'Pirâmide regular quadrangular', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const [x, y, g] = triple(rng, 40);
      const [a, h] = rng.chance(0.5) ? [x, y] : [y, x];
      const L = 2 * a;
      const v = rng.int(0, 2);
      const intro = `Uma pirâmide regular de base quadrada tem aresta da base $${L}$ e altura $${h}$.`;
      const ap = `O apótema da pirâmide (altura de uma face lateral) é hipotenusa do triângulo retângulo de catetos $h = ${h}$ e metade da aresta da base, $${a}$: $g = \\sqrt{${h * h} + ${a * a}} = ${g}$.`;
      if (v === 0) return { tipo: 'num', enunciado: intro + ' Qual o seu volume?', resposta: (L * L * h) / 3, solucao: `$V = \\frac{1}{3}\\cdot ${L}^2\\cdot ${h} = \\frac{${L * L * h}}{3} = ${(L * L * h) / 3}$.` };
      if (v === 1) return { tipo: 'num', enunciado: intro + ' Qual a sua área lateral?', resposta: 2 * L * g, solucao: ap + ` Área lateral $= 4\\cdot \\frac{${L}\\cdot ${g}}{2} = ${2 * L * g}$.` };
      return { tipo: 'num', enunciado: intro + ' Qual a sua área total?', resposta: 2 * L * g + L * L, solucao: ap + ` Área lateral $= 4\\cdot \\frac{${L}\\cdot ${g}}{2} = ${2 * L * g}$; base $= ${L * L}$; total $= ${2 * L * g + L * L}$.` };
    },
  },
  'ge-gen-cubo-diagonal': {
    modulo: 'volumes', titulo: 'Cubo a partir da diagonal', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const k = rng.int(2, 12);
      if (rng.chance(0.5)) return { tipo: 'num', enunciado: `A diagonal de um cubo mede $${radTex(k, 3)}$. Qual o volume do cubo?`, resposta: k ** 3,
        solucao: `A diagonal do cubo de aresta $a$ é $a\\sqrt{3}$, logo $a = ${k}$ e $V = ${k}^3 = ${k ** 3}$.` };
      return { tipo: 'num', enunciado: `A diagonal de uma face de um cubo mede $${radTex(k, 2)}$. Qual a área total do cubo?`, resposta: 6 * k * k,
        solucao: `A diagonal da face é $a\\sqrt{2}$, logo $a = ${k}$. Área total $= 6a^2 = ${6 * k * k}$.` };
    },
  },
  'ge-gen-arquimedes': {
    modulo: 'volumes', titulo: 'Cone, esfera e cilindro de Arquimedes', categoria: 'conceito', dificuldade: 2,
    gen: (rng) => {
      const r = rng.int(1, 9);
      const fill = () => M(piTex(rng.int(2, 1500), rng.pick([1, 3])));
      if (rng.chance(0.5)) {
        const certo = piTex(4 * r ** 3, 3);
        const { opcoes, correta } = mcOptions(rng, M(certo), [M(piTex(2 * r ** 3, 3)), M(piTex(2 * r ** 3)), M(piTex(r ** 3)), M(piTex(4 * r ** 3))], { fill });
        return { tipo: 'mc', enunciado: `Uma esfera está inscrita em um cilindro equilátero (altura igual ao diâmetro da base) cujo volume é $${piTex(2 * r ** 3)}$. O volume da esfera é:`, opcoes, correta,
          solucao: `Volume do cilindro: $\\pi r^2\\cdot 2r = 2\\pi r^3 = ${piTex(2 * r ** 3)} \\Rightarrow r^3 = ${r ** 3}$. Esfera: $\\frac{4}{3}\\pi r^3 = ${certo}$ — exatamente $\\frac{2}{3}$ do cilindro (resultado de Arquimedes).` };
      }
      const certo = piTex(2 * r ** 3);
      const { opcoes, correta } = mcOptions(rng, M(certo), [M(piTex(4 * r ** 3, 3)), M(piTex(2 * r ** 3, 3)), M(piTex(6 * r ** 3)), M(piTex(4 * r ** 3))], { fill });
      return { tipo: 'mc', enunciado: `Um cone e um cilindro têm o mesmo raio da base $r$ e a mesma altura $2r$. Se o volume do cone é $${piTex(2 * r ** 3, 3)}$, o volume do cilindro é:`, opcoes, correta,
        solucao: `Cone de raio $r$ e altura $2r$: $\\frac{1}{3}\\pi r^2 (2r) = \\frac{2}{3}\\pi r^3$. Cilindro: $2\\pi r^3$ (o triplo). A esfera de raio $r$, $\\frac{4}{3}\\pi r^3$, fica no meio: cone : esfera : cilindro $= 1 : 2 : 3$. Aqui $r^3 = ${r ** 3}$ e o cilindro tem volume $${certo}$.` };
    },
  },
};

// Garante que nenhum gerador devolva null (alguns rejeitam parâmetros ruins e tentam de novo).
const out = {};
for (const [id, g] of Object.entries(GENS)) {
  out[id] = {
    ...g,
    gen: (rng) => {
      for (let i = 0; i < 200; i++) { const q = g.gen(rng); if (q) return q; }
      throw new Error('gerador ' + id + ' não encontrou parâmetros válidos');
    },
  };
}
export default out;
