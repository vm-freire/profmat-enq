import { divisors } from '../../lib/math.js';
import { mcOptions } from '../../lib/q.js';

// ---------- auxiliares ----------
const MOD = 'principios-contagem';
const temDistintos = (s) => new Set(s.split('')).size === s.length;
const arr = (n, k) => { let r = 1; for (let i = 0; i < k; i++) r *= n - i; return r; };
const fill5 = (rng, x) => () => Math.max(1, x + rng.intExcept(-Math.max(3, Math.round(x * 0.4)), Math.max(3, Math.round(x * 0.4)), [0]));

// ---------- geradores ----------
export const geradores = {
  'md-gen-cont-trajes': {
    modulo: MOD,
    titulo: 'Princípio multiplicativo e aditivo (trajes)',
    categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const a = rng.int(2, 7), b = rng.int(2, 6), c = rng.int(2, 6), s = rng.int(2, 5);
      const comAditivo = rng.chance(0.5);
      if (comAditivo) {
        const total = (a + b) * c * s;
        const { opcoes, correta } = mcOptions(rng, total, [a * b * c * s, a + b + c + s, (a + b) * c + s, (a + b) * (c + s)], { fill: fill5(rng, total) });
        return {
          tipo: 'mc',
          enunciado: `Para a parte de cima, Ana pode usar uma de suas ${a} camisetas **ou** uma de suas ${b} regatas. Para a parte de baixo, tem ${c} bermudas, e ainda escolhe um entre ${s} pares de tênis. De quantas maneiras distintas ela pode se vestir (parte de cima, parte de baixo e tênis)?`,
          opcoes, correta,
          solucao: `A parte de cima é uma escolha entre **dois tipos que não se misturam** (camiseta **ou** regata): pelo princípio aditivo há $${a} + ${b} = ${a + b}$ opções. Depois, pelo princípio multiplicativo, as três etapas independentes dão $${a + b} \\cdot ${c} \\cdot ${s} = ${total}$ maneiras.`,
        };
      }
      const total = a * c * s;
      const { opcoes, correta } = mcOptions(rng, total, [a + c + s, a * c + s, a * c, a * s + c], { fill: fill5(rng, total) });
      return {
        tipo: 'mc',
        enunciado: `Pedro tem ${a} camisas, ${c} calças e ${s} pares de sapatos. Quantos trajes diferentes (camisa, calça e sapato) ele pode montar?`,
        opcoes, correta,
        solucao: `Cada traje é formado por três decisões sucessivas: camisa ($${a}$ modos), calça ($${c}$ modos) e sapato ($${s}$ modos). Pelo princípio multiplicativo: $${a} \\cdot ${c} \\cdot ${s} = ${total}$.`,
      };
    },
  },

  'md-gen-cont-algarismos': {
    modulo: MOD,
    titulo: 'Números com algarismos distintos (com restrição)',
    categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const k = rng.pick([3, 4]);
      const tipo = rng.pick(['par', 'impar', 'mult5', 'maior', 'livre']);
      const ini = 10 ** (k - 1), fim = 10 ** k;
      const lim = rng.int(2, 8) * ini; // para "maior que"
      let cont = 0;
      for (let n = ini; n < fim; n++) {
        const s = String(n);
        if (!temDistintos(s)) continue;
        if (tipo === 'par' && n % 2) continue;
        if (tipo === 'impar' && n % 2 === 0) continue;
        if (tipo === 'mult5' && n % 5) continue;
        if (tipo === 'maior' && n <= lim) continue;
        cont++;
      }
      const desc = { par: 'são pares', impar: 'são ímpares', mult5: 'são múltiplos de 5', maior: `são maiores que ${lim}`, livre: 'existem' }[tipo];
      const enun = tipo === 'livre'
        ? `Quantos números naturais de ${k} algarismos, todos distintos, existem?`
        : `Quantos números naturais de ${k} algarismos distintos ${desc}?`;
      const livre = 9 * arr(9, k - 1);
      let sol;
      if (tipo === 'livre') sol = `Comece pela casa mais restrita, a primeira: ela não pode ser $0$, logo há $9$ opções. As demais ${k - 1} casas usam os $9$ algarismos restantes sem repetição: $${arr(9, k - 1)}$ modos. Total: $9 \\cdot ${arr(9, k - 1)} = ${livre}$.`;
      else if (tipo === 'par' || tipo === 'mult5') {
        const fin = tipo === 'par' ? '2, 4, 6 ou 8' : '5';
        const nfin = tipo === 'par' ? 4 : 1;
        const a0 = arr(9, k - 1), a1 = nfin * 8 * arr(8, k - 2);
        sol = `Há **duas** casas restritas: a última e a primeira (que não pode ser $0$). Separe em casos pelo último algarismo.\n\n- **Termina em 0:** o zero já foi usado, então as outras ${k - 1} casas usam $9$ algarismos sem repetição: $${a0}$.\n- **Termina em ${fin}:** ${nfin} escolha(s) para o final; a primeira casa não pode ser $0$ nem o final: $8$ opções; as ${k - 2} casas do meio: $${arr(8, k - 2)}$. Total: $${a1}$.\n\nPrincípio aditivo: $${a0} + ${a1} = ${cont}$.`;
      } else if (tipo === 'impar') {
        sol = `Comece pelas casas restritas. Último algarismo ímpar: $5$ opções. Primeiro: não pode ser $0$ nem o último: $8$ opções. As ${k - 2} casas do meio usam os $8$ algarismos restantes: $${arr(8, k - 2)}$. Total: $5 \\cdot 8 \\cdot ${arr(8, k - 2)} = ${cont}$.`;
      } else {
        const d = lim / ini;
        sol = `Como $${lim}$ tem algarismos repetidos (zeros), "maior que $${lim}$" significa primeiro algarismo de $${d}$ a $9$ (o próprio $${lim}$ não entra, pois não tem algarismos distintos). Primeira casa: $${9 - d + 1}$ opções; demais ${k - 1} casas: $${arr(9, k - 1)}$. Total: $${9 - d + 1} \\cdot ${arr(9, k - 1)} = ${cont}$.`;
      }
      return { tipo: 'num', enunciado: enun, resposta: cont, solucao: sol };
    },
  },

  'md-gen-cont-divisores': {
    modulo: MOD,
    titulo: 'Contagem de divisores pela fatoração',
    categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const a = rng.int(1, 5), b = rng.int(1, 4), c = rng.int(0, 3);
      const n = 2 ** a * 3 ** b * 5 ** c;
      const fat = `2^{${a}} \\cdot 3^{${b}}` + (c ? ` \\cdot 5^{${c}}` : '');
      const tipo = rng.pick(['todos', 'pares', 'quadrados', 'mult6', 'impares']);
      const ds = divisors(n);
      const filtro = { todos: () => true, pares: (d) => d % 2 === 0, impares: (d) => d % 2 === 1, quadrados: (d) => Math.round(Math.sqrt(d)) ** 2 === d, mult6: (d) => d % 6 === 0 }[tipo];
      const r = ds.filter(filtro).length;
      const total = (a + 1) * (b + 1) * (c + 1);
      const desc = { todos: 'divisores positivos de N', pares: 'divisores positivos pares de N', impares: 'divisores positivos ímpares de N', quadrados: 'divisores positivos de N que são quadrados perfeitos', mult6: 'divisores positivos de N que são múltiplos de 6' }[tipo];
      const fc = c ? ` \\cdot ${c + 1}` : '';
      const explic = {
        todos: `Um divisor é $2^x 3^y` + (c ? '5^z' : '') + `$ com $0 \\le x \\le ${a}$, $0 \\le y \\le ${b}$` + (c ? `, $0 \\le z \\le ${c}$` : '') + `. Escolhas independentes: $${a + 1} \\cdot ${b + 1}${fc} = ${r}$.`,
        pares: `Par exige expoente de $2$ pelo menos $1$: são $${a}$ opções para ele; o expoente de $3$ tem $${b + 1}$` + (c ? ` e o de $5$ tem $${c + 1}$` : '') + `. Total: $${r}$. (Ou: total $${total}$ menos os ímpares.)`,
        impares: `Ímpar exige expoente de $2$ igual a $0$: sobram $${b + 1}${fc} = ${r}$ escolhas.`,
        quadrados: `Quadrado perfeito exige todos os expoentes pares: expoente de $2$ com $${Math.floor(a / 2) + 1}$ opções, de $3$ com $${Math.floor(b / 2) + 1}$` + (c ? `, de $5$ com $${Math.floor(c / 2) + 1}$` : '') + `. Total: $${r}$.`,
        mult6: `Múltiplo de 6 exige expoentes de $2$ e de $3$ pelo menos $1$: $${a} \\cdot ${b}${fc} = ${r}$.`,
      }[tipo];
      const { opcoes, correta } = mcOptions(rng, r, [total, a * b * (c || 1), r + 1, Math.max(1, r - 1), a + b + c + 1, r * 2], { fill: fill5(rng, r) });
      return {
        tipo: 'mc',
        enunciado: `Seja $N = ${n} = ${fat}$. Quantos são os ${desc}?`,
        opcoes, correta,
        solucao: explic,
      };
    },
  },

  'md-gen-cont-complementar': {
    modulo: MOD,
    titulo: 'Contagem pelo complementar (pelo menos uma repetição)',
    categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const ctx = rng.pick([
        { nome: 'senhas', q: 'Quantas', fo: 'formadas', alf: 10, item: 'algarismos (0 a 9)' },
        { nome: 'códigos', q: 'Quantos', fo: 'formados', alf: 26, item: 'letras' },
        { nome: 'sequências de cores', q: 'Quantas', fo: 'formadas', alf: rng.int(5, 8), item: 'cores disponíveis' },
      ]);
      const L = rng.int(3, 5);
      const A = ctx.alf;
      const total = A ** L, sem = arr(A, L), r = total - sem;
      return {
        tipo: 'num',
        enunciado: `${ctx.q} ${ctx.nome} de comprimento ${L} podem ser ${ctx.fo} usando ${A} ${ctx.item}, de modo que **pelo menos um símbolo apareça repetido**?`,
        resposta: r,
        solucao: `"Pelo menos um repetido" tem muitos casos (um par, dois pares, uma trinca...). É mais fácil contar o **complementar**: todas menos as que têm símbolos todos distintos.\n\n- Total (repetição livre): $${A}^{${L}} = ${total}$.\n- Todos distintos: $${A} \\cdot ${A - 1} \\cdots ${A - L + 1} = ${sem}$.\n\nResposta: $${total} - ${sem} = ${r}$.`,
      };
    },
  },

  'md-gen-cont-faixas': {
    modulo: MOD,
    titulo: 'Colorir faixas de uma bandeira',
    categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const n = rng.int(3, 7), k = rng.int(3, 6);
      const r = k * (k - 1) ** (n - 1);
      const { opcoes, correta } = mcOptions(rng, r, [k ** n, arr(k, Math.min(n, k)), (k - 1) ** n, k * (k - 1) * (n - 1), k * (k - 1) ** (n - 2)], { fill: fill5(rng, r) });
      return {
        tipo: 'mc',
        enunciado: `Uma bandeira tem ${n} faixas verticais lado a lado. Dispomos de ${k} cores, e cada faixa recebe uma cor, podendo haver repetição, mas **faixas vizinhas devem ter cores diferentes**. Quantas bandeiras distintas podem ser feitas?`,
        opcoes, correta,
        solucao: `Pinte da esquerda para a direita. A 1ª faixa tem $${k}$ opções. Cada faixa seguinte só não pode repetir a cor da vizinha imediatamente anterior: $${k - 1}$ opções. Total: $${k} \\cdot ${k - 1}^{${n - 1}} = ${r}$.`,
      };
    },
  },
};

// ---------- banco estilo ENQ (questões inéditas) ----------
export const enq = [
  {
    id: 'md-enq-cont-01', modulo: MOD, tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: String.raw`Quantos números naturais de quatro algarismos distintos são múltiplos de $5$?`,
    opcoes: ['$448$', '$504$', '$952$', '$1008$', '$1800$'], correta: 2,
    solucao: String.raw`Separe pelo último algarismo. **Termina em 0:** as três primeiras casas usam $9$ algarismos sem repetição: $9 \cdot 8 \cdot 7 = 504$. **Termina em 5:** a primeira casa não pode ser $0$ nem $5$ ($8$ opções), depois $8$ e $7$: $8 \cdot 8 \cdot 7 = 448$. Total: $504 + 448 = 952$.`,
  },
  {
    id: 'md-enq-cont-02', modulo: MOD, tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: String.raw`Quantos divisores positivos de $N = 2^4 \cdot 3^3 \cdot 5^2$ são quadrados perfeitos?`,
    opcoes: ['$6$', '$12$', '$18$', '$24$', '$60$'], correta: 1,
    solucao: String.raw`Um divisor é $2^a 3^b 5^c$ com $0\le a\le 4$, $0\le b \le 3$, $0 \le c \le 2$. É quadrado perfeito se, e somente se, todos os expoentes são pares: $a \in \{0,2,4\}$ (3), $b \in \{0,2\}$ (2), $c \in \{0,2\}$ (2). Total $3 \cdot 2 \cdot 2 = 12$.`,
  },
  {
    id: 'md-enq-cont-03', modulo: MOD, tipo: 'mc', categoria: 'calculo', dificuldade: 1, valor: 1,
    enunciado: String.raw`Quantos números naturais entre $1$ e $999$ (inclusive) **não** possuem o algarismo $3$ em sua representação decimal?`,
    opcoes: ['$648$', '$700$', '$728$', '$729$', '$810$'], correta: 2,
    solucao: String.raw`Escreva cada número de $0$ a $999$ com três dígitos (completando com zeros à esquerda: $7 \to 007$). Cada dígito pode ser qualquer um dos $9$ algarismos diferentes de $3$: $9^3 = 729$ sequências. Retirando $000$ (que não está entre $1$ e $999$): $728$.`,
  },
  {
    id: 'md-enq-cont-04', modulo: MOD, tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: String.raw`Um mapa tem uma região central $A$ cercada por quatro regiões $B, C, D, E$, dispostas em anel: $B$ faz fronteira com $C$, $C$ com $D$, $D$ com $E$ e $E$ com $B$, e todas fazem fronteira com $A$. Dispondo de $5$ cores, de quantas maneiras se pode colorir o mapa de modo que regiões com fronteira comum tenham cores distintas?`,
    opcoes: ['$240$', '$320$', '$405$', '$420$', '$625$'], correta: 3,
    solucao: String.raw`Comece pela região mais restrita, $A$: $5$ cores. Restam $4$ cores para o anel $B, C, D, E$. Separe pelo fato de $B$ e $D$ (não vizinhas) terem cores iguais ou não.

- $B$ e $D$ iguais: $B$ tem $4$ opções, $D = B$; $C$ e $E$ só não podem usar a cor de $B$: $3 \cdot 3$. Total $4 \cdot 9 = 36$.
- $B$ e $D$ diferentes: $4 \cdot 3$ para $B$ e $D$; $C$ e $E$ têm $2$ opções cada: $12 \cdot 4 = 48$.

Anel: $36 + 48 = 84$. Total: $5 \cdot 84 = 420$.`,
  },
  {
    id: 'md-enq-cont-05', modulo: MOD, tipo: 'aberta', categoria: 'calculo', dificuldade: 2, valor: 1.25,
    enunciado: String.raw`Considere $N = 10800 = 2^4 \cdot 3^3 \cdot 5^2$.`,
    itens: [
      { enunciado: '(a) Quantos divisores positivos $N$ possui?', valor: 0.25, solucao: String.raw`Divisores são $2^a 3^b 5^c$ com $a \in \{0,\dots,4\}$, $b \in \{0,\dots,3\}$, $c \in \{0,1,2\}$: $5 \cdot 4 \cdot 3 = 60$.` },
      { enunciado: '(b) Quantos desses divisores são pares?', valor: 0.5, solucao: String.raw`Par $\iff a \ge 1$: $4 \cdot 4 \cdot 3 = 48$. (Equivalentemente: $60$ menos os $4 \cdot 3 = 12$ ímpares.)` },
      { enunciado: '(c) Quantos desses divisores são múltiplos de $15$?', valor: 0.5, solucao: String.raw`Múltiplo de $15 = 3 \cdot 5$ $\iff b \ge 1$ e $c \ge 1$: $a$ livre ($5$), $b \in \{1,2,3\}$ ($3$), $c \in \{1,2\}$ ($2$): $5 \cdot 3 \cdot 2 = 30$.` },
    ],
    rubrica: ['0,25: item (a) correto com justificativa pela fatoração.', '0,25: em (b), identifica a condição $a \\ge 1$.', '0,25: em (b), conclui 48.', '0,25: em (c), identifica $b \\ge 1$ e $c \\ge 1$.', '0,25: em (c), conclui 30.'],
    solucao: String.raw`Todo divisor positivo de $N$ tem a forma $2^a 3^b 5^c$ com expoentes limitados pelos de $N$ (teorema fundamental da aritmética). Cada restrição sobre o divisor vira uma restrição sobre os expoentes, e o princípio multiplicativo conta as escolhas.`,
  },
  {
    id: 'md-enq-cont-06', modulo: MOD, tipo: 'aberta', categoria: 'calculo', dificuldade: 2, valor: 1.25,
    enunciado: 'Considere os números naturais de cinco algarismos (de 10000 a 99999).',
    itens: [
      { enunciado: '(a) Quantos são, ao todo?', valor: 0.25, solucao: String.raw`Primeira casa: $9$ opções (não pode ser $0$); demais: $10$ cada. $9 \cdot 10^4 = 90000$.` },
      { enunciado: '(b) Quantos têm os cinco algarismos distintos?', valor: 0.5, solucao: String.raw`Primeira casa: $9$; segunda: $9$ (pode ser $0$, não pode repetir a primeira); depois $8, 7, 6$: $9 \cdot 9 \cdot 8 \cdot 7 \cdot 6 = 27216$.` },
      { enunciado: '(c) Quantos têm pelo menos dois algarismos iguais? Justifique o método.', valor: 0.5, solucao: String.raw`"Pelo menos dois iguais" é o complementar de "todos distintos" dentro do total. Logo: $90000 - 27216 = 62784$. Contar diretamente exigiria muitos casos (um par, dois pares, trinca, ...), com alto risco de dupla contagem.` },
    ],
    rubrica: ['0,25: (a) correto.', '0,25: (b) trata corretamente a restrição do zero na primeira casa.', '0,25: (b) conclui 27216.', '0,25: (c) justifica o uso do complementar.', '0,25: (c) conclui 62784.'],
    solucao: 'Questão clássica de "decisão mais restrita primeiro" e contagem pelo complementar.',
  },
];

// ---------- figura ----------
const figArvore = String.raw`<svg viewBox="0 0 420 230" xmlns="http://www.w3.org/2000/svg">
<g stroke="currentColor" stroke-width="1.5" fill="none" opacity="0.7">
<line x1="40" y1="115" x2="150" y2="60"/><line x1="40" y1="115" x2="150" y2="170"/>
<line x1="150" y1="60" x2="290" y2="25"/><line x1="150" y1="60" x2="290" y2="60"/><line x1="150" y1="60" x2="290" y2="95"/>
<line x1="150" y1="170" x2="290" y2="135"/><line x1="150" y1="170" x2="290" y2="170"/><line x1="150" y1="170" x2="290" y2="205"/>
</g>
<circle cx="40" cy="115" r="8" fill="var(--ink-2)"/>
<circle cx="150" cy="60" r="10" fill="var(--accent)"/><circle cx="150" cy="170" r="10" fill="var(--accent)"/>
<g fill="var(--accent-2)"><circle cx="290" cy="25" r="7"/><circle cx="290" cy="60" r="7"/><circle cx="290" cy="95" r="7"/><circle cx="290" cy="135" r="7"/><circle cx="290" cy="170" r="7"/><circle cx="290" cy="205" r="7"/></g>
<g fill="currentColor" font-size="13">
<text x="120" y="40">camisa 1</text><text x="120" y="198">camisa 2</text>
<text x="302" y="29">C1 + calça A</text><text x="302" y="64">C1 + calça B</text><text x="302" y="99">C1 + calça C</text>
<text x="302" y="139">C2 + calça A</text><text x="302" y="174">C2 + calça B</text><text x="302" y="209">C2 + calça C</text>
<text x="10" y="145">início</text>
</g>
</svg>`;

// ---------- módulo ----------
export default {
  id: MOD,
  titulo: 'Princípios aditivo e multiplicativo',
  nivel: 1,
  duracao: 45,
  resumo: 'As duas regras que sustentam toda a combinatória: somar quando as possibilidades são alternativas, multiplicar quando são etapas sucessivas.',
  objetivos: [
    'Distinguir quando somar (casos disjuntos) e quando multiplicar (etapas sucessivas).',
    'Usar árvores de possibilidades para visualizar contagens.',
    'Aplicar a estratégia de "começar pela decisão mais restrita".',
    'Contar pelo complementar quando o enunciado diz "pelo menos um".',
    'Contar divisores, senhas, placas, números e colorações de mapas.',
    'Reconhecer e evitar a dupla contagem.',
  ],
  secoes: [
    {
      tipo: 'texto', titulo: 'Contar sem listar',
      md: String.raw`Combinatória é a arte de **contar sem precisar listar**. Quantas senhas de 4 dígitos existem? Quantos jogos possíveis tem a Mega-Sena? Ninguém escreve todos eles, mas conseguimos o número exato.

O segredo é que quase toda contagem se apoia em **duas regras** muito simples, que você já usa no dia a dia sem perceber:

- **Princípio aditivo**: se uma escolha pode ser feita de um jeito **ou** de outro (e os jeitos não se misturam), somamos.
- **Princípio multiplicativo**: se uma tarefa é feita em **etapas** (primeiro isto, **e depois** aquilo), multiplicamos.

Parece pouco, mas todo o resto do curso (permutações, combinações, binômio, probabilidade) é construído em cima dessas duas ideias. Vamos com calma.`,
    },
    {
      tipo: 'exemplo', titulo: 'Exemplo 1 — a sobremesa',
      md: String.raw`Um restaurante oferece de sobremesa $3$ tipos de doce **ou** $4$ tipos de fruta. Você vai escolher **uma** sobremesa. Quantas opções você tem?`,
      solucao: String.raw`Ou você escolhe um doce ($3$ opções) ou uma fruta ($4$ opções). Nenhuma sobremesa é ao mesmo tempo doce e fruta, então os grupos não se sobrepõem. Total: $3 + 4 = 7$ opções. **Somamos** porque é uma escolha **ou** outra.`,
    },
    {
      tipo: 'definicao', titulo: 'Princípio aditivo',
      md: String.raw`Se $A$ e $B$ são conjuntos finitos **disjuntos** ($A \cap B = \emptyset$), então
$$|A \cup B| = |A| + |B|.$$
Mais geralmente, se $A_1, \dots, A_k$ são dois a dois disjuntos, $|A_1 \cup \cdots \cup A_k| = |A_1| + \cdots + |A_k|$.

Em palavras: **se separo as possibilidades em casos que não se sobrepõem, o total é a soma dos casos.** A palavra-chave é "ou" (exclusivo).`,
    },
    {
      tipo: 'exemplo', titulo: 'Exemplo 2 — camisas e calças',
      md: String.raw`Você tem $2$ camisas e $3$ calças. Quantos trajes (uma camisa **e** uma calça) você consegue montar?`,
      solucao: String.raw`Agora não é "um ou outro": é **uma camisa e depois uma calça**. Para **cada** camisa escolhida há $3$ calças possíveis. Então são $3$ trajes com a camisa 1 e $3$ com a camisa 2: $3 + 3 = 2 \cdot 3 = 6$ trajes. Veja a árvore logo abaixo: cada caminho da raiz até uma folha é um traje.`,
    },
    { tipo: 'figura', svg: figArvore, legenda: 'Árvore de possibilidades: 2 escolhas na 1ª etapa, 3 na 2ª. Cada folha é um traje; há 2 · 3 = 6 folhas.' },
    {
      tipo: 'definicao', titulo: 'Princípio multiplicativo',
      md: String.raw`Se uma decisão $D_1$ pode ser tomada de $m$ maneiras e, **qualquer que seja** a escolha feita em $D_1$, a decisão $D_2$ pode ser tomada de $n$ maneiras, então as duas decisões sucessivas podem ser tomadas de
$$m \cdot n \text{ maneiras.}$$
Para $k$ etapas com $n_1, n_2, \dots, n_k$ opções, o total é $n_1 \cdot n_2 \cdots n_k$.

Em linguagem de conjuntos: $|A \times B| = |A| \cdot |B|$.

**Detalhe importante:** o que precisa ser fixo é a **quantidade** de opções em cada etapa, não **quais** são as opções. Ao escolher algarismos distintos, as opções da 2ª casa mudam conforme a 1ª, mas a quantidade é sempre a mesma.`,
    },
    {
      tipo: 'teorema', titulo: 'Por que multiplicar funciona',
      md: String.raw`**Proposição.** Se $|A| = m$ e $|B| = n$, então $|A \times B| = mn$.`,
      prova: String.raw`Escreva $A = \{a_1, \dots, a_m\}$. O conjunto $A \times B$ dos pares $(a, b)$ se divide nos "blocos"
$$\{a_1\} \times B, \quad \{a_2\} \times B, \quad \dots, \quad \{a_m\} \times B.$$
Esses blocos são **disjuntos** (pares de blocos diferentes têm primeira coordenada diferente) e cada um tem exatamente $n$ elementos (um para cada $b \in B$). Pelo **princípio aditivo**:
$$|A \times B| = \underbrace{n + n + \cdots + n}_{m \text{ vezes}} = mn.$$
Ou seja: **o princípio multiplicativo é uma soma repetida**, exatamente como $2 \cdot 3 = 3 + 3$ na árvore das camisas. Para $k$ etapas, use indução em $k$.`,
    },
    {
      tipo: 'quiz',
      pergunta: 'Uma lanchonete tem 4 tipos de pão, 5 recheios e 3 molhos. Um sanduíche tem um pão, um recheio e um molho. Quantos sanduíches distintos existem?',
      opcoes: ['$12$', '$20$', '$60$', '$45$'], correta: 2,
      explicacao: String.raw`Três etapas sucessivas (pão **e** recheio **e** molho): $4 \cdot 5 \cdot 3 = 60$. Somar ($4+5+3 = 12$) contaria escolhas "ou", que não é o caso.`,
    },
    { tipo: 'widget', widget: 'ArvoreDecisao' },
    {
      tipo: 'exemplo', titulo: 'Exemplo 3 — placas de carro',
      md: String.raw`No antigo padrão brasileiro, uma placa tinha $3$ letras (de $26$) seguidas de $4$ algarismos. Quantas placas eram possíveis? E quantas com letras distintas?`,
      solucao: String.raw`São $7$ etapas: cada letra tem $26$ opções e cada algarismo $10$. Total: $26^3 \cdot 10^4 = 17576 \cdot 10000 = 175\,760\,000$.

Com **letras distintas**: a 1ª letra tem $26$ opções, a 2ª $25$ (não pode repetir), a 3ª $24$. Os algarismos continuam livres: $26 \cdot 25 \cdot 24 \cdot 10^4 = 15600 \cdot 10^4 = 156\,000\,000$.`,
    },
    {
      tipo: 'exemplo', titulo: 'Exemplo 4 — números de três algarismos distintos',
      md: String.raw`Quantos números naturais de $3$ algarismos distintos existem?`,
      solucao: String.raw`Três casas: centena, dezena, unidade. A **centena** é a mais restrita: não pode ser $0$, logo tem $9$ opções. A **dezena** pode ser $0$, mas não pode repetir a centena: $9$ opções. A **unidade** não pode repetir nenhuma das duas: $8$ opções.

Total: $9 \cdot 9 \cdot 8 = 648$.

Repare: se tivéssemos começado pela unidade ($10$ opções), depois a dezena ($9$), na centena não saberíamos se o $0$ já foi usado ou não, e a quantidade de opções **dependeria** das escolhas anteriores. É aí que entra a próxima dica.`,
    },
    {
      tipo: 'dica',
      md: String.raw`**Comece pela decisão mais restrita.** Se uma casa tem uma exigência (não pode ser zero, tem de ser par, tem de ser vogal...), decida-a **primeiro**. Assim as outras casas ficam "livres" e a quantidade de opções em cada etapa não depende do caminho. Se duas casas forem restritas e uma interferir na outra, **divida em casos** (princípio aditivo).`,
    },
    {
      tipo: 'exemplo', titulo: 'Exemplo 5 — pares com algarismos distintos (dividir em casos)',
      md: String.raw`Quantos números de $3$ algarismos distintos são **pares**?`,
      solucao: String.raw`Duas casas restritas: a unidade (tem de ser $0, 2, 4, 6, 8$) e a centena (não pode ser $0$). Elas interferem uma na outra por causa do $0$, então dividimos em casos.

- **Unidade igual a 0:** centena tem $9$ opções ($1$ a $9$), dezena $8$. Total $9 \cdot 8 = 72$.
- **Unidade 2, 4, 6 ou 8:** $4$ opções para a unidade; centena não pode ser $0$ nem a unidade: $8$ opções; dezena: $8$ opções. Total $4 \cdot 8 \cdot 8 = 256$.

Pelo princípio aditivo: $72 + 256 = 328$.

**Conferência:** os ímpares são $5 \cdot 8 \cdot 8 = 320$ (unidade ímpar, centena diferente de $0$ e da unidade, dezena). E $328 + 320 = 648$, o total do Exemplo 4. Confere.`,
    },
    {
      tipo: 'quiz',
      pergunta: 'Quantos números de 4 algarismos distintos começam com algarismo ímpar?',
      opcoes: ['$2520$', '$2240$', '$4536$', '$3024$'], correta: 0,
      explicacao: String.raw`Milhar ímpar: $5$ opções. As outras três casas usam os $9$ algarismos restantes (agora o $0$ é permitido): $9 \cdot 8 \cdot 7 = 504$. Total $5 \cdot 504 = 2520$.`,
    },
    {
      tipo: 'texto', titulo: 'Contagem pelo complementar',
      md: String.raw`Às vezes contar o que queremos é trabalhoso, mas contar o **contrário** é fácil. Se $U$ é o conjunto de todas as possibilidades e $A \subset U$, então
$$|A| = |U| - |U \setminus A|.$$

O sinal de alerta é a expressão **"pelo menos um"**. "Pelo menos um algarismo repetido" envolve muitos casos (um par, dois pares, uma trinca, ...). Já o contrário, "todos distintos", é uma conta só.`,
    },
    {
      tipo: 'exemplo', titulo: 'Exemplo 6 — senhas com repetição',
      md: String.raw`Quantas senhas de $4$ dígitos (de $0000$ a $9999$) têm **pelo menos um** dígito repetido?`,
      solucao: String.raw`Total de senhas: $10^4 = 10000$. Senhas com os $4$ dígitos distintos: $10 \cdot 9 \cdot 8 \cdot 7 = 5040$. Logo, com pelo menos uma repetição: $10000 - 5040 = 4960$.

Quase metade das senhas tem dígito repetido. Surpreendente? É o mesmo fenômeno do "paradoxo do aniversário", que veremos em probabilidade.`,
    },
    { tipo: 'widget', widget: 'MontadorSenhas' },
    {
      tipo: 'exemplo', titulo: 'Exemplo 7 — colorindo um mapa',
      md: String.raw`Um mapa tem $4$ regiões em fila: $R_1, R_2, R_3, R_4$, cada uma vizinha apenas das adjacentes. Com $5$ cores, de quantos modos podemos colorir o mapa de forma que regiões vizinhas tenham cores diferentes?`,
      solucao: String.raw`Pinte da esquerda para a direita. $R_1$: $5$ cores. $R_2$: qualquer uma exceto a de $R_1$: $4$. $R_3$: exceto a de $R_2$: $4$ (a cor de $R_1$ pode voltar!). $R_4$: $4$. Total: $5 \cdot 4^3 = 320$.

Em mapas mais complicados (uma região central vizinha de todas, por exemplo), comece pela região **com mais vizinhas** e, se precisar, divida em casos conforme duas regiões não vizinhas tenham ou não a mesma cor.`,
    },
    {
      tipo: 'exemplo', titulo: 'Exemplo 8 — quantos divisores tem 360?',
      md: String.raw`Quantos divisores positivos tem $360$? E quantos deles são pares?`,
      solucao: String.raw`Fatoramos: $360 = 2^3 \cdot 3^2 \cdot 5$. Pelo teorema fundamental da aritmética, todo divisor positivo é da forma $2^a \cdot 3^b \cdot 5^c$ com
$$a \in \{0,1,2,3\}, \quad b \in \{0,1,2\}, \quad c \in \{0,1\},$$
e escolhas diferentes de expoentes dão divisores diferentes. Pelo princípio multiplicativo: $4 \cdot 3 \cdot 2 = 24$ divisores.

Divisores **pares**: precisamos de $a \ge 1$, logo $a \in \{1,2,3\}$: $3 \cdot 3 \cdot 2 = 18$.`,
    },
    {
      tipo: 'teorema', titulo: 'Número de divisores',
      md: String.raw`Se $n = p_1^{\alpha_1} p_2^{\alpha_2} \cdots p_k^{\alpha_k}$ é a fatoração de $n$ em primos distintos, o número de divisores positivos de $n$ é
$$d(n) = (\alpha_1 + 1)(\alpha_2 + 1) \cdots (\alpha_k + 1).$$`,
      prova: String.raw`Pelo teorema fundamental da aritmética, $d \mid n$ (com $d > 0$) se, e somente se, $d = p_1^{\beta_1} \cdots p_k^{\beta_k}$ com $0 \le \beta_i \le \alpha_i$ para cada $i$. Além disso, a **unicidade** da fatoração garante que listas diferentes $(\beta_1, \dots, \beta_k)$ produzem divisores diferentes. Logo contar divisores é o mesmo que contar listas de expoentes.

Escolher $\beta_1$: $\alpha_1 + 1$ opções (de $0$ a $\alpha_1$). Escolher $\beta_2$: $\alpha_2 + 1$ opções, independentemente de $\beta_1$. E assim por diante. Pelo princípio multiplicativo, o total é $(\alpha_1+1)\cdots(\alpha_k+1)$. $\blacksquare$`,
    },
    {
      tipo: 'quiz',
      pergunta: 'Quantos divisores positivos tem $720 = 2^4 \\cdot 3^2 \\cdot 5$?',
      opcoes: ['$8$', '$24$', '$30$', '$40$'], correta: 2,
      explicacao: String.raw`$(4+1)(2+1)(1+1) = 5 \cdot 3 \cdot 2 = 30$.`,
    },
    {
      tipo: 'teorema', titulo: 'Subconjuntos e funções',
      md: String.raw`Sejam $A$ e $B$ conjuntos finitos com $|A| = m$ e $|B| = n$.

1. $A$ tem exatamente $2^m$ subconjuntos.
2. Existem $n^m$ funções $f: A \to B$.
3. Existem $n(n-1)\cdots(n-m+1)$ funções **injetoras** $f : A \to B$ (zero se $m > n$).`,
      prova: String.raw`**(2)** Escreva $A = \{a_1, \dots, a_m\}$. Definir $f$ é escolher $f(a_1)$ ($n$ opções), depois $f(a_2)$ ($n$ opções), ..., $f(a_m)$ ($n$ opções). São $m$ etapas com $n$ opções cada: $n^m$.

**(3)** Para $f$ injetora, $f(a_1)$ tem $n$ opções, $f(a_2)$ não pode repetir $f(a_1)$: $n - 1$ opções; $f(a_3)$: $n-2$; ...; $f(a_m)$: $n - m + 1$. Produto: $n(n-1)\cdots(n-m+1)$.

**(1)** Um subconjunto $S \subset A$ fica determinado respondendo, para cada elemento $a_i$, à pergunta "$a_i$ está em $S$?" (sim/não). São $m$ perguntas com $2$ respostas: $2^m$. Dito de outro modo: subconjuntos correspondem bijetivamente às funções $A \to \{0, 1\}$, que são $2^m$ por (2). $\blacksquare$`,
    },
    {
      tipo: 'atencao',
      md: String.raw`**Cuidado com a dupla contagem.** Quantos números de 3 algarismos têm pelo menos um $7$? Um raciocínio errado: "coloco um $7$ em uma das 3 casas e preencho as outras livremente". Isso conta $777$ três vezes e $717$ duas vezes (uma com o $7$ "fixado" na centena e outra na unidade). O resultado errado passa de 252.

Correto (complementar): total $900$ menos os que não têm $7$: $8 \cdot 9 \cdot 9 = 648$. Resposta: $900 - 648 = 252$.

**Regra de ouro:** cada objeto deve ser contado **exatamente uma vez**. Se o seu método permite chegar ao mesmo objeto por dois caminhos, ele está errado (ou você precisa dividir pelo número de caminhos, como faremos nas combinações).`,
    },
    {
      tipo: 'atencao',
      md: String.raw`**Somar ou multiplicar?** Pergunte-se: "para formar **um** objeto, eu faço esta escolha **e** aquela (multiplica) ou faço esta escolha **ou** aquela (soma)?" E, ao somar, confira que os casos realmente **não se sobrepõem**. Se se sobrepõem, a soma conta a interseção duas vezes, e você vai precisar do princípio da inclusão-exclusão (módulo 10).`,
    },
    {
      tipo: 'exemplo', titulo: 'Exemplo 9 — nível ENQ: centro e anel',
      md: String.raw`Uma região central $A$ é cercada por $4$ regiões $B, C, D, E$ em anel ($B$–$C$–$D$–$E$–$B$ vizinhas consecutivas), todas vizinhas de $A$. Com $5$ cores, quantas colorações próprias existem?`,
      solucao: String.raw`**Passo 1 (mais restrita):** $A$ é vizinha de todas; $5$ cores. Sobram $4$ cores para o anel, e nenhuma região do anel pode usar a cor de $A$.

**Passo 2:** pintar $B$, $C$, $D$, $E$ em sequência dá problema no fim: a quantidade de opções para $E$ depende de $B$ e $D$ serem iguais ou não. Então dividimos em casos.

- **$B$ e $D$ com a mesma cor:** $4$ opções para $B$ (e $D$ fica determinada). $C$ evita a cor de $B$: $3$; $E$ evita a cor de $B$ (que é a de $D$): $3$. Subtotal: $4 \cdot 3 \cdot 3 = 36$.
- **$B$ e $D$ com cores diferentes:** $4 \cdot 3 = 12$ para $(B, D)$. $C$ evita as duas: $2$; $E$ também: $2$. Subtotal $12 \cdot 4 = 48$.

**Passo 3:** anel: $36 + 48 = 84$. Total: $5 \cdot 84 = 420$.`,
    },
    {
      tipo: 'dica',
      md: String.raw`**Roteiro para qualquer problema de contagem:**
1. Descreva **um** objeto típico (uma senha, um número, uma coloração).
2. Quebre a construção desse objeto em **etapas** (multiplica) ou em **casos disjuntos** (soma).
3. Comece pela etapa **mais restrita**.
4. Se o enunciado diz "pelo menos", teste o **complementar**.
5. Confira: algum objeto foi contado duas vezes? Algum ficou de fora? Se possível, teste com números pequenos listando tudo.`,
    },
  ],
  pontosChave: [
    { ideia: 'Princípio aditivo: casos disjuntos (ou) somam', termos: ['aditivo', 'soma', 'disjunto', 'ou'] },
    { ideia: 'Princípio multiplicativo: etapas sucessivas (e) multiplicam', termos: ['multiplicativo', 'multiplica', 'etapas', 'produto'] },
    { ideia: 'Começar pela decisão mais restrita', termos: ['restrita', 'restricao', 'primeiro', 'zero'] },
    { ideia: 'Contagem pelo complementar quando aparece "pelo menos um"', termos: ['complementar', 'pelo menos', 'total menos'] },
    { ideia: 'Número de divisores: produto dos expoentes mais um', termos: ['divisores', 'expoentes', 'fatoracao', '+1'] },
    { ideia: 'Subconjuntos (2^n) e funções (n^m) pelo princípio multiplicativo', termos: ['subconjuntos', '2^n', 'funcoes', 'injetora'] },
    { ideia: 'Evitar dupla contagem: cada objeto contado exatamente uma vez', termos: ['dupla contagem', 'uma vez', 'repetido', 'contado duas vezes'] },
  ],
  questoes: [
    {
      id: 'md-cont-q01', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: 'Marta tem 5 blusas, 3 saias e 2 pares de sandálias. Quantos visuais distintos (blusa, saia e sandália) ela pode montar?',
      opcoes: ['$10$', '$15$', '$30$', '$60$', '$25$'], correta: 2,
      solucao: String.raw`Três etapas: $5 \cdot 3 \cdot 2 = 30$.`,
    },
    {
      id: 'md-cont-q02', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: 'Quantos números naturais de 4 algarismos distintos existem?',
      resposta: 4536,
      solucao: String.raw`Milhar: $9$ (não pode ser $0$). Centena: $9$. Dezena: $8$. Unidade: $7$. Total $9 \cdot 9 \cdot 8 \cdot 7 = 4536$.`,
    },
    {
      id: 'md-cont-q03', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: 'Quantos números ímpares de 3 algarismos distintos existem?',
      resposta: 320,
      solucao: String.raw`Unidade ímpar: $5$ opções. Centena: não pode ser $0$ nem a unidade: $8$. Dezena: os $8$ restantes. Total: $5 \cdot 8 \cdot 8 = 320$.`,
    },
    {
      id: 'md-cont-q04', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Quantos divisores positivos tem o número $720$?`,
      opcoes: ['$20$', '$24$', '$28$', '$30$', '$36$'], correta: 3,
      solucao: String.raw`$720 = 2^4 \cdot 3^2 \cdot 5$, logo $d(720) = 5 \cdot 3 \cdot 2 = 30$.`,
    },
    {
      id: 'md-cont-q05', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: 'Quantas senhas de 4 dígitos (de 0000 a 9999) possuem pelo menos um dígito repetido?',
      resposta: 4960,
      solucao: String.raw`Complementar: $10^4 - 10 \cdot 9 \cdot 8 \cdot 7 = 10000 - 5040 = 4960$.`,
    },
    {
      id: 'md-cont-q06', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: 'Uma bandeira tem 5 listras horizontais. Com 4 cores disponíveis, de quantas maneiras ela pode ser pintada se listras vizinhas devem ter cores diferentes (cores podem se repetir em listras não vizinhas)?',
      opcoes: ['$120$', '$256$', '$324$', '$1024$', '$64$'], correta: 2,
      solucao: String.raw`$4$ opções para a primeira listra e $3$ para cada uma das outras $4$: $4 \cdot 3^4 = 324$.`,
    },
    {
      id: 'md-cont-q07', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: 'Quantos números naturais de três algarismos possuem pelo menos um algarismo igual a 7?',
      resposta: 252,
      solucao: String.raw`Total de números de três algarismos: $900$. Sem nenhum $7$: centena com $8$ opções (nem $0$ nem $7$), dezena e unidade com $9$ cada: $648$. Resposta: $900 - 648 = 252$.`,
    },
    {
      id: 'md-cont-q08', tipo: 'mc', categoria: 'conceito', dificuldade: 1,
      enunciado: String.raw`Quantas funções **injetoras** $f : \{1, 2, 3\} \to \{1, 2, 3, 4, 5\}$ existem?`,
      opcoes: ['$15$', '$60$', '$125$', '$243$', '$10$'], correta: 1,
      solucao: String.raw`$f(1)$: $5$ opções; $f(2) \ne f(1)$: $4$; $f(3)$: $3$. Total $5 \cdot 4 \cdot 3 = 60$. ($125 = 5^3$ conta todas as funções.)`,
    },
    {
      id: 'md-cont-q09', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: 'Num clube com 10 sócios, de quantas maneiras podem ser escolhidos um presidente e um vice-presidente (pessoas diferentes)?',
      opcoes: ['$20$', '$45$', '$90$', '$100$', '$19$'], correta: 2,
      solucao: String.raw`Presidente: $10$; vice: $9$ restantes. Total $90$. A ordem importa (cargos diferentes), por isso não dividimos por $2$.`,
    },
    {
      id: 'md-cont-q10', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: 'Quantos números naturais de 4 algarismos têm todos os algarismos pares?',
      resposta: 500,
      solucao: String.raw`Algarismos pares: $0, 2, 4, 6, 8$. Milhar: $4$ opções (sem o $0$); as outras três casas: $5$ cada. $4 \cdot 5^3 = 500$.`,
    },
    {
      id: 'md-cont-q11', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: 'Quantos números de 3 algarismos distintos são maiores que 500?',
      opcoes: ['$288$', '$320$', '$360$', '$405$', '$499$'], correta: 2,
      solucao: String.raw`Centena de $5$ a $9$: $5$ opções (o $500$ não tem algarismos distintos, então "maior que 500" equivale a centena pelo menos $5$). Dezena: $9$, unidade: $8$. Total $5 \cdot 9 \cdot 8 = 360$.`,
    },
    {
      id: 'md-cont-q12', tipo: 'mc', categoria: 'conceito', dificuldade: 2,
      enunciado: String.raw`Um aluno contou os números de 3 algarismos com pelo menos um algarismo $5$ assim: "escolho a posição do $5$ ($3$ modos) e preencho as outras duas casas livremente". Sobre esse raciocínio, é correto afirmar que`,
      opcoes: [
        'está correto, pois usa o princípio multiplicativo.',
        'está errado apenas por permitir zero na centena; corrigido isso, fica certo.',
        'está errado porque conta números como 555 e 515 mais de uma vez.',
        'está errado porque deveria somar, e não multiplicar.',
        'está correto se o número for par.',
      ], correta: 2,
      solucao: String.raw`O número $515$ é obtido fixando o $5$ na centena ou fixando-o na unidade; $555$ aparece três vezes. É dupla contagem. O certo é $900 - 8 \cdot 9 \cdot 9 = 252$.`,
    },
    {
      id: 'md-cont-q13', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1,
      enunciado: String.raw`Seja $A$ um conjunto com $n$ elementos. Usando o princípio multiplicativo, prove que $A$ possui exatamente $2^n$ subconjuntos (incluindo $\emptyset$ e o próprio $A$).`,
      solucao: String.raw`Seja $A = \{a_1, \dots, a_n\}$. A cada subconjunto $S \subset A$ associamos a sequência $(e_1, \dots, e_n)$ com $e_i = 1$ se $a_i \in S$ e $e_i = 0$ caso contrário.

Essa associação é uma **bijeção** entre subconjuntos de $A$ e sequências de $n$ termos em $\{0,1\}$: é injetora (subconjuntos diferentes diferem em algum elemento $a_i$, logo em $e_i$) e sobrejetora (dada uma sequência, o conjunto $\{a_i : e_i = 1\}$ a produz).

Contar sequências: cada $e_i$ tem $2$ escolhas, independentemente das demais. Pelo princípio multiplicativo, há $2 \cdot 2 \cdots 2 = 2^n$ sequências, logo $2^n$ subconjuntos. $\blacksquare$`,
      rubrica: ['0,25: associa cada subconjunto a uma sequência de decisões sim/não (ou 0/1).', '0,25: justifica que a correspondência é bijetiva (cada subconjunto é contado uma única vez).', '0,25: aplica o princípio multiplicativo com 2 opções por elemento.', '0,25: conclui $2^n$ com clareza.'],
    },
    {
      id: 'md-cont-q14', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1,
      enunciado: String.raw`Seja $n = p_1^{\alpha_1} \cdots p_k^{\alpha_k}$ a decomposição de $n > 1$ em fatores primos distintos. Prove que $n$ possui exatamente $(\alpha_1+1)\cdots(\alpha_k+1)$ divisores positivos. Em seguida, calcule quantos divisores positivos ímpares tem $2^5 \cdot 3^2 \cdot 7^3$.`,
      solucao: String.raw`Se $d \mid n$, todo primo de $d$ divide $n$, logo $d = p_1^{\beta_1} \cdots p_k^{\beta_k}$; e como $p_i^{\beta_i} \mid n$, temos $0 \le \beta_i \le \alpha_i$. Reciprocamente, todo número dessa forma divide $n$, pois $n = d \cdot p_1^{\alpha_1 - \beta_1}\cdots p_k^{\alpha_k - \beta_k}$. Pela unicidade da fatoração, listas $(\beta_1, \dots, \beta_k)$ distintas dão divisores distintos. Então o número de divisores é o número de listas, e cada $\beta_i$ tem $\alpha_i + 1$ valores possíveis: pelo princípio multiplicativo, $(\alpha_1+1)\cdots(\alpha_k+1)$.

Divisores ímpares de $2^5 \cdot 3^2 \cdot 7^3$: expoente de $2$ igual a $0$, então são os divisores de $3^2 \cdot 7^3$: $3 \cdot 4 = 12$.`,
      rubrica: ['0,25: caracteriza os divisores como $\\prod p_i^{\\beta_i}$ com $0 \\le \\beta_i \\le \\alpha_i$.', '0,25: menciona a unicidade da fatoração (não há dupla contagem).', '0,25: aplica o princípio multiplicativo e conclui a fórmula.', '0,25: calcula 12 divisores ímpares.'],
    },
    {
      id: 'md-cont-q15', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1,
      enunciado: String.raw`Sejam $A$ e $B$ conjuntos com $|A| = m$ e $|B| = n$, $m \le n$. (a) Prove que existem $n^m$ funções $f: A \to B$. (b) Prove que existem $\dfrac{n!}{(n-m)!}$ funções injetoras $f : A \to B$. (c) Quantas funções de $\{1,2,3,4\}$ em $\{1,\dots,6\}$ **não** são injetoras?`,
      solucao: String.raw`Seja $A = \{a_1, \dots, a_m\}$. Uma função fica determinada pela lista $(f(a_1), \dots, f(a_m))$.

**(a)** Cada $f(a_i)$ pode ser qualquer um dos $n$ elementos de $B$, independentemente dos outros: $n^m$ funções.

**(b)** Injetora: $f(a_1)$ tem $n$ opções; $f(a_2)$ deve ser diferente de $f(a_1)$: $n-1$ opções; em geral $f(a_i)$ deve evitar os $i - 1$ valores já usados: $n - i + 1$ opções. Total $n(n-1)\cdots(n-m+1) = \dfrac{n!}{(n-m)!}$.

**(c)** Complementar: $6^4 - 6 \cdot 5 \cdot 4 \cdot 3 = 1296 - 360 = 936$.`,
      rubrica: ['0,25: (a) identifica $f$ com a lista de imagens e conclui $n^m$.', '0,25: (b) argumenta que a $i$-ésima imagem tem $n-i+1$ opções.', '0,25: (b) escreve o produto como $n!/(n-m)!$.', '0,25: (c) usa o complementar e obtém 936.'],
    },
    {
      id: 'md-cont-q16', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
      enunciado: String.raw`(a) Prove que, para $1 \le n \le 10$, a quantidade de números naturais com exatamente $n$ algarismos, todos distintos, é $\dfrac{9 \cdot 9!}{(10-n)!}$. (b) Conclua que não existe número natural com 11 ou mais algarismos todos distintos e calcule quantos números com algarismos todos distintos existem ao todo com até 3 algarismos (incluindo os de 1 algarismo, de 0 a 9).`,
      itens: [
        { enunciado: '(a) Demonstração da fórmula.', valor: 0.75, solucao: String.raw`Comece pela casa mais restrita, a primeira: não pode ser $0$, logo tem $9$ opções. As $n-1$ casas restantes devem ser preenchidas com algarismos distintos entre si e distintos do primeiro, escolhidos entre os $9$ que sobraram: $9 \cdot 8 \cdots (11 - n)$ opções. Total: $9 \cdot \dfrac{9!}{(9 - (n-1))!} = \dfrac{9 \cdot 9!}{(10-n)!}$.` },
        { enunciado: '(b) Conclusão e cálculo.', valor: 0.5, solucao: String.raw`Há só $10$ algarismos; com $11$ ou mais casas, pelo menos dois se repetem (casa dos pombos). Contagem até 3 algarismos: $1$ algarismo: $10$ (de $0$ a $9$); $2$ algarismos: $9 \cdot 9 = 81$; $3$ algarismos: $9 \cdot 9 \cdot 8 = 648$. Total: $10 + 81 + 648 = 739$.` },
      ],
      solucao: 'Ver itens: a ideia central é tratar a primeira casa (que não admite zero) antes das outras.',
      rubrica: ['0,25: trata a primeira casa separadamente (9 opções).', '0,25: conta as demais casas como $9 \\cdot 8 \\cdots (11-n)$.', '0,25: chega à forma fechada $9 \\cdot 9!/(10-n)!$.', '0,25: justifica a impossibilidade para 11 ou mais algarismos.', '0,25: calcula 739.'],
    },
  ],
  ficha: {
    definicoes: [
      { nome: 'Princípio aditivo', md: String.raw`Se $A \cap B = \emptyset$, então $|A \cup B| = |A| + |B|$ (casos disjuntos: "ou").` },
      { nome: 'Princípio multiplicativo', md: String.raw`Etapas sucessivas com $n_1, \dots, n_k$ opções (quantidade independente das escolhas anteriores): $n_1 n_2 \cdots n_k$ modos. $|A \times B| = |A|\,|B|$.` },
      { nome: 'Árvore de possibilidades', md: 'Cada nível é uma etapa; cada caminho raiz–folha é um objeto; nº de folhas = total.' },
      { nome: 'Complementar', md: String.raw`$|A| = |U| - |U \setminus A|$. Use quando aparecer "pelo menos um".` },
      { nome: 'Dupla contagem (erro)', md: 'Contar o mesmo objeto por mais de um caminho. Todo objeto deve ser contado exatamente uma vez.' },
    ],
    resultados: [
      { tipo: 'Proposição', nome: 'Produto cartesiano', md: String.raw`$|A \times B| = |A| \cdot |B|$ (soma repetida de blocos disjuntos).` },
      { tipo: 'Fórmula', nome: 'Subconjuntos', md: String.raw`Um conjunto com $n$ elementos tem $2^n$ subconjuntos.` },
      { tipo: 'Fórmula', nome: 'Funções', md: String.raw`$|A| = m$, $|B| = n$: $n^m$ funções $A \to B$; $n(n-1)\cdots(n-m+1)$ injetoras.` },
      { tipo: 'Teorema', nome: 'Número de divisores', md: String.raw`$n = \prod p_i^{\alpha_i} \Rightarrow d(n) = \prod (\alpha_i + 1)$.` },
      { tipo: 'Fórmula', nome: 'Algarismos distintos', md: String.raw`Números de $k$ algarismos distintos: $9 \cdot 9 \cdot 8 \cdots (11-k)$. Ex.: $3$ alg. $\to 648$; $4$ alg. $\to 4536$.` },
      { tipo: 'Fórmula', nome: 'Faixas vizinhas distintas', md: String.raw`$n$ faixas em fila, $k$ cores, vizinhas diferentes: $k(k-1)^{n-1}$.` },
      { tipo: 'Fórmula', nome: 'Senhas', md: String.raw`Comprimento $L$, alfabeto $A$: $A^L$ com repetição; $A(A-1)\cdots(A-L+1)$ sem repetição.` },
      { tipo: 'Proposição', nome: 'Divisores com restrição', md: String.raw`Divisores pares: exija expoente de $2 \ge 1$; quadrados: todos expoentes pares; múltiplos de $m$: expoentes $\ge$ os de $m$.` },
    ],
    dicas: [
      'Descreva um objeto típico e construa-o em etapas.',
      'Decida primeiro a casa mais restrita (zero na frente, paridade, vogal...).',
      'Se duas restrições interferem (ex.: o zero), divida em casos e some.',
      '"Pelo menos um" → conte o complementar.',
      'Teste o método em um caso pequeno listando tudo.',
    ],
    erros: [
      'Somar quando deveria multiplicar (e vice-versa): "e" multiplica, "ou" soma.',
      String.raw`Esquecer que o número não pode começar com $0$.`,
      'Fixar "um elemento especial" e completar livremente em problemas de "pelo menos um": gera dupla contagem.',
      'Somar casos que se sobrepõem.',
    ],
  },
};
