import { binom, fact } from '../../lib/math.js';
import { mcOptions } from '../../lib/q.js';

// ---------- auxiliares ----------
const MOD = 'permutacoes-combinacoes';
const arr = (n, k) => { let r = 1; for (let i = 0; i < k; i++) r *= n - i; return r; };
const contaLetras = (w) => { const c = {}; for (const ch of w) c[ch] = (c[ch] || 0) + 1; return c; };
const multinom = (w) => { const c = contaLetras(w); return Math.round(Object.values(c).reduce((acc, v) => acc / fact(v), fact(w.length))); };
const denTex = (w) => { const reps = Object.entries(contaLetras(w)).filter(([, v]) => v > 1); return reps.length ? reps.map(([, v]) => v + '!').join('\\,') : '1'; };
const repsTxt = (w) => { const reps = Object.entries(contaLetras(w)).filter(([, v]) => v > 1); return reps.length ? reps.map(([l, v]) => `${l} aparece ${v} vezes`).join(', ') : 'não há letras repetidas'; };
const derang = (n) => { let a = 1, b = 0; if (n === 0) return 1; for (let k = 2; k <= n; k++) { const c = (k - 1) * (a + b); a = b; b = c; } return b; };
// derang: D0=1, D1=0, D2=1, D3=2, D4=9, D5=44, D6=265, D7=1854
const D = (n) => [1, 0, 1, 2, 9, 44, 265, 1854, 14833][n] ?? derang(n);
const fill = (rng, x) => () => Math.max(1, x + rng.intExcept(-Math.max(4, Math.round(x * 0.35)), Math.max(4, Math.round(x * 0.35)), [0]));

// ---------- geradores ----------
export const geradores = {
  'md-gen-comb-anagramas': {
    modulo: MOD,
    titulo: 'Anagramas (permutações com repetição)',
    categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const w = rng.pick(['BANANA', 'ARARA', 'MATEMATICA', 'PARALELA', 'CABANA', 'BATATA', 'ABACATE', 'CORRER', 'CASACO', 'PIPOCA', 'CANECA', 'URUBU', 'BARBARA', 'COCADA', 'MISSISSIPPI', 'ALAGOAS', 'PROFMAT', 'ESTATISTICA']);
      const fixa = rng.chance(0.5);
      if (!fixa) {
        const r = multinom(w);
        const { opcoes, correta } = mcOptions(rng, r, [fact(w.length), r * 2, Math.round(r / 2), fact(w.length - 1)], { fill: fill(rng, r) });
        return {
          tipo: 'mc',
          enunciado: `Quantos são os anagramas da palavra **${w}**?`,
          opcoes, correta,
          solucao: `A palavra tem ${w.length} letras, e ${repsTxt(w)}. Permutando as ${w.length} letras como se fossem distintas obtemos $${w.length}!$ ordenações, mas trocar entre si letras iguais não gera anagrama novo; por isso dividimos pelos fatoriais das repetições: $\\dfrac{${w.length}!}{${denTex(w)}} = ${r}$.`,
        };
      }
      const L = w[0];
      const resto = w.slice(1);
      const r = multinom(resto);
      const { opcoes, correta } = mcOptions(rng, r, [multinom(w), fact(resto.length), r * 2, Math.max(1, Math.round(r / 2))], { fill: fill(rng, r) });
      return {
        tipo: 'mc',
        enunciado: `Quantos anagramas da palavra **${w}** começam pela letra ${L}?`,
        opcoes, correta,
        solucao: `Fixando um ${L} na primeira posição, sobram as ${resto.length} letras de "${resto}" para permutar livremente, e nelas ${repsTxt(resto)}. Total: $\\dfrac{${resto.length}!}{${denTex(resto)}} = ${r}$.`,
      };
    },
  },

  'md-gen-comb-comissao': {
    modulo: MOD,
    titulo: 'Comissões com restrições (combinações)',
    categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const H = rng.int(4, 9), M = rng.int(3, 8), k = rng.int(3, 5);
      const modo = rng.pick(['exato', 'pelomenos', 'livre']);
      if (modo === 'exato') {
        const h = rng.int(1, Math.min(k - 1, H)), m = k - h;
        if (m > M) return geradores['md-gen-comb-comissao'].gen(rng);
        const r = binom(H, h) * binom(M, m);
        const { opcoes, correta } = mcOptions(rng, r, [binom(H + M, k), arr(H, h) * arr(M, m), binom(H, h) + binom(M, m), binom(H + M, h) * binom(M, m)], { fill: fill(rng, r) });
        return {
          tipo: 'mc',
          enunciado: `Um grupo tem ${H} homens e ${M} mulheres. Quantas comissões de ${k} pessoas podem ser formadas com exatamente ${h} ${h === 1 ? 'homem' : 'homens'} e ${m} ${m === 1 ? 'mulher' : 'mulheres'}?`,
          opcoes, correta,
          solucao: `A ordem dentro da comissão não importa: são combinações. Escolha os homens: $\\binom{${H}}{${h}} = ${binom(H, h)}$; **e** as mulheres: $\\binom{${M}}{${m}} = ${binom(M, m)}$. Pelo princípio multiplicativo: $${binom(H, h)} \\cdot ${binom(M, m)} = ${r}$.`,
        };
      }
      if (modo === 'pelomenos') {
        const r = binom(H + M, k) - binom(H, k);
        const { opcoes, correta } = mcOptions(rng, r, [binom(H + M, k), M * binom(H + M - 1, k - 1), binom(H, k), binom(M, 1) * binom(H, k - 1)], { fill: fill(rng, r) });
        return {
          tipo: 'mc',
          enunciado: `Um grupo tem ${H} homens e ${M} mulheres. Quantas comissões de ${k} pessoas têm **pelo menos uma mulher**?`,
          opcoes, correta,
          solucao: `Use o complementar: todas as comissões menos as formadas só por homens. $\\binom{${H + M}}{${k}} - \\binom{${H}}{${k}} = ${binom(H + M, k)} - ${binom(H, k)} = ${r}$.\n\nCuidado: "escolho uma mulher ($${M}$ modos) e completo com quaisquer $${k - 1}$ pessoas" conta a mesma comissão várias vezes (dupla contagem).`,
        };
      }
      const n = H + M;
      const r = binom(n, k);
      return {
        tipo: 'num',
        enunciado: `De quantas maneiras podemos escolher ${k} pessoas, sem distinção de cargos, em um grupo de ${n} pessoas?`,
        resposta: r,
        solucao: `Sem cargos, a ordem não importa: $\\binom{${n}}{${k}} = \\dfrac{${n}!}{${k}!\\,${n - k}!} = ${r}$.`,
      };
    },
  },

  'md-gen-comb-solucoes': {
    modulo: MOD,
    titulo: 'Soluções inteiras de x₁ + … + xₖ = n (bolas e barras)',
    categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const k = rng.int(3, 5);
      const modo = rng.pick(['naoneg', 'pos', 'minimos']);
      const vars = Array.from({ length: k }, (_, i) => `x_${i + 1}`).join(' + ');
      let mins;
      if (modo === 'naoneg') mins = Array(k).fill(0);
      else if (modo === 'pos') mins = Array(k).fill(1);
      else mins = Array.from({ length: k }, () => rng.int(0, 2));
      const s = mins.reduce((a, b) => a + b, 0);
      const n = s + rng.int(3, 10);
      const m = n - s;
      const r = binom(m + k - 1, k - 1);
      const cond = modo === 'naoneg' ? 'inteiras não negativas' : modo === 'pos' ? 'inteiras positivas' : 'inteiras com ' + mins.map((v, i) => `$x_${i + 1} \\ge ${v}$`).join(', ');
      const subst = modo === 'naoneg' ? '' : `Faça a mudança $y_i = x_i - (\\text{mínimo de } x_i)$, de modo que $y_i \\ge 0$. A equação vira $y_1 + \\cdots + y_${k} = ${n} - ${s} = ${m}$. `;
      const { opcoes, correta } = mcOptions(rng, r, [binom(n + k - 1, k - 1), binom(m + k - 1, k), binom(m + k, k - 1), binom(n - 1, k - 1), binom(n, k)], { fill: fill(rng, r) });
      return {
        tipo: 'mc',
        enunciado: `Quantas são as soluções ${cond} da equação $${vars} = ${n}$?`,
        opcoes, correta,
        solucao: `${subst}Pelas bolas e barras, as soluções não negativas de $y_1 + \\cdots + y_${k} = ${m}$ correspondem a fileiras com $${m}$ bolas e $${k - 1}$ barras: $\\binom{${m + k - 1}}{${k - 1}} = ${r}$.`,
      };
    },
  },

  'md-gen-comb-circular': {
    modulo: MOD,
    titulo: 'Permutações circulares (mesa redonda)',
    categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const n = rng.int(5, 9);
      const modo = rng.pick(['livre', 'juntas', 'separadas']);
      const r = modo === 'livre' ? fact(n - 1) : modo === 'juntas' ? 2 * fact(n - 2) : fact(n - 1) - 2 * fact(n - 2);
      const enun = {
        livre: `De quantos modos ${n} pessoas podem sentar-se em torno de uma mesa redonda? (Disposições que diferem só por rotação são consideradas iguais.)`,
        juntas: `De quantos modos ${n} pessoas, entre elas Ana e Bia, podem sentar-se em torno de uma mesa redonda de modo que Ana e Bia fiquem **lado a lado**? (Rotações são consideradas iguais.)`,
        separadas: `De quantos modos ${n} pessoas, entre elas Ana e Bia, podem sentar-se em torno de uma mesa redonda de modo que Ana e Bia **não** fiquem lado a lado? (Rotações são consideradas iguais.)`,
      }[modo];
      const sol = {
        livre: `Fixe uma pessoa num lugar (isso elimina as rotações) e arrume as outras $${n - 1}$ em fila a partir dela: $(${n}-1)! = ${n - 1}! = ${r}$.`,
        juntas: `Cole Ana e Bia num bloco: agora há $${n - 1}$ "objetos" na roda, que se arrumam de $(${n - 1}-1)! = ${n - 2}! = ${fact(n - 2)}$ modos. Dentro do bloco, Ana e Bia trocam de lugar: $\\times 2$. Total $2 \\cdot ${fact(n - 2)} = ${r}$.`,
        separadas: `Complementar: total $${n - 1}! = ${fact(n - 1)}$ menos as disposições com as duas juntas, $2 \\cdot ${n - 2}! = ${2 * fact(n - 2)}$. Resposta: $${fact(n - 1)} - ${2 * fact(n - 2)} = ${r}$.`,
      }[modo];
      const { opcoes, correta } = mcOptions(rng, r, [fact(n), fact(n - 1), 2 * fact(n - 2), fact(n - 1) - fact(n - 2), fact(n - 2), fact(n) / 2], { fill: fill(rng, r) });
      return { tipo: 'mc', enunciado: enun, opcoes, correta, solucao: sol };
    },
  },

  'md-gen-comb-desarranjos': {
    modulo: MOD,
    titulo: 'Desarranjos e pontos fixos',
    categoria: 'calculo', dificuldade: 3,
    gen: (rng) => {
      const n = rng.int(4, 8), m = rng.int(0, Math.min(3, n - 2));
      const r = binom(n, m) * D(n - m);
      const enun = m === 0
        ? `${n} pessoas deixam seus guarda-chuvas na entrada de uma festa e, na saída, cada uma pega um guarda-chuva ao acaso. De quantas maneiras isso pode acontecer de modo que **ninguém** pegue o próprio guarda-chuva?`
        : `${n} cartas, cada uma com seu envelope endereçado, são colocadas ao acaso nos ${n} envelopes (uma por envelope). De quantas maneiras **exatamente ${m}** ${m === 1 ? 'carta fica' : 'cartas ficam'} no envelope correto?`;
      const sol = m === 0
        ? `Queremos o número de permutações caóticas (desarranjos) de ${n} objetos. Pela recorrência $D_n = (n-1)(D_{n-1} + D_{n-2})$, com $D_1 = 0$ e $D_2 = 1$: $D_3 = 2$, $D_4 = 9$, $D_5 = 44$, $D_6 = 265$, $D_7 = 1854$, $D_8 = 14833$. Resposta: $D_${n} = ${r}$.`
        : `Escolha quais ${m} cartas ficam certas: $\\binom{${n}}{${m}} = ${binom(n, m)}$ modos. As outras $${n - m}$ devem ficar **todas** erradas: $D_${n - m} = ${D(n - m)}$ modos (desarranjo). Total: $${binom(n, m)} \\cdot ${D(n - m)} = ${r}$.`;
      const { opcoes, correta } = mcOptions(rng, r, [D(n), fact(n - m), binom(n, m) * fact(n - m), binom(n, m) * D(n - m - 1), Math.round(fact(n) / Math.E)], { fill: fill(rng, r) });
      return { tipo: 'mc', enunciado: enun, opcoes, correta, solucao: sol };
    },
  },

  'md-gen-comb-grade': {
    modulo: MOD,
    titulo: 'Caminhos mínimos em uma grade',
    categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const a = rng.int(3, 7), b = rng.int(2, 5);
      const passa = rng.chance(0.5);
      if (!passa) {
        const r = binom(a + b, a);
        return {
          tipo: 'num',
          enunciado: `Numa grade quadriculada, uma formiga vai do ponto $(0,0)$ ao ponto $(${a},${b})$ andando apenas uma unidade para a direita ou uma unidade para cima de cada vez. Quantos caminhos diferentes ela pode fazer?`,
          resposta: r,
          solucao: `Todo caminho tem $${a}$ passos D (direita) e $${b}$ passos C (cima), total $${a + b}$ passos. Um caminho é uma palavra com $${a}$ letras D e $${b}$ letras C; basta escolher as posições dos C: $\\binom{${a + b}}{${b}} = ${r}$.`,
        };
      }
      const c = rng.int(1, a - 1), d = rng.int(1, b - 1);
      const r1 = binom(c + d, c), r2 = binom(a - c + b - d, a - c), r = r1 * r2;
      return {
        tipo: 'num',
        enunciado: `Numa grade quadriculada, quantos caminhos mínimos (só para a direita ou para cima) vão de $(0,0)$ a $(${a},${b})$ **passando pelo ponto** $(${c},${d})$?`,
        resposta: r,
        solucao: `Divida em duas etapas. De $(0,0)$ a $(${c},${d})$: $\\binom{${c + d}}{${c}} = ${r1}$. De $(${c},${d})$ a $(${a},${b})$: são $${a - c}$ passos D e $${b - d}$ passos C, logo $\\binom{${a - c + b - d}}{${a - c}} = ${r2}$. Princípio multiplicativo: $${r1} \\cdot ${r2} = ${r}$.`,
      };
    },
  },
};

// ---------- banco estilo ENQ (questões inéditas) ----------
export const enq = [
  {
    id: 'md-enq-comb-01', modulo: MOD, tipo: 'mc', categoria: 'calculo', dificuldade: 1, valor: 1,
    enunciado: 'Quantos anagramas da palavra PROFMAT apresentam as vogais O e A juntas (em qualquer ordem)?',
    opcoes: ['$720$', '$1440$', '$2520$', '$5040$', '$240$'], correta: 1,
    solucao: String.raw`As $7$ letras de PROFMAT são distintas. Cole O e A num bloco: passam a ser $6$ objetos (P, R, F, M, T e o bloco), que se permutam de $6! = 720$ modos. Dentro do bloco: OA ou AO, $\times 2$. Total $1440$.`,
  },
  {
    id: 'md-enq-comb-02', modulo: MOD, tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: String.raw`Quantas são as soluções inteiras da equação $x + y + z = 15$ com $x \ge 2$, $y \ge 1$ e $z \ge 0$?`,
    opcoes: ['$78$', '$91$', '$105$', '$120$', '$136$'], correta: 1,
    solucao: String.raw`Faça $a = x - 2 \ge 0$, $b = y - 1 \ge 0$, $c = z \ge 0$. Então $a + b + c = 12$, cujas soluções não negativas são $\binom{12 + 2}{2} = \binom{14}{2} = 91$.`,
  },
  {
    id: 'md-enq-comb-03', modulo: MOD, tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: 'Oito pessoas, entre elas Ana e Beto, vão sentar-se em volta de uma mesa circular. Considerando iguais as disposições que diferem apenas por rotação, em quantas Ana e Beto **não** ficam lado a lado?',
    opcoes: ['$1440$', '$2880$', '$3600$', '$4320$', '$5040$'], correta: 2,
    solucao: String.raw`Total de disposições circulares: $(8-1)! = 5040$. Com Ana e Beto juntos: bloco + $6$ pessoas $= 7$ objetos na roda: $6! = 720$, vezes $2$ (ordem no bloco): $1440$. Resposta: $5040 - 1440 = 3600$.`,
  },
  {
    id: 'md-enq-comb-04', modulo: MOD, tipo: 'mc', categoria: 'calculo', dificuldade: 3, valor: 1,
    enunciado: String.raw`Quantas permutações $(a_1, a_2, \dots, a_6)$ dos números $1, 2, \dots, 6$ têm **exatamente dois** pontos fixos (isto é, exatamente dois índices $i$ com $a_i = i$)?`,
    opcoes: ['$90$', '$120$', '$135$', '$144$', '$265$'], correta: 2,
    solucao: String.raw`Escolha os dois pontos fixos: $\binom{6}{2} = 15$. Os outros $4$ números devem formar um desarranjo: $D_4 = 9$. Total $15 \cdot 9 = 135$.`,
  },
  {
    id: 'md-enq-comb-05', modulo: MOD, tipo: 'aberta', categoria: 'calculo', dificuldade: 2, valor: 1.25,
    enunciado: String.raw`Numa grade quadriculada, considere os caminhos que vão de $O = (0,0)$ a $B = (6,4)$ dando apenas passos unitários para a direita ou para cima.`,
    itens: [
      { enunciado: '(a) Quantos são esses caminhos?', valor: 0.25, solucao: String.raw`Cada caminho tem $6$ passos D e $4$ passos C; escolhemos as posições dos C entre os $10$ passos: $\binom{10}{4} = 210$.` },
      { enunciado: String.raw`(b) Quantos passam pelo ponto $P = (3,2)$?`, valor: 0.5, solucao: String.raw`De $O$ a $P$: $\binom{5}{2} = 10$. De $P$ a $B$: $3$ D e $2$ C, $\binom{5}{2} = 10$. Total $10 \cdot 10 = 100$.` },
      { enunciado: String.raw`(c) Quantos **não** usam o segmento que liga $(3,2)$ a $(4,2)$?`, valor: 0.5, solucao: String.raw`Caminhos que usam o segmento: de $O$ a $(3,2)$: $10$; o passo obrigatório $(3,2) \to (4,2)$; de $(4,2)$ a $(6,4)$: $\binom{4}{2} = 6$. São $60$. Pelo complementar: $210 - 60 = 150$.` },
    ],
    rubrica: ['0,25: (a) modela o caminho como sequência de D e C e obtém 210.', '0,25: (b) divide em duas etapas.', '0,25: (b) conclui 100.', '0,25: (c) conta os 60 caminhos que usam o segmento.', '0,25: (c) conclui 150 pelo complementar.'],
    solucao: 'Caminhos mínimos em grade são anagramas de D...DC...C; restrições viram etapas (multiplicação) ou complementos.',
  },
  {
    id: 'md-enq-comb-06', modulo: MOD, tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
    enunciado: String.raw`Seja $D_n$ o número de permutações caóticas (sem pontos fixos) de $\{1, \dots, n\}$. Sabe-se que $D_1 = 0$, $D_2 = 1$ e $D_n = (n-1)(D_{n-1} + D_{n-2})$ para $n \ge 3$.`,
    itens: [
      { enunciado: String.raw`(a) Calcule $D_4$ e $D_5$.`, valor: 0.25, solucao: String.raw`$D_3 = 2(1 + 0) = 2$; $D_4 = 3(2 + 1) = 9$; $D_5 = 4(9 + 2) = 44$.` },
      { enunciado: String.raw`(b) Quantas permutações de $\{1, \dots, 7\}$ têm exatamente $3$ pontos fixos?`, valor: 0.5, solucao: String.raw`Escolhem-se os $3$ pontos fixos: $\binom{7}{3} = 35$; os $4$ restantes formam um desarranjo: $D_4 = 9$. Total $315$.` },
      { enunciado: String.raw`(c) Prove que $D_n - nD_{n-1} = (-1)^n$ para todo $n \ge 2$.`, valor: 0.5, solucao: String.raw`Da recorrência, $D_n = (n-1)D_{n-1} + (n-1)D_{n-2}$, logo
$$D_n - nD_{n-1} = -D_{n-1} + (n-1)D_{n-2} = -\left[D_{n-1} - (n-1)D_{n-2}\right].$$
Seja $E_n = D_n - nD_{n-1}$. Mostramos que $E_n = -E_{n-1}$ para $n \ge 3$. Como $E_2 = D_2 - 2D_1 = 1 = (-1)^2$, por indução $E_n = (-1)^{n-2} E_2 = (-1)^n$.` },
    ],
    rubrica: ['0,25: (a) calcula $D_4 = 9$ e $D_5 = 44$.', '0,25: (b) reconhece a escolha dos pontos fixos via combinação.', '0,25: (b) conclui 315.', '0,25: (c) reescreve a recorrência como $E_n = -E_{n-1}$.', '0,25: (c) verifica a base e conclui por indução.'],
    solucao: 'Desarranjos: recorrência, uso em contagem com pontos fixos e uma identidade provada por indução.',
  },
];

// ---------- figura ----------
const figGrade = (() => {
  const W = 6, H = 4, s = 50, ox = 30, oy = 220;
  let g = '';
  for (let i = 0; i <= W; i++) g += `<line x1="${ox + i * s}" y1="${oy}" x2="${ox + i * s}" y2="${oy - H * s}" stroke="currentColor" stroke-width="1" opacity="0.35"/>`;
  for (let j = 0; j <= H; j++) g += `<line x1="${ox}" y1="${oy - j * s}" x2="${ox + W * s}" y2="${oy - j * s}" stroke="currentColor" stroke-width="1" opacity="0.35"/>`;
  const caminho = 'DDCDCDDCDC';
  let x = 0, y = 0, d = `M${ox} ${oy}`;
  for (const p of caminho) { if (p === 'D') x++; else y++; d += ` L${ox + x * s} ${oy - y * s}`; }
  return `<svg viewBox="0 0 420 250" xmlns="http://www.w3.org/2000/svg">${g}<path d="${d}" fill="none" stroke="var(--accent)" stroke-width="4" stroke-linejoin="round"/><circle cx="${ox}" cy="${oy}" r="6" fill="var(--ink)"/><circle cx="${ox + W * s}" cy="${oy - H * s}" r="6" fill="var(--accent-2)"/><text x="${ox - 6}" y="${oy + 22}" fill="currentColor" font-size="14">O(0,0)</text><text x="${ox + W * s - 30}" y="${oy - H * s - 10}" fill="currentColor" font-size="14">B(6,4)</text><text x="${ox + 60}" y="245" fill="var(--ink-2)" font-size="13">caminho: D D C D C D D C D C</text></svg>`;
})();

// ---------- módulo ----------
export default {
  id: MOD,
  titulo: 'Permutações, arranjos e combinações',
  nivel: 2,
  duracao: 60,
  resumo: 'As ferramentas clássicas da contagem: quando a ordem importa, quando não importa, quando há repetição, rodas, bolas e barras e desarranjos.',
  objetivos: [
    'Calcular permutações, arranjos e combinações e saber quando usar cada um.',
    'Contar anagramas com letras repetidas (permutações com repetição).',
    'Resolver problemas de mesa redonda (permutações circulares).',
    'Contar soluções inteiras de equações com bolas e barras (combinações completas).',
    'Aplicar os lemas de Kaplansky (escolhas sem elementos consecutivos).',
    'Contar desarranjos e permutações com número prescrito de pontos fixos.',
    'Contar caminhos em grades e divisões em grupos.',
  ],
  secoes: [
    {
      tipo: 'texto', titulo: 'Do princípio multiplicativo às fórmulas',
      md: String.raw`No módulo anterior, vimos que quase tudo se conta com "soma" e "produto". Neste módulo vamos dar **nome** às situações que aparecem o tempo todo, para não reinventar a roda a cada problema:

- **Permutação:** arrumar **todos** os objetos em fila.
- **Arranjo:** escolher **alguns** objetos e arrumá-los em fila (a **ordem importa**).
- **Combinação:** escolher alguns objetos **sem** se importar com a ordem.

Depois vêm as variações: letras repetidas (anagramas), objetos em roda, escolhas com repetição (bolas e barras) e permutações em que ninguém fica no seu lugar (desarranjos).

**Atenção:** as fórmulas são atalhos. Em toda prova do ENQ, o que vale é a **justificativa**, e ela quase sempre volta ao princípio multiplicativo.`,
    },
    {
      tipo: 'definicao', titulo: 'Fatorial e permutação simples',
      md: String.raw`Para $n \ge 1$, o **fatorial** de $n$ é $n! = n \cdot (n-1) \cdots 2 \cdot 1$. Convenciona-se $0! = 1$.

Uma **permutação simples** de $n$ objetos distintos é qualquer ordenação (fila) desses objetos. O número delas é
$$P_n = n!.$$

Exemplo: as filas com Ana, Bia e Caio são $ABC, ACB, BAC, BCA, CAB, CBA$: $3! = 6$.`,
    },
    {
      tipo: 'teorema', titulo: 'Número de permutações',
      md: String.raw`O número de maneiras de ordenar $n$ objetos distintos é $n!$.`,
      prova: String.raw`Há $n$ lugares na fila. O 1º lugar pode ser ocupado por qualquer um dos $n$ objetos. Escolhido esse, o 2º lugar tem $n - 1$ candidatos, o 3º tem $n - 2$, e assim por diante, até o último lugar, que tem $1$ candidato. Pelo princípio multiplicativo, o total é $n(n-1)\cdots 1 = n!$. $\blacksquare$

*Por que $0! = 1$?* Há exatamente uma maneira de arrumar zero objetos: não fazer nada. Além disso, a convenção faz as fórmulas abaixo funcionarem nos casos extremos (como $\binom{n}{0} = 1$).`,
    },
    {
      tipo: 'definicao', titulo: 'Arranjos simples',
      md: String.raw`Um **arranjo** de $n$ objetos tomados $k$ a $k$ é uma sequência ordenada de $k$ objetos distintos escolhidos entre os $n$. O número deles é
$$A_{n,k} = n(n-1)\cdots(n-k+1) = \frac{n!}{(n-k)!}.$$

Exemplo: num pódio (ouro, prata, bronze) com $8$ corredores: $8 \cdot 7 \cdot 6 = 336$. A ordem importa: Ana-ouro/Bia-prata é diferente de Bia-ouro/Ana-prata.`,
    },
    {
      tipo: 'quiz',
      pergunta: 'Uma senha é formada por 3 letras distintas escolhidas entre A, B, C, D, E, F. Quantas senhas existem?',
      opcoes: ['$20$', '$120$', '$216$', '$720$'], correta: 1,
      explicacao: String.raw`A ordem importa (ABC é diferente de CBA) e não há repetição: arranjo $A_{6,3} = 6 \cdot 5 \cdot 4 = 120$.`,
    },
    {
      tipo: 'definicao', titulo: 'Combinações simples',
      md: String.raw`Uma **combinação** de $n$ objetos tomados $k$ a $k$ é um **subconjunto** com $k$ elementos de um conjunto com $n$ elementos (a ordem **não** importa). O número delas é indicado por $\binom{n}{k}$ (lê-se "$n$ escolhe $k$") ou $C_{n,k}$.`,
    },
    {
      tipo: 'teorema', titulo: 'Fórmula das combinações',
      md: String.raw`Para $0 \le k \le n$,
$$\binom{n}{k} = \frac{n!}{k!\,(n-k)!}.$$`,
      prova: String.raw`Vamos contar os **arranjos** $A_{n,k}$ de duas maneiras.

**1ª maneira:** já sabemos que $A_{n,k} = \dfrac{n!}{(n-k)!}$.

**2ª maneira:** para formar um arranjo, primeiro **escolha** quais $k$ objetos serão usados ($\binom{n}{k}$ modos) e depois **ordene** esses $k$ objetos ($k!$ modos). Pelo princípio multiplicativo, $A_{n,k} = \binom{n}{k} \cdot k!$.

Igualando: $\binom{n}{k} \cdot k! = \dfrac{n!}{(n-k)!}$, logo $\binom{n}{k} = \dfrac{n!}{k!(n-k)!}$. $\blacksquare$

**A ideia por trás:** cada combinação "aparece" $k!$ vezes na lista de arranjos (uma vez para cada ordenação). Por isso dividimos por $k!$. Essa técnica, **contar de dois modos**, é uma das mais poderosas de toda a combinatória.`,
    },
    { tipo: 'widget', widget: 'ArranjoVsCombinacao', props: { n: 5, k: 3 } },
    {
      tipo: 'exemplo', titulo: 'Exemplo 1 — comissões',
      md: String.raw`Um departamento tem $6$ homens e $5$ mulheres. (a) Quantas comissões de $5$ pessoas podem ser formadas? (b) Quantas com exatamente $3$ homens e $2$ mulheres? (c) Quantas com pelo menos uma mulher?`,
      solucao: String.raw`**(a)** Comissão não tem ordem: $\binom{11}{5} = 462$.

**(b)** Escolha os homens **e** as mulheres: $\binom{6}{3} \cdot \binom{5}{2} = 20 \cdot 10 = 200$.

**(c)** Complementar: todas menos as só de homens: $\binom{11}{5} - \binom{6}{5} = 462 - 6 = 456$.

*Erro clássico em (c):* "escolho uma mulher ($5$ modos) e completo com $4$ quaisquer entre as $10$ restantes ($\binom{10}{4} = 210$)": dá $1050$, muito mais do que o total $462$! Uma comissão com $2$ mulheres é contada duas vezes (uma para cada mulher "escolhida primeiro").`,
    },
    {
      tipo: 'teorema', titulo: 'Combinações complementares',
      md: String.raw`$$\binom{n}{k} = \binom{n}{n-k}.$$`,
      prova: String.raw`**Prova algébrica:** troque $k$ por $n-k$ na fórmula: $\dfrac{n!}{(n-k)!\,(n-(n-k))!} = \dfrac{n!}{(n-k)!\,k!}$.

**Prova combinatória (mais bonita):** escolher os $k$ elementos que **entram** num subconjunto é o mesmo que escolher os $n - k$ que **ficam de fora**. A função que leva cada subconjunto $S$ ao seu complementar é uma bijeção entre subconjuntos de $k$ e de $n-k$ elementos. Logo as duas quantidades são iguais. $\blacksquare$`,
    },
    {
      tipo: 'atencao',
      md: String.raw`**A ordem importa?** Faça o teste: troque a ordem de dois elementos escolhidos. Se o resultado for **outro objeto** (outra senha, outro pódio, outra fila), use arranjo/permutação. Se for **o mesmo objeto** (mesma comissão, mesmo conjunto de números da loteria, mesma salada de frutas), use combinação.`,
    },
    {
      tipo: 'quiz',
      pergunta: 'Quantas diagonais tem um polígono convexo de 10 lados?',
      opcoes: ['$45$', '$35$', '$90$', '$40$'], correta: 1,
      explicacao: String.raw`Cada par de vértices determina um segmento: $\binom{10}{2} = 45$. Desses, $10$ são lados. Diagonais: $45 - 10 = 35$. (Em geral, $\frac{n(n-3)}{2}$.)`,
    },
    {
      tipo: 'teorema', titulo: 'Permutações com repetição (anagramas)',
      md: String.raw`O número de filas que podem ser formadas com $n$ objetos, dos quais $n_1$ são iguais entre si de um tipo, $n_2$ de outro tipo, ..., $n_r$ do último tipo ($n_1 + \cdots + n_r = n$), é
$$P_n^{n_1, n_2, \dots, n_r} = \frac{n!}{n_1!\, n_2! \cdots n_r!}.$$

Exemplo: BANANA tem $6$ letras, com A três vezes e N duas vezes: $\dfrac{6!}{3!\,2!} = 60$ anagramas.`,
      prova: String.raw`**Prova pelas posições.** Temos $n$ casas vazias. Escolha as $n_1$ casas do primeiro tipo: $\binom{n}{n_1}$ modos. Das $n - n_1$ que sobraram, escolha as $n_2$ do segundo tipo: $\binom{n - n_1}{n_2}$. E assim por diante. Pelo princípio multiplicativo,
$$\binom{n}{n_1}\binom{n-n_1}{n_2}\cdots = \frac{n!}{n_1!\,(n-n_1)!} \cdot \frac{(n-n_1)!}{n_2!\,(n-n_1-n_2)!} \cdots = \frac{n!}{n_1!\,n_2!\cdots n_r!},$$
pois os fatoriais intermediários se cancelam em cadeia (o último fator é $\frac{n_r!}{n_r!\,0!}$).

**Prova pela divisão.** Pinte as letras iguais de cores diferentes, tornando-as distintas: há $n!$ filas. Cada anagrama "verdadeiro" corresponde a exatamente $n_1!\,n_2!\cdots n_r!$ filas coloridas (as reordenações das cópias de cada letra). Logo dividimos. $\blacksquare$`,
    },
    { tipo: 'widget', widget: 'Anagramas', props: { palavra: 'BANANA' } },
    {
      tipo: 'exemplo', titulo: 'Exemplo 2 — anagramas com restrições',
      md: String.raw`(a) Quantos anagramas tem MATEMATICA? (b) Quantos anagramas de CASTELO começam e terminam com vogal?`,
      solucao: String.raw`**(a)** $10$ letras: M (2), A (3), T (2), E, I, C (1 cada). Total: $\dfrac{10!}{2!\,3!\,2!} = \dfrac{3628800}{24} = 151200$.

**(b)** CASTELO tem $7$ letras distintas, com vogais A, E, O. Comece pelas casas restritas: a primeira recebe uma vogal ($3$ modos), a última outra vogal ($2$ modos). As $5$ letras restantes se permutam no meio: $5! = 120$. Total $3 \cdot 2 \cdot 120 = 720$.`,
    },
    {
      tipo: 'exemplo', titulo: 'Exemplo 3 — caminhos em uma grade',
      md: String.raw`Uma formiga vai de $O = (0,0)$ a $B = (6,4)$ andando apenas para a direita (D) ou para cima (C), uma unidade por vez. Quantos caminhos ela pode fazer? Quantos passam por $(2,2)$?`,
      solucao: String.raw`Todo caminho tem exatamente $6$ D e $4$ C. Reciprocamente, toda sequência com $6$ D e $4$ C descreve um caminho. Logo os caminhos são os **anagramas** de DDDDDDCCCC: $\dfrac{10!}{6!\,4!} = \binom{10}{4} = 210$.

Passando por $(2,2)$: de $O$ a $(2,2)$ há $\binom{4}{2} = 6$ caminhos; de $(2,2)$ a $(6,4)$, são $4$ D e $2$ C: $\binom{6}{2} = 15$. Total $6 \cdot 15 = 90$.`,
    },
    { tipo: 'figura', svg: figGrade, legenda: 'Um caminho mínimo de O a B é uma palavra com 6 letras D e 4 letras C. Há C(10,4) = 210 caminhos.' },
    {
      tipo: 'teorema', titulo: 'Permutações circulares',
      md: String.raw`O número de modos de dispor $n$ objetos distintos em círculo, considerando iguais as disposições que coincidem por **rotação**, é
$$(PC)_n = (n-1)!.$$`,
      prova: String.raw`**Contando de dois modos.** Cada disposição circular gera exatamente $n$ filas: basta "cortar" o círculo em um dos $n$ pontos e ler no sentido horário. E cada fila vem de exatamente uma disposição circular. Então $n \cdot (PC)_n = n!$, e $(PC)_n = (n-1)!$.

**Alternativa:** fixe um objeto em um lugar (isso "mata" as rotações). Os outros $n-1$ são arrumados em fila a partir dele: $(n-1)!$. $\blacksquare$

*Colares e pulseiras* (que podem ser virados) identificam também as **reflexões**; para $n \ge 3$ o número cai para $\frac{(n-1)!}{2}$.`,
    },
    {
      tipo: 'exemplo', titulo: 'Exemplo 4 — mesa redonda com casal',
      md: String.raw`Sete pessoas, entre elas um casal, vão sentar-se a uma mesa redonda. Em quantas disposições o casal fica junto? E separado?`,
      solucao: String.raw`**Juntos:** cole o casal num bloco. Agora são $6$ "objetos" na roda: $(6-1)! = 120$. O casal pode trocar de lugar dentro do bloco: $\times 2$. Total $240$.

**Separados:** complementar: $(7-1)! - 240 = 720 - 240 = 480$.`,
    },
    {
      tipo: 'teorema', titulo: 'Combinações completas (com repetição) e bolas e barras',
      md: String.raw`O número de soluções em **inteiros não negativos** de
$$x_1 + x_2 + \cdots + x_k = n$$
é
$$CR_{k,n} = \binom{n + k - 1}{k - 1} = \binom{n+k-1}{n}.$$
Equivalentemente: é o número de modos de escolher $n$ objetos entre $k$ tipos, **podendo repetir** tipos (comprar $n$ sorvetes entre $k$ sabores).`,
      prova: String.raw`Represente uma solução por uma fileira de $n$ bolas ($\bullet$) e $k-1$ barras ($|$): o número de bolas antes da 1ª barra é $x_1$, entre a 1ª e a 2ª barra é $x_2$, ..., depois da última barra é $x_k$. Por exemplo, com $k = 3$ e $n = 7$:
$$\bullet\bullet\,|\,\bullet\bullet\bullet\bullet\,|\,\bullet \;\longleftrightarrow\; (2, 4, 1), \qquad |\,\bullet\bullet\bullet\bullet\bullet\,|\,\bullet\bullet \;\longleftrightarrow\; (0, 5, 2).$$
Essa correspondência é uma **bijeção** entre soluções e fileiras com $n$ bolas e $k-1$ barras. Uma fileira tem $n + k - 1$ posições e fica determinada pela escolha das posições das $k-1$ barras: $\binom{n+k-1}{k-1}$. $\blacksquare$`,
    },
    { tipo: 'widget', widget: 'BolasEBarras', props: { n: 7, k: 3 } },
    {
      tipo: 'exemplo', titulo: 'Exemplo 5 — variáveis com mínimo',
      md: String.raw`(a) Quantas soluções inteiras **positivas** tem $x + y + z + w = 10$? (b) Quantas soluções inteiras com $x \ge 2$, $y \ge 1$, $z \ge 0$ tem $x + y + z = 15$?`,
      solucao: String.raw`A técnica é **trocar de variável** para cair no caso "não negativo".

**(a)** Faça $x = a + 1$, $y = b + 1$, $z = c + 1$, $w = d + 1$, com $a, b, c, d \ge 0$. Então $a + b + c + d = 6$: $\binom{6 + 3}{3} = \binom{9}{3} = 84$. (Visualmente: dê uma bola a cada variável antes de distribuir o resto.)

**(b)** $a = x - 2$, $b = y - 1$, $c = z$: $a + b + c = 12$, logo $\binom{14}{2} = 91$.`,
    },
    {
      tipo: 'quiz',
      pergunta: 'Uma sorveteria tem 4 sabores. De quantos modos posso pedir 3 bolas (a ordem das bolas não importa e posso repetir sabores)?',
      opcoes: ['$4$', '$20$', '$24$', '$64$'], correta: 1,
      explicacao: String.raw`Se $x_i$ é o número de bolas do sabor $i$: $x_1 + x_2 + x_3 + x_4 = 3$, $x_i \ge 0$. Bolas e barras: $\binom{3 + 3}{3} = 20$.`,
    },
    {
      tipo: 'teorema', titulo: 'Lemas de Kaplansky',
      md: String.raw`**1º lema.** O número de subconjuntos com $p$ elementos de $\{1, 2, \dots, n\}$ **sem números consecutivos** é
$$f(n, p) = \binom{n - p + 1}{p}.$$

**2º lema (versão circular).** Se os números $1, \dots, n$ estão dispostos em círculo (de modo que $1$ e $n$ também são "consecutivos"), o número de subconjuntos com $p$ elementos sem dois consecutivos é
$$g(n, p) = \frac{n}{n-p}\binom{n-p}{p}, \quad (n > p).$$`,
      prova: String.raw`**1º lema.** Represente um subconjunto pela sequência de $n$ sinais, $+$ na posição $i$ se $i$ foi escolhido e $-$ caso contrário. Queremos sequências com $p$ sinais $+$, $n - p$ sinais $-$ e **nenhum par de $+$ vizinhos**. Escreva primeiro os $n-p$ sinais $-$: eles criam $n - p + 1$ "espaços" (antes do primeiro, entre dois consecutivos e depois do último). Cada $+$ vai para um espaço diferente (dois $+$ no mesmo espaço ficariam vizinhos). Logo escolhemos $p$ espaços entre $n - p + 1$: $\binom{n-p+1}{p}$.

**2º lema.** Divida conforme o $1$ esteja ou não no subconjunto.
- *Contém o 1:* então $2$ e $n$ ficam de fora, e precisamos escolher $p - 1$ números não consecutivos em $\{3, \dots, n-1\}$ (uma fila de $n - 3$ números): $f(n-3, p-1) = \binom{n-p-1}{p-1}$.
- *Não contém o 1:* escolhemos $p$ números não consecutivos na fila $\{2, \dots, n\}$, de $n-1$ números: $f(n-1, p) = \binom{n-p}{p}$.

Somando e usando $\binom{n-p-1}{p-1} = \frac{p}{n-p}\binom{n-p}{p}$:
$$g(n,p) = \binom{n-p}{p}\left(\frac{p}{n-p} + 1\right) = \frac{n}{n-p}\binom{n-p}{p}. \;\blacksquare$$`,
    },
    {
      tipo: 'exemplo', titulo: 'Exemplo 6 — Kaplansky na prática',
      md: String.raw`(a) De quantos modos podemos escolher $3$ números de $\{1, \dots, 10\}$ sem que haja dois consecutivos? (b) Oito pessoas estão sentadas numa mesa redonda. De quantos modos podemos escolher $3$ delas sem que duas escolhidas sejam vizinhas?`,
      solucao: String.raw`**(a)** 1º lema com $n = 10$, $p = 3$: $\binom{10 - 3 + 1}{3} = \binom{8}{3} = 56$.

**(b)** 2º lema com $n = 8$, $p = 3$: $\frac{8}{5}\binom{5}{3} = \frac{8}{5} \cdot 10 = 16$.`,
    },
    {
      tipo: 'definicao', titulo: 'Permutações caóticas (desarranjos)',
      md: String.raw`Uma permutação de $\{1, \dots, n\}$ é **caótica** (ou um **desarranjo**) quando **nenhum** elemento fica na sua posição original: $a_i \ne i$ para todo $i$. O número delas é indicado por $D_n$.

História típica: $n$ cartas e $n$ envelopes endereçados; uma secretária distraída põe as cartas ao acaso. De quantos modos **nenhuma** carta vai para o envelope certo?

Primeiros valores: $D_1 = 0$, $D_2 = 1$ (só $21$), $D_3 = 2$ ($231$ e $312$), $D_4 = 9$, $D_5 = 44$, $D_6 = 265$.`,
    },
    {
      tipo: 'teorema', titulo: 'Recorrência e fórmula dos desarranjos',
      md: String.raw`Para $n \ge 3$,
$$D_n = (n-1)\,(D_{n-1} + D_{n-2}),$$
e, para todo $n \ge 1$,
$$D_n = n!\left(1 - \frac{1}{1!} + \frac{1}{2!} - \frac{1}{3!} + \cdots + \frac{(-1)^n}{n!}\right) = n!\sum_{k=0}^{n} \frac{(-1)^k}{k!}.$$`,
      prova: String.raw`**Recorrência.** Num desarranjo, o elemento $1$ vai para alguma posição $i \ne 1$: são $n - 1$ escolhas, e por simetria cada escolha dá o mesmo número de desarranjos. Fixe $i$ e olhe para onde vai o elemento $i$.
- **$i$ vai para a posição $1$** (troca $1 \leftrightarrow i$): os outros $n-2$ elementos devem formar um desarranjo entre si: $D_{n-2}$ modos.
- **$i$ não vai para a posição $1$:** então os $n-1$ elementos diferentes de $1$ devem ocupar as posições diferentes de $i$, com $i$ proibido na posição $1$ e cada outro $j$ proibido na posição $j$. "Fingindo" que a posição $1$ é a casa de $i$, isso é exatamente um desarranjo de $n-1$ elementos: $D_{n-1}$ modos.

Total: $D_n = (n-1)(D_{n-1} + D_{n-2})$.

**Fórmula.** Reescreva a recorrência: $D_n - nD_{n-1} = -\left(D_{n-1} - (n-1)D_{n-2}\right)$. A expressão $E_n = D_n - nD_{n-1}$ troca de sinal a cada passo e $E_2 = D_2 - 2D_1 = 1$, logo $E_n = (-1)^n$, ou seja, $D_n = nD_{n-1} + (-1)^n$. Dividindo por $n!$:
$$\frac{D_n}{n!} = \frac{D_{n-1}}{(n-1)!} + \frac{(-1)^n}{n!}.$$
Somando essas igualdades telescopicamente a partir de $\frac{D_1}{1!} = 0 = 1 - \frac{1}{1!}$, obtemos a fórmula. (No módulo 10 veremos outra prova, por inclusão-exclusão.) $\blacksquare$`,
    },
    { tipo: 'widget', widget: 'Desarranjos' },
    {
      tipo: 'dica',
      md: String.raw`**Curiosidade útil:** como $\sum_{k \ge 0} \frac{(-1)^k}{k!} = e^{-1}$, temos $D_n \approx \frac{n!}{e}$; na verdade $D_n$ é o inteiro mais próximo de $\frac{n!}{e}$ para $n \ge 1$. Logo a probabilidade de ninguém receber a própria carta é cerca de $36{,}8\%$, praticamente sem depender de $n$!

**Exatamente $m$ pontos fixos:** escolha quais ficam no lugar ($\binom{n}{m}$) e desarranje o resto ($D_{n-m}$): total $\binom{n}{m} D_{n-m}$.`,
    },
    {
      tipo: 'quiz',
      pergunta: 'Cinco amigos trocam presentes num amigo-secreto sorteado ao acaso. De quantos modos o sorteio pode sair sem que ninguém tire a si mesmo?',
      opcoes: ['$24$', '$44$', '$120$', '$53$'], correta: 1,
      explicacao: String.raw`É um desarranjo de $5$ elementos: $D_5 = 4(D_4 + D_3) = 4(9 + 2) = 44$.`,
    },
    {
      tipo: 'exemplo', titulo: 'Exemplo 7 — divisão em grupos',
      md: String.raw`(a) De quantos modos $6$ pessoas podem ser divididas em $3$ duplas? (b) E $12$ pessoas em $3$ grupos de $4$? (c) E $12$ pessoas em $3$ grupos de $4$, um para cada sala (salas $A$, $B$, $C$)?`,
      solucao: String.raw`**(c) primeiro (grupos com nome):** escolha os $4$ da sala $A$: $\binom{12}{4} = 495$; os $4$ da sala $B$ entre os $8$ restantes: $\binom{8}{4} = 70$; os outros vão para $C$. Total $495 \cdot 70 = 34650$.

**(b) grupos sem nome:** cada divisão em grupos "anônimos" foi contada $3! = 6$ vezes em (c) (uma para cada maneira de distribuir os três grupos pelas salas). Logo $\frac{34650}{6} = 5775$.

**(a)** Analogamente: $\dfrac{\binom{6}{2}\binom{4}{2}\binom{2}{2}}{3!} = \dfrac{15 \cdot 6 \cdot 1}{6} = 15$.`,
    },
    {
      tipo: 'atencao',
      md: String.raw`**Grupos de mesmo tamanho sem nome: divida pelo fatorial do número de grupos.** É o erro mais frequente em problemas de divisão em grupos. Se os grupos têm tamanhos diferentes (por exemplo, um de $2$ e um de $4$), eles já são distinguíveis pelo tamanho e **não** se divide.`,
    },
    {
      tipo: 'dica',
      md: String.raw`**Mapa mental das fórmulas:**

| Situação | Fórmula |
|---|---|
| Fila com todos, distintos | $n!$ |
| Fila com $k$ de $n$ (ordem importa) | $\frac{n!}{(n-k)!}$ |
| Escolher $k$ de $n$ (ordem não importa) | $\binom{n}{k}$ |
| Fila com repetições | $\frac{n!}{n_1!\cdots n_r!}$ |
| Roda | $(n-1)!$ |
| $n$ objetos de $k$ tipos, com repetição | $\binom{n+k-1}{k-1}$ |
| $p$ de $n$ sem consecutivos | $\binom{n-p+1}{p}$ |
| Ninguém no lugar | $D_n$ |

Mas lembre: **na dúvida, volte ao princípio multiplicativo** e pergunte "contei algum objeto mais de uma vez?".`,
    },
  ],
  pontosChave: [
    { ideia: 'Permutação de n objetos distintos: n!', termos: ['permutacao', 'n!', 'fatorial', 'fila'] },
    { ideia: 'Arranjo (ordem importa) n!/(n-k)! versus combinação (ordem não importa) dividindo por k!', termos: ['arranjo', 'ordem importa', 'combinacao', 'k!'] },
    { ideia: 'Combinação: binomial n!/(k!(n-k)!) obtida contando arranjos de dois modos', termos: ['binomial', 'n escolhe k', 'dois modos', 'subconjunto'] },
    { ideia: 'Anagramas com letras repetidas: n!/(n1!...nr!)', termos: ['anagrama', 'repeticao', 'letras iguais', 'dividir'] },
    { ideia: 'Permutação circular: (n-1)!', termos: ['circular', 'mesa redonda', '(n-1)!', 'rotacao'] },
    { ideia: 'Bolas e barras: soluções inteiras não negativas C(n+k-1,k-1)', termos: ['bolas e barras', 'solucoes inteiras', 'nao negativas', 'combinacao completa'] },
    { ideia: 'Desarranjos: D_n=(n-1)(D_{n-1}+D_{n-2}) e D_n = n! soma (-1)^k/k!', termos: ['desarranjo', 'caotica', 'ponto fixo', 'd_n'] },
    { ideia: 'Lemas de Kaplansky: escolhas sem consecutivos C(n-p+1,p)', termos: ['kaplansky', 'consecutivos', 'n-p+1'] },
  ],
  questoes: [
    {
      id: 'md-comb-q01', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: 'Quantos anagramas da palavra CASTELO começam e terminam com vogal?',
      opcoes: ['$120$', '$360$', '$720$', '$1440$', '$5040$'], correta: 2,
      solucao: String.raw`Vogais A, E, O. Primeira letra: $3$; última: $2$; meio: $5! = 120$. Total $3 \cdot 2 \cdot 120 = 720$.`,
    },
    {
      id: 'md-comb-q02', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: 'Quantos são os anagramas da palavra MATEMATICA?',
      resposta: 151200,
      solucao: String.raw`$10$ letras: M (2), A (3), T (2), E, I, C. $\dfrac{10!}{2!\,3!\,2!} = 151200$.`,
    },
    {
      id: 'md-comb-q03', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: 'De um grupo de 6 homens e 5 mulheres, quantas comissões de 5 pessoas com exatamente 3 homens e 2 mulheres podem ser formadas?',
      opcoes: ['$30$', '$200$', '$462$', '$2400$', '$120$'], correta: 1,
      solucao: String.raw`$\binom{6}{3}\binom{5}{2} = 20 \cdot 10 = 200$.`,
    },
    {
      id: 'md-comb-q04', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Quantas são as soluções inteiras positivas de $x + y + z + w = 10$?`,
      resposta: 84,
      solucao: String.raw`Com $x = a+1$ etc., $a + b + c + d = 6$ em não negativos: $\binom{9}{3} = 84$.`,
    },
    {
      id: 'md-comb-q05', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: 'De quantos modos 7 pessoas podem sentar-se em torno de uma mesa redonda de forma que duas delas, Ana e Bia, fiquem juntas? (Rotações são consideradas iguais.)',
      opcoes: ['$120$', '$240$', '$480$', '$720$', '$1440$'], correta: 1,
      solucao: String.raw`Bloco Ana-Bia + $5$ pessoas $= 6$ objetos na roda: $5! = 120$; vezes $2$ pela ordem no bloco: $240$.`,
    },
    {
      id: 'md-comb-q06', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: 'Cinco cartas são colocadas ao acaso em cinco envelopes endereçados, uma em cada. De quantos modos nenhuma carta vai para o envelope correto?',
      resposta: 44,
      solucao: String.raw`$D_5 = 4(D_4 + D_3) = 4(9 + 2) = 44$. (Ou: $5!\left(\frac{1}{2!} - \frac{1}{3!} + \frac{1}{4!} - \frac{1}{5!}\right) = 60 - 20 + 5 - 1 = 44$.)`,
    },
    {
      id: 'md-comb-q07', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Quantos caminhos mínimos (só para a direita ou para cima) ligam $(0,0)$ a $(6,4)$ passando por $(2,2)$?`,
      opcoes: ['$90$', '$120$', '$210$', '$60$', '$36$'], correta: 0,
      solucao: String.raw`$\binom{4}{2} \cdot \binom{6}{2} = 6 \cdot 15 = 90$.`,
    },
    {
      id: 'md-comb-q08', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: 'Quantas diagonais tem um polígono convexo de 10 lados?',
      opcoes: ['$35$', '$45$', '$70$', '$90$', '$20$'], correta: 0,
      solucao: String.raw`$\binom{10}{2} - 10 = 45 - 10 = 35$.`,
    },
    {
      id: 'md-comb-q09', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: 'Num grupo de 6 homens e 4 mulheres, quantas comissões de 4 pessoas têm pelo menos uma mulher?',
      resposta: 195,
      solucao: String.raw`$\binom{10}{4} - \binom{6}{4} = 210 - 15 = 195$.`,
    },
    {
      id: 'md-comb-q10', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`De quantos modos podemos escolher $4$ números distintos de $\{1, 2, \dots, 12\}$ sem que haja dois consecutivos entre os escolhidos?`,
      opcoes: ['$70$', '$126$', '$210$', '$495$', '$84$'], correta: 1,
      solucao: String.raw`1º lema de Kaplansky: $\binom{12 - 4 + 1}{4} = \binom{9}{4} = 126$.`,
    },
    {
      id: 'md-comb-q11', tipo: 'num', categoria: 'calculo', dificuldade: 3,
      enunciado: 'De quantos modos 12 pessoas podem ser divididas em 3 grupos de 4 pessoas (os grupos não têm nome)?',
      resposta: 5775,
      solucao: String.raw`Com grupos nomeados: $\binom{12}{4}\binom{8}{4}\binom{4}{4} = 495 \cdot 70 = 34650$. Sem nome, dividimos por $3! = 6$: $5775$.`,
    },
    {
      id: 'md-comb-q12', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: 'Quatro casais vão se sentar em 8 cadeiras enfileiradas. De quantos modos isso pode ser feito se cada casal deve ficar junto?',
      opcoes: ['$24$', '$96$', '$384$', '$1152$', '$40320$'], correta: 2,
      solucao: String.raw`Ordene os $4$ blocos: $4! = 24$; em cada bloco, $2$ ordens: $2^4 = 16$. Total $384$.`,
    },
    {
      id: 'md-comb-q13', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1,
      enunciado: String.raw`Prove, contando de dois modos o número de arranjos de $n$ objetos tomados $k$ a $k$, que o número de subconjuntos com $k$ elementos de um conjunto com $n$ elementos é $\binom{n}{k} = \dfrac{n!}{k!\,(n-k)!}$.`,
      solucao: String.raw`Seja $A_{n,k}$ o número de sequências de $k$ elementos distintos de um conjunto $X$ com $|X| = n$.

**Modo 1:** o 1º termo tem $n$ opções, o 2º $n-1$, ..., o $k$-ésimo $n - k + 1$. Logo $A_{n,k} = n(n-1)\cdots(n-k+1) = \frac{n!}{(n-k)!}$.

**Modo 2:** toda sequência é obtida escolhendo primeiro o conjunto de seus termos (um subconjunto de $k$ elementos, $C$ modos, onde $C$ é o número procurado) e depois ordenando esses $k$ elementos ($k!$ modos). Cada sequência é obtida exatamente uma vez assim. Logo $A_{n,k} = C \cdot k!$.

Igualando, $C \cdot k! = \frac{n!}{(n-k)!}$, ou seja, $C = \frac{n!}{k!(n-k)!}$. $\blacksquare$`,
      rubrica: ['0,25: calcula $A_{n,k} = n!/(n-k)!$ pelo princípio multiplicativo.', '0,25: decompõe cada arranjo em escolha do subconjunto e ordenação.', '0,25: justifica que cada arranjo é obtido uma única vez (ou que cada subconjunto gera $k!$ arranjos).', '0,25: iguala e conclui.'],
    },
    {
      id: 'md-comb-q14', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1,
      enunciado: String.raw`Prove que o número de soluções inteiras não negativas de $x_1 + x_2 + \cdots + x_k = n$ é $\binom{n+k-1}{k-1}$. Em seguida, determine quantas soluções inteiras tem $x_1 + x_2 + x_3 = 20$ com $x_i \ge 3$ para todo $i$.`,
      solucao: String.raw`Associe a cada solução $(x_1, \dots, x_k)$ a fileira formada por $x_1$ bolas, uma barra, $x_2$ bolas, uma barra, ..., uma barra, $x_k$ bolas. Ela tem $n$ bolas e $k - 1$ barras, num total de $n + k - 1$ símbolos.

A associação é bijetiva: dada qualquer fileira com $n$ bolas e $k-1$ barras, contando as bolas antes da 1ª barra, entre barras consecutivas e após a última obtemos uma única solução que a gera.

Fileiras são determinadas pelas posições das barras: $\binom{n + k - 1}{k - 1}$ modos. Logo esse é o número de soluções.

Aplicação: $y_i = x_i - 3 \ge 0$ dá $y_1 + y_2 + y_3 = 11$, com $\binom{13}{2} = 78$ soluções.`,
      rubrica: ['0,25: descreve a correspondência solução ↔ fileira de bolas e barras.', '0,25: justifica que a correspondência é bijetiva.', '0,25: conta as fileiras e conclui $\\binom{n+k-1}{k-1}$.', '0,25: faz a mudança de variáveis e obtém 78.'],
    },
    {
      id: 'md-comb-q15', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
      enunciado: String.raw`Seja $D_n$ o número de permutações de $\{1, \dots, n\}$ sem pontos fixos. Prove que $D_n = (n-1)(D_{n-1} + D_{n-2})$ para $n \ge 3$ e use a relação para calcular $D_6$.`,
      solucao: String.raw`Num desarranjo $\sigma$, $\sigma(1) = i$ com $i \ne 1$: há $n - 1$ valores para $i$, e (renomeando elementos) cada valor dá o mesmo número de desarranjos. Fixe $i$.

**Caso 1: $\sigma(i) = 1$.** Então $1$ e $i$ trocaram de lugar, e $\sigma$ restrita aos outros $n - 2$ elementos é um desarranjo deles: $D_{n-2}$ possibilidades.

**Caso 2: $\sigma(i) \ne 1$.** Considere os $n - 1$ elementos $\{2, \dots, n\}$ e as $n - 1$ posições $\{1, \dots, n\} \setminus \{i\}$. As restrições são: $i$ não vai para a posição $1$, e cada $j \ne i$ não vai para a posição $j$. Identificando a posição $1$ com "a posição proibida de $i$", isso é exatamente um desarranjo de $n-1$ elementos: $D_{n-1}$ possibilidades.

Os casos são disjuntos e esgotam as possibilidades, logo para cada $i$ há $D_{n-1} + D_{n-2}$ desarranjos, e $D_n = (n-1)(D_{n-1} + D_{n-2})$.

Cálculo: $D_1 = 0$, $D_2 = 1$, $D_3 = 2 \cdot 1 = 2$, $D_4 = 3 \cdot 3 = 9$, $D_5 = 4 \cdot 11 = 44$, $D_6 = 5 \cdot 53 = 265$.`,
      rubrica: ['0,25: observa as $n-1$ escolhas para a imagem de 1.', '0,25: caso da troca, obtendo $D_{n-2}$.', '0,25: caso restante, justificando a correspondência com $D_{n-1}$.', '0,25: conclui a recorrência (casos disjuntos e exaustivos).', '0,25: calcula $D_6 = 265$.'],
    },
    {
      id: 'md-comb-q16', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1,
      enunciado: String.raw`Prove, por um argumento combinatório (contagem de dois modos), que para $0 \le m \le k \le n$:
$$\binom{n}{k}\binom{k}{m} = \binom{n}{m}\binom{n-m}{k-m}.$$`,
      solucao: String.raw`Conte de quantos modos, num grupo de $n$ pessoas, formamos uma **comissão** de $k$ pessoas e, dentro dela, uma **diretoria** de $m$ pessoas.

**Modo 1:** escolha a comissão ($\binom{n}{k}$) e, dentre seus membros, a diretoria ($\binom{k}{m}$): $\binom{n}{k}\binom{k}{m}$.

**Modo 2:** escolha primeiro a diretoria entre as $n$ pessoas ($\binom{n}{m}$) e depois os $k - m$ membros restantes da comissão entre as $n - m$ pessoas que não estão na diretoria ($\binom{n-m}{k-m}$): $\binom{n}{m}\binom{n-m}{k-m}$.

Os dois modos contam o mesmo conjunto de pares (comissão, diretoria) com diretoria contida na comissão; portanto as expressões são iguais. $\blacksquare$`,
      rubrica: ['0,25: define claramente o conjunto de objetos contados (comissão com diretoria).', '0,25: primeira contagem correta.', '0,25: segunda contagem correta.', '0,25: conclui a igualdade pela contagem dupla.'],
    },
    {
      id: 'md-comb-q17', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1,
      enunciado: String.raw`(1º lema de Kaplansky) Prove que o número de subconjuntos de $\{1, 2, \dots, n\}$ com $p$ elementos e sem dois números consecutivos é $\binom{n-p+1}{p}$. Use o resultado para contar de quantos modos se pode escolher $5$ dias de um mês de $30$ dias para plantões, sem plantões em dias seguidos.`,
      solucao: String.raw`Associe a cada subconjunto a sequência de $n$ símbolos com $+$ na posição $i$ se $i$ pertence ao subconjunto e $-$ caso contrário. Os subconjuntos procurados correspondem bijetivamente às sequências com $p$ sinais $+$, $n - p$ sinais $-$ e nenhum par de $+$ adjacentes.

Para construir tais sequências, escreva os $n - p$ sinais $-$. Eles determinam $n - p + 1$ lacunas (uma antes do primeiro, uma entre cada dois consecutivos e uma após o último). Os $+$ devem ocupar lacunas **distintas** (dois $+$ na mesma lacuna seriam vizinhos), e qualquer escolha de $p$ lacunas distintas dá uma sequência válida. Logo há $\binom{n - p + 1}{p}$ sequências.

Aplicação: $n = 30$, $p = 5$: $\binom{26}{5} = 65780$.`,
      rubrica: ['0,25: traduz para sequências de $+$ e $-$.', '0,25: identifica as $n-p+1$ lacunas.', '0,25: justifica que cada $+$ ocupa lacuna distinta e conclui.', '0,25: calcula $\\binom{26}{5} = 65780$.'],
    },
  ],
  ficha: {
    definicoes: [
      { nome: 'Fatorial', md: String.raw`$n! = n(n-1)\cdots 1$, com $0! = 1$.` },
      { nome: 'Permutação simples', md: String.raw`Ordenação de $n$ objetos distintos: $P_n = n!$.` },
      { nome: 'Arranjo simples', md: String.raw`Sequência de $k$ objetos distintos entre $n$ (ordem importa): $A_{n,k} = \frac{n!}{(n-k)!}$.` },
      { nome: 'Combinação simples', md: String.raw`Subconjunto de $k$ elementos de um conjunto de $n$: $\binom{n}{k} = \frac{n!}{k!(n-k)!}$.` },
      { nome: 'Permutação com repetição', md: String.raw`Filas com $n_1, \dots, n_r$ objetos iguais de cada tipo: $\frac{n!}{n_1!\cdots n_r!}$.` },
      { nome: 'Permutação circular', md: String.raw`Disposições em roda a menos de rotação: $(n-1)!$.` },
      { nome: 'Combinação completa', md: String.raw`Escolher $n$ objetos de $k$ tipos com repetição: $CR_{k,n} = \binom{n+k-1}{n}$.` },
      { nome: 'Desarranjo', md: String.raw`Permutação sem pontos fixos ($a_i \ne i$ para todo $i$); quantidade $D_n$.` },
    ],
    resultados: [
      { tipo: 'Teorema', nome: 'Combinações', md: String.raw`$A_{n,k} = \binom{n}{k} k!$, logo $\binom{n}{k} = \frac{n!}{k!(n-k)!}$.` },
      { tipo: 'Propriedade', nome: 'Complementares', md: String.raw`$\binom{n}{k} = \binom{n}{n-k}$.` },
      { tipo: 'Teorema', nome: 'Bolas e barras', md: String.raw`Soluções de $x_1 + \cdots + x_k = n$ em inteiros $\ge 0$: $\binom{n+k-1}{k-1}$; em inteiros $\ge 1$: $\binom{n-1}{k-1}$.` },
      { tipo: 'Fórmula', nome: 'Caminhos em grade', md: String.raw`De $(0,0)$ a $(a,b)$ só com passos D e C: $\binom{a+b}{a}$.` },
      { tipo: 'Lema', nome: '1º lema de Kaplansky', md: String.raw`$p$ elementos de $\{1,\dots,n\}$ sem consecutivos: $\binom{n-p+1}{p}$.` },
      { tipo: 'Lema', nome: '2º lema de Kaplansky', md: String.raw`Em círculo: $\frac{n}{n-p}\binom{n-p}{p}$.` },
      { tipo: 'Teorema', nome: 'Desarranjos', md: String.raw`$D_n = (n-1)(D_{n-1}+D_{n-2})$, $D_n = nD_{n-1} + (-1)^n$, $D_n = n!\sum_{k=0}^n \frac{(-1)^k}{k!} \approx \frac{n!}{e}$.` },
      { tipo: 'Fórmula', nome: 'Valores de D_n', md: String.raw`$D_1..D_7$: $0, 1, 2, 9, 44, 265, 1854$.` },
      { tipo: 'Corolário', nome: 'Pontos fixos prescritos', md: String.raw`Exatamente $m$ pontos fixos: $\binom{n}{m}D_{n-m}$.` },
      { tipo: 'Fórmula', nome: 'Divisão em grupos', md: String.raw`$n = mk$ pessoas em $m$ grupos de $k$ sem nome: $\frac{n!}{(k!)^m\, m!}$.` },
    ],
    dicas: [
      'Teste "a ordem importa?" trocando dois elementos escolhidos.',
      'Elementos que devem ficar juntos: cole-os num bloco e multiplique pelas ordens internas.',
      String.raw`Variáveis com mínimo: mude de variável ($y_i = x_i - m_i$) antes das bolas e barras.`,
      'Para provar identidades com binomiais, conte o mesmo conjunto de dois modos.',
      String.raw`Caminho em grade = anagrama de D's e C's; "passa por P" = produto de duas etapas.`,
    ],
    erros: [
      'Usar arranjo em comissões (ordem não importa) ou combinação em pódios/senhas (ordem importa).',
      '"Pelo menos uma mulher" como "escolho uma mulher e completo": dupla contagem.',
      'Esquecer de dividir pelo fatorial do número de grupos quando os grupos de mesmo tamanho não têm nome.',
      String.raw`Na roda, usar $n!$ em vez de $(n-1)!$.`,
    ],
  },
};
