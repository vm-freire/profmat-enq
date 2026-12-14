import { mcOptions } from '../../lib/q.js';

// ---------- utilidades locais ----------
const MOD = 'matematica-financeira';
const r2 = (x) => Math.round(x * 100) / 100;
// formato brasileiro de dinheiro: 1234.5 -> '1.234,50'
const brl = (x) => {
  const [int, dec] = Math.abs(x).toFixed(2).split('.');
  return (x < 0 ? '-' : '') + int.replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ',' + dec;
};
const RS = (x) => 'R\\$ ' + brl(x);           // texto (fora do modo matemático)
const pct = (x) => String(r2(x)).replace('.', ',') + '%';
const tnum = (x) => String(x).replace('.', '{,}'); // número decimal dentro do LaTeX

// ---------- geradores ----------
export const geradores = {
  'md-gen-fin-simples': {
    modulo: MOD, titulo: 'Juros simples', categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const C = rng.int(5, 60) * 100, i = rng.int(1, 6), n = rng.int(2, 12);
      const J = (C * i * n) / 100, M = C + J;
      if (rng.chance(0.5)) {
        return {
          tipo: 'num',
          enunciado: 'Um capital de ' + RS(C) + ' é aplicado a juros simples de $' + i + '\\%$ ao mês durante $' + n + '$ meses. Qual o montante, em reais?',
          resposta: M,
          solucao: 'Em juros simples, $J = C\\,i\\,n = ' + C + '\\cdot ' + tnum(i / 100) + '\\cdot ' + n + ' = ' + J + '$. O montante é $M = C + J = ' + C + ' + ' + J + ' = ' + M + '$, isto é, ' + RS(M) + '.',
        };
      }
      return {
        tipo: 'num',
        enunciado: 'Aplicando ' + RS(C) + ' a juros simples de $' + i + '\\%$ ao mês, obteve-se um montante de ' + RS(M) + '. Por quantos meses o capital ficou aplicado?',
        resposta: n,
        solucao: 'Os juros foram $J = M - C = ' + J + '$. Como $J = C\\,i\\,n$, temos $n = \\dfrac{J}{C\\,i} = \\dfrac{' + J + '}{' + C + '\\cdot ' + tnum(i / 100) + '} = ' + n + '$ meses.',
      };
    },
  },
  'md-gen-fin-composto': {
    modulo: MOD, titulo: 'Montante a juros compostos', categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const C = rng.pick([1000, 2000, 2500, 4000, 5000, 8000, 10000]), i = rng.pick([2, 4, 5, 10, 20]), n = rng.int(2, 4);
      const M = r2(C * (1 + i / 100) ** n), J = r2(M - C);
      const askJ = rng.chance(0.4);
      return {
        tipo: 'num', tolerancia: 0.02,
        enunciado: 'Um capital de ' + RS(C) + ' é aplicado a juros compostos de $' + i + '\\%$ ao período, durante $' + n + '$ períodos. ' + (askJ ? 'Quanto rendeu de juros, em reais?' : 'Qual o montante final, em reais?') + ' (arredonde para centavos)',
        resposta: askJ ? J : M,
        solucao: '$M = C(1+i)^n = ' + C + '\\cdot ' + tnum(1 + i / 100) + '^{' + n + '} \\approx ' + tnum(M) + '$' + (askJ ? ', logo os juros são $M - C \\approx ' + tnum(J) + '$.' : '.') + ' Em reais: ' + RS(askJ ? J : M) + '.',
      };
    },
  },
  'md-gen-fin-taxa-equiv': {
    modulo: MOD, titulo: 'Taxas equivalentes', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const i = rng.pick([1, 1.5, 2, 2.5, 3, 4, 5]);
      const per = rng.pick([[2, 'bimestral'], [3, 'trimestral'], [6, 'semestral'], [12, 'anual']]);
      const k = per[0];
      const I = ((1 + i / 100) ** k - 1) * 100;
      const { opcoes, correta } = mcOptions(rng, pct(I), [pct(i * k), pct(i * k * 1.05), pct(I + 1), pct(((1 + i / 100) ** (k - 1) - 1) * 100), pct(((1 + i / 100) ** (k + 1) - 1) * 100)]);
      return {
        tipo: 'mc',
        enunciado: 'Qual a taxa ' + per[1] + ' equivalente, no regime de juros compostos, à taxa de $' + tnum(i) + '\\%$ ao mês? (valores aproximados)',
        opcoes, correta,
        solucao: 'Taxas equivalentes produzem o mesmo montante no mesmo prazo: $1 + I = (1 + i)^{' + k + '} = ' + tnum(1 + i / 100) + '^{' + k + '} \\approx ' + tnum(r2(1 + I / 100) === 1 + I / 100 ? 1 + I / 100 : Number((1 + I / 100).toFixed(4))) + '$. Logo $I \\approx ' + tnum(r2(I)) + '\\%$. Atenção: multiplicar a taxa por ' + k + ' (dando ' + pct(i * k) + ') é o erro clássico — isso seria juros simples.',
      };
    },
  },
  'md-gen-fin-prestacao': {
    modulo: MOD, titulo: 'Prestação de uma série uniforme', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const PV = rng.int(5, 40) * 500, i = rng.pick([1, 2, 3, 5, 10]), n = rng.int(3, 12);
      const ant = rng.chance(0.35);
      const f = (1 - (1 + i / 100) ** -n) / (i / 100);
      const P = r2(ant ? PV / (f * (1 + i / 100)) : PV / f);
      return {
        tipo: 'num', tolerancia: 0.05,
        enunciado: 'Um bem de ' + RS(PV) + ' (preço à vista) é financiado em $' + n + '$ prestações mensais iguais, ' + (ant ? 'sendo a primeira paga no ato da compra (entrada)' : 'a primeira paga um mês após a compra') + ', com juros compostos de $' + i + '\\%$ ao mês. Qual o valor de cada prestação, em reais? (arredonde para centavos)',
        resposta: P,
        solucao: 'O valor à vista é igual ao valor presente das prestações. Para prestações postecipadas, $PV = P\\cdot\\dfrac{1 - (1+i)^{-n}}{i}$. Aqui $\\dfrac{1 - ' + tnum(1 + i / 100) + '^{-' + n + '}}{' + tnum(i / 100) + '} \\approx ' + tnum(Number(f.toFixed(4))) + '$' +
          (ant ? '. Como a primeira prestação é paga no ato, cada parcela está um período mais cedo e o fator fica multiplicado por $(1+i)$: $PV = P\\cdot ' + tnum(Number(f.toFixed(4))) + '\\cdot ' + tnum(1 + i / 100) + '$' : '') +
          '. Logo $P \\approx ' + tnum(P) + '$, ou seja, ' + RS(P) + '.',
      };
    },
  },
  'md-gen-fin-desconto-parcelas': {
    modulo: MOD, titulo: 'À vista com desconto ou em 2 vezes?', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const d = rng.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), P = rng.int(4, 50) * 100;
      const i = (100 * d) / (50 - d);
      const { opcoes, correta } = mcOptions(rng, pct(i), [pct(d), pct(2 * d), pct((100 * d) / (100 - d)), pct((100 * d) / (50 + d))],
        { fill: () => pct(i + rng.intExcept(-5, 5, [0])) });
      const av = (P * (100 - d)) / 100;
      return {
        tipo: 'mc',
        enunciado: 'Uma loja vende um produto por ' + RS(P) + ', que pode ser pago à vista com $' + d + '\\%$ de desconto ou em duas parcelas iguais de ' + RS(P / 2) + ', a primeira no ato da compra e a segunda um mês depois. A taxa mensal de juros embutida na venda parcelada é, aproximadamente,',
        opcoes, correta,
        solucao: 'À vista paga-se ' + RS(av) + '. No parcelado, paga-se ' + RS(P / 2) + ' no ato; então, na prática, o cliente financia $' + tnum(av) + ' - ' + tnum(P / 2) + ' = ' + tnum(av - P / 2) + '$ reais e devolve ' + RS(P / 2) + ' um mês depois. A taxa é $i = \\dfrac{' + tnum(P / 2) + '}{' + tnum(av - P / 2) + '} - 1 \\approx ' + tnum(r2(i)) + '\\%$. (Em geral, com desconto $d$, $i = \\frac{d}{0{,}5 - d}$.)',
      };
    },
  },
  'md-gen-fin-sac': {
    modulo: MOD, titulo: 'Prestação no sistema SAC', categoria: 'calculo', dificuldade: 2,
    gen: (rng) => {
      const n = rng.int(4, 10), A = rng.int(5, 30) * 100, PV = A * n, i = rng.int(1, 5), k = rng.int(1, n);
      const saldo = PV - (k - 1) * A, J = (saldo * i) / 100, P = A + J;
      return {
        tipo: 'num',
        enunciado: 'Um empréstimo de ' + RS(PV) + ' será pago pelo Sistema de Amortização Constante (SAC) em $' + n + '$ prestações mensais, com juros de $' + i + '\\%$ ao mês. Qual o valor da $' + k + '$ª prestação, em reais?',
        resposta: P,
        solucao: 'No SAC a amortização é constante: $A = \\dfrac{' + PV + '}{' + n + '} = ' + A + '$. Antes da ' + k + 'ª prestação o saldo devedor é $' + PV + ' - ' + (k - 1) + '\\cdot ' + A + ' = ' + saldo + '$, que gera juros de $' + tnum(i / 100) + '\\cdot ' + saldo + ' = ' + tnum(J) + '$. A prestação é amortização + juros: $' + A + ' + ' + tnum(J) + ' = ' + tnum(P) + '$.',
      };
    },
  },
};

// ---------- ENQ (inéditas, estilo ENQ) ----------
export const enq = [
  {
    id: 'md-enq-fin-01', modulo: MOD, tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: String.raw`Uma geladeira custa R\$ 1.000,00. O cliente pode pagar à vista com $4\%$ de desconto ou em duas parcelas de R\$ 500,00, a primeira no ato da compra e a segunda 30 dias depois. A taxa mensal de juros cobrada no pagamento parcelado é aproximadamente`,
    opcoes: ['$8{,}70\\%$', '$4{,}00\\%$', '$8{,}00\\%$', '$4{,}17\\%$', '$9{,}09\\%$'],
    correta: 0,
    solucao: String.raw`À vista: R\$ 960,00. No parcelado o cliente paga 500 no ato, ou seja, fica devendo $960 - 500 = 460$ e paga 500 um mês depois. Então $460(1+i) = 500$, $i = \frac{40}{460} \approx 8{,}70\%$. A alternativa $8\%$ comete o erro de dividir os 40 reais de juros por 500; $4{,}17\%$ divide 40 por 960.`,
  },
  {
    id: 'md-enq-fin-02', modulo: MOD, tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: String.raw`O rotativo de um cartão de crédito cobra juros compostos de $10\%$ ao mês. Sabendo que $1{,}1^{11} \approx 2{,}8531$ e $1{,}1^{12} \approx 3{,}1384$, a taxa anual efetiva equivalente é aproximadamente`,
    opcoes: ['$213{,}84\\%$', '$120{,}00\\%$', '$185{,}31\\%$', '$313{,}84\\%$', '$110{,}00\\%$'],
    correta: 0,
    solucao: String.raw`$1 + I = (1{,}1)^{12} \approx 3{,}1384$, logo $I \approx 2{,}1384 = 213{,}84\%$. O valor $120\%$ seria a taxa proporcional (juros simples); $313{,}84\%$ esquece de subtrair 1.`,
  },
  {
    id: 'md-enq-fin-03', modulo: MOD, tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: String.raw`Uma pessoa deposita R\$ 100,00 no fim de cada mês, durante 12 meses, numa aplicação que rende $1\%$ ao mês (juros compostos). Use $1{,}01^{12} \approx 1{,}126825$. Imediatamente após o 12º depósito, o saldo é aproximadamente`,
    opcoes: ['R\\$ 1.268,25', 'R\\$ 1.200,00', 'R\\$ 1.280,93', 'R\\$ 1.352,19', 'R\\$ 1.212,00'],
    correta: 0,
    solucao: String.raw`O saldo é o valor futuro de uma série uniforme: $VF = P\dfrac{(1+i)^n - 1}{i} = 100\cdot\dfrac{0{,}126825}{0{,}01} = 1268{,}25$. (O 1º depósito rende 11 meses, o último não rende nada; somando a PG $100(1 + 1{,}01 + \cdots + 1{,}01^{11})$ chega-se ao mesmo valor.) A opção R\$ 1.280,93 corresponde a depósitos no início de cada mês.`,
  },
  {
    id: 'md-enq-fin-04', modulo: MOD, tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: String.raw`Uma dívida consiste em dois pagamentos: R\$ 1.100,00 daqui a um mês e R\$ 1.210,00 daqui a dois meses. Com juros compostos de $10\%$ ao mês, o devedor deseja quitá-la com um único pagamento **hoje**. O valor desse pagamento é`,
    opcoes: ['R\\$ 2.000,00', 'R\\$ 2.310,00', 'R\\$ 2.100,00', 'R\\$ 1.900,00', 'R\\$ 2.079,00'],
    correta: 0,
    solucao: String.raw`Leve cada valor para a data 0 dividindo por $(1{,}1)^k$: $\frac{1100}{1{,}1} + \frac{1210}{1{,}21} = 1000 + 1000 = 2000$. Somar 1.100 + 1.210 = 2.310 ignora que os valores estão em datas diferentes.`,
  },
  {
    id: 'md-enq-fin-05', modulo: MOD, tipo: 'aberta', categoria: 'calculo', dificuldade: 3, valor: 1.25,
    enunciado: String.raw`Uma pessoa quer, ao se aposentar, receber uma renda mensal de R\$ 1.000,00 **para sempre**, a primeira um mês após a data da aposentadoria. A aplicação rende juros compostos de $1\%$ ao mês. Use $1{,}01^{120} \approx 3{,}3004$.`,
    itens: [
      { enunciado: String.raw`(a) Mostre que o saldo necessário na data da aposentadoria é R\$ 100.000,00.`, valor: 0.5,
        solucao: String.raw`O saldo deve ser o valor presente da perpetuidade: $VP = \sum_{k\ge1}\frac{1000}{1{,}01^k}$, série geométrica de 1º termo $\frac{1000}{1{,}01}$ e razão $\frac{1}{1{,}01}$, logo $VP = \dfrac{1000/1{,}01}{1 - 1/1{,}01} = \dfrac{1000}{0{,}01} = 100\,000$. Intuição: 100 mil reais rendem exatamente 1.000 por mês, e o principal nunca é tocado.` },
      { enunciado: String.raw`(b) Para formar esse saldo, ela fará 120 depósitos mensais iguais, o último exatamente na data da aposentadoria. Calcule o valor de cada depósito.`, valor: 0.75,
        solucao: String.raw`Na data do último depósito, o saldo é o valor futuro da série: $P\cdot\dfrac{1{,}01^{120} - 1}{0{,}01} = 100\,000$. Logo $P = \dfrac{100\,000\cdot 0{,}01}{1{,}01^{120} - 1} \approx \dfrac{1000}{2{,}3004} \approx 434{,}71$. Cada depósito é de aproximadamente R\$ 434,71.` },
    ],
    rubrica: ['(a) 0,25: modela como soma infinita de valores descontados', '(a) 0,25: soma a série geométrica e obtém 100.000', '(b) 0,25: usa o valor futuro da série na data correta', '(b) 0,25: monta a equação P·(1,01^120 − 1)/0,01 = 100000', '(b) 0,25: obtém ≈ 434,71'],
    solucao: String.raw`Problema típico de planejamento: perpetuidade (série infinita) + valor futuro de série uniforme.`,
  },
  {
    id: 'md-enq-fin-06', modulo: MOD, tipo: 'aberta', categoria: 'calculo', dificuldade: 3, valor: 1.25,
    enunciado: String.raw`Um empréstimo de R\$ 3.000,00 será pago em 3 prestações mensais, a primeira um mês após o empréstimo, com juros compostos de $10\%$ ao mês. Use $1{,}1^3 = 1{,}331$.`,
    itens: [
      { enunciado: String.raw`(a) Monte a planilha do Sistema de Amortização Constante (SAC): amortização, juros, prestação e saldo devedor em cada mês.`, valor: 0.5,
        solucao: String.raw`Amortização constante $A = 1000$. Mês 1: juros $0{,}1\cdot 3000 = 300$, prestação 1300, saldo 2000. Mês 2: juros 200, prestação 1200, saldo 1000. Mês 3: juros 100, prestação 1100, saldo 0. Total de juros: 600.` },
      { enunciado: String.raw`(b) Calcule a prestação no Sistema Price (prestações constantes) e o total de juros pagos.`, valor: 0.5,
        solucao: String.raw`$3000 = P\cdot\dfrac{1 - 1{,}1^{-3}}{0{,}1} \Rightarrow P = \dfrac{3000\cdot 0{,}1\cdot 1{,}331}{1{,}331 - 1} = \dfrac{399{,}3}{0{,}331} \approx 1206{,}34$. Total pago $\approx 3619{,}03$; juros $\approx 619{,}03$.` },
      { enunciado: String.raw`(c) Explique por que o total de juros é menor no SAC, mesmo com a mesma taxa.`, valor: 0.25,
        solucao: String.raw`Juros de cada mês incidem sobre o saldo devedor. No SAC, a dívida é amortizada mais rapidamente no início (no Price, as primeiras prestações são quase só juros), então o saldo devedor é menor em todos os meses intermediários e os juros totais são menores. Não é "mais barato" em valor presente: os dois planos são equivalentes à taxa de 10%.` },
    ],
    rubrica: ['(a) 0,5: planilha SAC correta (0,25 se só as prestações)', '(b) 0,25: fórmula do Price correta', '(b) 0,25: P ≈ 1206,34 e juros ≈ 619,03', '(c) 0,25: argumento sobre saldo devedor'],
    solucao: String.raw`Comparação clássica SAC × Price.`,
  },
  {
    id: 'md-enq-fin-07', modulo: MOD, tipo: 'aberta', categoria: 'calculo', dificuldade: 3, valor: 1.25,
    enunciado: String.raw`Uma televisão custa R\$ 3.100,00 à vista, ou pode ser paga com entrada de R\$ 1.000,00 mais duas parcelas mensais de R\$ 1.210,00 (a primeira um mês após a compra).`,
    itens: [
      { enunciado: String.raw`(a) Escreva a equação que determina a taxa mensal $i$ de juros compostos do plano parcelado, usando $x = \frac{1}{1+i}$.`, valor: 0.5,
        solucao: String.raw`Igualando valores na data da compra: $3100 = 1000 + 1210x + 1210x^2$, isto é, $1210x^2 + 1210x - 2100 = 0$, ou, dividindo por 10, $121x^2 + 121x - 210 = 0$.` },
      { enunciado: String.raw`(b) Resolva a equação e determine $i$.`, valor: 0.5,
        solucao: String.raw`$\Delta = 121^2 + 4\cdot 121\cdot 210 = 14641 + 101640 = 116281 = 341^2$. A raiz positiva é $x = \frac{-121 + 341}{242} = \frac{220}{242} = \frac{10}{11}$. Logo $1 + i = \frac{11}{10}$, $i = 10\%$ ao mês.` },
      { enunciado: String.raw`(c) Um comprador tem o dinheiro e consegue aplicá-lo a $8\%$ ao mês. Ele deve comprar à vista ou parcelado? Justifique.`, valor: 0.25,
        solucao: String.raw`À vista. Parcelar equivale a tomar emprestado a $10\%$ ao mês, enquanto o dinheiro dele só rende $8\%$; o empréstimo custa mais do que a aplicação rende. (Equivalentemente: a $8\%$, o valor presente do parcelado, $1000 + \frac{1210}{1{,}08} + \frac{1210}{1{,}08^2} \approx 3157{,}75$, supera 3.100.)` },
    ],
    rubrica: ['(a) 0,5: equação de equivalência correta na data 0', '(b) 0,25: resolve a equação do 2º grau', '(b) 0,25: conclui i = 10%', '(c) 0,25: compara as taxas (ou os valores presentes) e decide à vista'],
    solucao: String.raw`Toda comparação de planos se resume a levar os valores para a mesma data.`,
  },
];

// ---------- figura ----------
const FIG = `<svg viewBox="0 0 440 170" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="fin-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0,0 L10,5 L0,10 z" fill="var(--accent)"/>
    </marker>
  </defs>
  <line x1="30" y1="100" x2="420" y2="100" stroke="currentColor" stroke-width="2"/>
  <g fill="currentColor" font-size="12" text-anchor="middle">
    <line x1="50" y1="94" x2="50" y2="106" stroke="currentColor" stroke-width="2"/><text x="50" y="124">0</text>
    <line x1="140" y1="94" x2="140" y2="106" stroke="currentColor" stroke-width="2"/><text x="140" y="124">1</text>
    <line x1="230" y1="94" x2="230" y2="106" stroke="currentColor" stroke-width="2"/><text x="230" y="124">2</text>
    <line x1="320" y1="94" x2="320" y2="106" stroke="currentColor" stroke-width="2"/><text x="320" y="124">3</text>
    <line x1="410" y1="94" x2="410" y2="106" stroke="currentColor" stroke-width="2"/><text x="410" y="124">4</text>
    <text x="230" y="150" fill="var(--ink-2)">tempo (períodos)</text>
  </g>
  <path d="M60,85 Q140,30 220,85" fill="none" stroke="var(--accent)" stroke-width="2" marker-end="url(#fin-ar)"/>
  <text x="140" y="40" fill="var(--accent)" font-size="13" text-anchor="middle">× (1+i)²  (para o futuro)</text>
  <path d="M310,115 Q230,165 150,115" fill="none" stroke="var(--accent-2)" stroke-width="2" marker-end="url(#fin-ar)"/>
  <text x="330" y="160" fill="var(--accent-2)" font-size="13" text-anchor="middle">÷ (1+i)²  (para o passado)</text>
</svg>`;

// ---------- módulo ----------
export default {
  id: MOD,
  titulo: 'Matemática financeira',
  nivel: 3,
  duracao: 60,
  resumo: 'Juros simples e compostos, taxas equivalentes, valor do dinheiro no tempo, equivalência de fluxos, séries uniformes, perpetuidades e os sistemas SAC e Price.',
  objetivos: [
    'Distinguir juros simples (PA) de juros compostos (PG)',
    'Converter taxas: proporcionais, equivalentes, nominais e efetivas',
    'Transportar valores no tempo e comparar planos de pagamento numa mesma data',
    'Deduzir e aplicar as fórmulas de valor presente e futuro de séries uniformes e de perpetuidades',
    'Montar planilhas dos sistemas SAC e Price e compará-los',
  ],
  secoes: [
    { tipo: 'texto', titulo: 'Dinheiro tem "idade"', md: String.raw`Você prefere receber R\$ 100,00 hoje ou daqui a um ano? Quase todo mundo responde "hoje" — e com razão: com o dinheiro na mão você pode aplicá-lo e ter **mais** do que 100 daqui a um ano.

Essa é a ideia mais importante do módulo: **um valor só tem significado junto com a data em que está.** R\$ 100,00 hoje e R\$ 100,00 daqui a um ano são quantias *diferentes*. Os **juros** são justamente o "preço do tempo": o aluguel que se paga para usar o dinheiro de outra pessoa durante um período.

Tudo o que vamos fazer — juros, prestações, comparação de planos — é aplicação direta de PA e PG (Módulos 2 e 3). Se você entendeu progressões, já sabe matemática financeira; só falta o vocabulário.` },
    { tipo: 'definicao', titulo: 'Vocabulário básico', md: String.raw`- **Capital** ($C$) ou **valor presente**: a quantia na data inicial.
- **Taxa de juros** ($i$): fração do capital paga por período. $5\%$ ao mês significa $i = 0{,}05$ por mês.
- **Período**: a unidade de tempo da taxa (dia, mês, ano…).
- **Juros** ($J$): a remuneração pelo uso do dinheiro.
- **Montante** ($M$) ou **valor futuro**: capital + juros, $M = C + J$.

**Regra de ouro:** taxa e prazo devem estar na **mesma unidade**. Taxa mensal com prazo em meses; taxa anual com prazo em anos.` },
    { tipo: 'teorema', titulo: 'Juros simples: uma PA', md: String.raw`No regime de **juros simples**, os juros de cada período incidem **só sobre o capital inicial**. Assim, a cada período soma-se a mesma quantia $Ci$, e os montantes formam uma PA de razão $Ci$:
$$J = C\,i\,n, \qquad M = C(1 + i\,n).$$`,
      prova: String.raw`Após 1 período, $M_1 = C + Ci$. Após 2, $M_2 = M_1 + Ci = C + 2Ci$. Em geral, $M_{n+1} = M_n + Ci$, que é uma PA de primeiro termo $M_0 = C$ e razão $Ci$; pelo termo geral da PA, $M_n = C + nCi = C(1 + in)$.` },
    { tipo: 'teorema', titulo: 'Juros compostos: uma PG', md: String.raw`No regime de **juros compostos**, os juros de cada período incidem sobre o **montante acumulado** até então ("juros sobre juros"). A cada período o montante é **multiplicado** por $1 + i$, e os montantes formam uma PG de razão $1 + i$:
$$M = C(1 + i)^n.$$
O número $1 + i$ é o **fator de capitalização**. É o regime usado na prática (bancos, financiamentos, ENQ). Salvo aviso, **juros = juros compostos**.`,
      prova: String.raw`Por indução. $M_0 = C = C(1+i)^0$. Se $M_k = C(1+i)^k$, o montante seguinte é o anterior mais os juros sobre ele: $M_{k+1} = M_k + iM_k = M_k(1+i) = C(1+i)^{k+1}$. $\blacksquare$` },
    { tipo: 'exemplo', titulo: 'Exemplo 1 — Simples × compostos', md: String.raw`Aplicam-se R\$ 1.000,00 a $10\%$ ao ano durante 3 anos. Compare os montantes nos dois regimes.`,
      solucao: String.raw`**Simples:** os juros são sempre $10\%$ de 1000, isto é, 100 por ano. $M = 1000(1 + 0{,}1\cdot 3) = 1300$.

**Compostos:** ano 1: $1000\cdot 1{,}1 = 1100$; ano 2: $1100\cdot 1{,}1 = 1210$; ano 3: $1210\cdot 1{,}1 = 1331$. Ou direto: $M = 1000\cdot 1{,}1^3 = 1331$.

A diferença (31 reais) são os "juros sobre juros": no 2º ano rendem-se 10 reais sobre os 100 de juros do 1º ano, e assim por diante. Com o tempo, a PG deixa a PA para trás — veja no gráfico interativo.` },
    { tipo: 'widget', widget: 'JurosComparador', props: { C: 1000, i: 10, n: 10 } },
    { tipo: 'quiz', pergunta: String.raw`Um capital aplicado a juros compostos de $20\%$ ao ano, após 2 anos, terá crescido`, opcoes: ['$40\\%$', '$44\\%$', '$20\\%$', '$42\\%$'], correta: 1,
      explicacao: String.raw`$1{,}2^2 = 1{,}44$: crescimento de $44\%$. Os $4\%$ extras são juros sobre os juros do 1º ano ($20\%$ de $20\%$).` },
    { tipo: 'atencao', md: String.raw`**Para prazos menores que um período, os juros simples rendem mais!** Se $0 < n < 1$, então $(1+i)^n < 1 + in$ (a curva exponencial fica abaixo da reta entre $n = 0$ e $n = 1$). Para $n = 1$ são iguais; para $n > 1$, compostos rendem mais. Muitas questões conceituais do ENQ exploram exatamente isso.` },
    { tipo: 'definicao', titulo: 'Taxas equivalentes, nominais e efetivas', md: String.raw`Duas taxas são **equivalentes** quando, aplicadas ao mesmo capital pelo mesmo prazo, produzem o mesmo montante. Em juros compostos, se $i$ é a taxa de um período curto e $I$ a de um período $k$ vezes maior:
$$1 + I = (1 + i)^k.$$
Já uma **taxa nominal** é uma taxa "de fachada", dada numa unidade mas capitalizada em outra, como "$12\%$ ao ano com capitalização mensal". Ela deve ser convertida **proporcionalmente** para o período de capitalização ($12\% / 12 = 1\%$ ao mês); a partir daí, calcula-se a **taxa efetiva** pela equivalência.` },
    { tipo: 'exemplo', titulo: 'Exemplo 2 — Convertendo taxas', md: String.raw`(a) Qual a taxa anual equivalente a $10\%$ ao semestre? (b) Qual a taxa efetiva anual de "$12\%$ ao ano, capitalizados mensalmente"?`,
      solucao: String.raw`(a) Um ano tem 2 semestres: $1 + I = 1{,}1^2 = 1{,}21$, logo $I = 21\%$ ao ano (não $20\%$!).

(b) A taxa nominal vira $1\%$ ao mês. A efetiva anual é $1 + I = 1{,}01^{12} \approx 1{,}1268$, isto é, $I \approx 12{,}68\%$ ao ano. A taxa "anunciada" de $12\%$ esconde um pouco mais.

Para ir no sentido contrário (da maior para a menor), extraia a raiz: a taxa mensal equivalente a $12\%$ ao ano efetivos é $1{,}12^{1/12} - 1 \approx 0{,}949\%$ ao mês.` },
    { tipo: 'quiz', pergunta: String.raw`A taxa trimestral equivalente a $2\%$ ao mês (juros compostos) é`, opcoes: ['exatamente $6\\%$', 'um pouco mais que $6\\%$', 'um pouco menos que $6\\%$', '$8\\%$'], correta: 1,
      explicacao: String.raw`$1{,}02^3 = 1{,}061208$: cerca de $6{,}12\%$ ao trimestre — um pouco mais que os $6\%$ da conta proporcional.` },
    { tipo: 'teorema', titulo: 'Transportando valores no tempo', md: String.raw`À taxa $i$ por período (juros compostos), uma quantia $V$ na data $t$ equivale a
$$V\cdot(1+i)^{k} \text{ na data } t + k \qquad\text{e a}\qquad \frac{V}{(1+i)^{k}} \text{ na data } t - k.$$
Levar para o futuro: **multiplicar** por $(1+i)^k$. Trazer para o passado ("descontar"): **dividir** por $(1+i)^k$.

**Consequência fundamental:** dois fluxos de pagamentos só podem ser comparados (ou somados) depois de levados para **uma mesma data** (a *data focal*). E, em juros compostos, se dois fluxos são equivalentes numa data focal, são equivalentes em qualquer outra.`,
      prova: String.raw`O primeiro fato é a fórmula do montante: $V$ aplicado por $k$ períodos vira $V(1+i)^k$; reciprocamente, a quantia que aplicada por $k$ períodos vira $V$ é $V/(1+i)^k$.

Para a mudança de data focal: se os fluxos têm valores $A$ e $B$ na data $t$ com $A = B$, então na data $t + s$ (com $s$ positivo ou negativo) seus valores são somas de parcelas todas multiplicadas pelo mesmo fator $(1+i)^s$, ou seja, $A(1+i)^s$ e $B(1+i)^s$, que continuam iguais. (Em juros simples isso **falha**, e por isso o regime simples não serve para equivalência de fluxos.)` },
    { tipo: 'figura', svg: FIG, legenda: 'Na linha do tempo, andar k períodos para a direita multiplica por (1+i)^k; para a esquerda, divide.' },
    { tipo: 'exemplo', titulo: 'Exemplo 3 — Trocando uma dívida', md: String.raw`Uma dívida será paga com R\$ 1.100,00 daqui a 1 mês e R\$ 1.210,00 daqui a 2 meses, a juros de $10\%$ ao mês. (a) Qual o pagamento único equivalente hoje? (b) E daqui a 3 meses?`,
      solucao: String.raw`(a) Traga cada valor para a data 0: $\frac{1100}{1{,}1} + \frac{1210}{1{,}1^2} = 1000 + 1000 = 2000$ reais.

(b) Pode-se levar os 2000 de hoje para a data 3: $2000\cdot 1{,}1^3 = 2662$. Conferindo diretamente: $1100\cdot 1{,}1^2 + 1210\cdot 1{,}1 = 1331 + 1331 = 2662$. Confere. — a data focal não altera a equivalência.

Somar $1100 + 1210 = 2310$ e dizer que "a dívida é 2310" é o erro número 1: são valores em datas diferentes.` },
    { tipo: 'widget', widget: 'LinhaDoTempo', props: {} },
    { tipo: 'exemplo', titulo: 'Exemplo 4 — À vista ou parcelado? (clássico do ENQ)', md: String.raw`Uma loja oferece: à vista com $10\%$ de desconto, ou em 2 parcelas iguais (uma no ato e outra em 30 dias), sem desconto. Qual a taxa mensal de juros do parcelamento?`,
      solucao: String.raw`Suponha preço 100 (o resultado não depende do preço). À vista: 90. Parcelado: 50 agora e 50 daqui a um mês.

Truque: quem paga parcelado entrega 50 no ato; comparando com o à vista, é como se ele **devesse** $90 - 50 = 40$ e pagasse 50 um mês depois. Então $40(1+i) = 50$, logo $1 + i = 1{,}25$ e $i = 25\%$ ao mês!

Muita gente responde "$10\%$" — mas os 10 reais de juros são pagos sobre uma dívida de apenas 40, não de 100 ou 90.` },
    { tipo: 'quiz', pergunta: String.raw`Com juros de $10\%$ ao mês, qual plano é mais vantajoso para o comprador: (I) R\$ 1.050,00 à vista; (II) três parcelas de R\$ 400,00 (ato, 1 e 2 meses); (III) entrada de R\$ 200,00 mais duas parcelas de R\$ 480,00 (1 e 2 meses)?`, opcoes: ['I', 'II', 'III', 'São todos equivalentes'], correta: 2,
      explicacao: String.raw`Valores na data 0: (II) $400 + \frac{400}{1{,}1} + \frac{400}{1{,}21} \approx 1094{,}21$; (III) $200 + \frac{480}{1{,}1} + \frac{480}{1{,}21} \approx 1033{,}06$; (I) $1050$. O menor valor presente é o do plano III.` },
    { tipo: 'teorema', titulo: 'Séries uniformes (anuidades)', md: String.raw`Considere $n$ pagamentos iguais a $P$, nas datas $1, 2, \dots, n$ (série **postecipada**), à taxa $i$. Então o valor presente (na data 0) e o valor futuro (na data $n$) são
$$VP = P\cdot\frac{1 - (1+i)^{-n}}{i}, \qquad VF = P\cdot\frac{(1+i)^n - 1}{i}.$$
- Série **antecipada** (pagamentos nas datas $0, 1, \dots, n-1$, "com entrada"): multiplique por $(1+i)$.
- **Perpetuidade** (infinitos pagamentos nas datas $1, 2, 3, \dots$): $VP = \dfrac{P}{i}$.`,
      prova: String.raw`Trazendo cada pagamento para a data 0:
$$VP = \frac{P}{1+i} + \frac{P}{(1+i)^2} + \cdots + \frac{P}{(1+i)^n}.$$
É a soma de uma PG com primeiro termo $\frac{P}{1+i}$ e razão $q = \frac{1}{1+i}$. Pela fórmula da soma,
$$VP = \frac{P}{1+i}\cdot\frac{1 - (1+i)^{-n}}{1 - \frac{1}{1+i}} = \frac{P}{1+i}\cdot\frac{1 - (1+i)^{-n}}{\frac{i}{1+i}} = P\,\frac{1 - (1+i)^{-n}}{i}.$$
O valor futuro é o presente levado à data $n$: $VF = VP\,(1+i)^n = P\frac{(1+i)^n - 1}{i}$. Na antecipada, cada pagamento ocorre um período antes, então todos os valores ficam multiplicados por $(1+i)$. Na perpetuidade, como $0 < q = \frac{1}{1+i} < 1$, a série geométrica infinita converge: $VP = \frac{P/(1+i)}{1 - 1/(1+i)} = \frac{P}{i}$. $\blacksquare$` },
    { tipo: 'exemplo', titulo: 'Exemplo 5 — Calculando a prestação', md: String.raw`Um carro de R\$ 10.000,00 é financiado em 12 prestações mensais iguais, a primeira um mês após a compra, a $2\%$ ao mês. Qual a prestação? (Use $1{,}02^{12} \approx 1{,}26824$.)`,
      solucao: String.raw`O valor à vista é o valor presente das prestações:
$$10000 = P\cdot\frac{1 - 1{,}02^{-12}}{0{,}02}.$$
Como $1{,}02^{-12} \approx \frac{1}{1{,}26824} \approx 0{,}78849$, o fator vale $\frac{0{,}21151}{0{,}02} \approx 10{,}5753$. Logo $P \approx \frac{10000}{10{,}5753} \approx 945{,}60$ reais.

Repare: o total pago é $12\cdot 945{,}60 \approx 11\,347{,}20$ — mas **não** faz sentido dizer que os juros foram "1.347,20 sobre 10.000 em um ano, ou seja, $13{,}5\%$"; a dívida foi diminuindo ao longo do ano.` },
    { tipo: 'dica', md: String.raw`**Monte sempre a linha do tempo.** Antes de qualquer fórmula, desenhe as datas e coloque cada valor no seu lugar. Escolha a data focal mais conveniente (geralmente a data 0 ou a do último pagamento) e escreva: "soma dos valores do plano A na data focal = soma dos valores do plano B na data focal". Para séries, a fórmula $VP = P\frac{1 - (1+i)^{-n}}{i}$ coloca o valor presente **um período antes** do primeiro pagamento — se houver entrada ou carência, ajuste multiplicando ou dividindo por $(1+i)$.` },
    { tipo: 'quiz', pergunta: String.raw`Um imóvel rende um aluguel líquido de R\$ 2.000,00 por mês, para sempre. Com taxa de $0{,}5\%$ ao mês, o valor justo do imóvel hoje é`, opcoes: ['R\\$ 400.000,00', 'R\\$ 200.000,00', 'R\\$ 24.000,00', 'R\\$ 4.000.000,00'], correta: 0,
      explicacao: String.raw`Perpetuidade: $VP = \frac{P}{i} = \frac{2000}{0{,}005} = 400\,000$.` },
    { tipo: 'definicao', titulo: 'Sistemas de amortização: SAC e Price', md: String.raw`Num financiamento, cada prestação tem duas partes: **juros** (calculados sobre o **saldo devedor** do período) e **amortização** (o que de fato abate a dívida):
$$\text{prestação} = \text{juros} + \text{amortização}, \qquad \text{juros}_k = i\cdot(\text{saldo devedor antes da } k\text{-ésima prestação}).$$
- **SAC (Sistema de Amortização Constante):** a amortização é sempre a mesma, $A = \frac{PV}{n}$. Os juros caem a cada mês, e as prestações também.
- **Price (Sistema Francês):** as prestações são todas iguais, $P = PV\cdot\frac{i}{1 - (1+i)^{-n}}$. No início quase tudo é juros; a amortização cresce em PG de razão $1 + i$.` },
    { tipo: 'teorema', titulo: 'No SAC, as prestações formam uma PA', md: String.raw`No SAC com dívida $PV$, $n$ prestações e taxa $i$, sendo $A = PV/n$, a $k$-ésima prestação é
$$P_k = A + i\,A\,(n - k + 1),$$
logo $(P_k)$ é uma PA decrescente de razão $-iA$, e o total de juros é $i\,A\,\frac{n(n+1)}{2}$.`,
      prova: String.raw`Antes da $k$-ésima prestação já foram amortizadas $k-1$ parcelas de $A$, então o saldo é $PV - (k-1)A = nA - (k-1)A = (n - k + 1)A$. Os juros são $i(n-k+1)A$ e a prestação é $A + i(n-k+1)A$. De $P_k$ para $P_{k+1}$, o fator $(n - k + 1)$ diminui 1, então a prestação diminui $iA$: PA de razão $-iA$. Somando os juros: $iA(n + (n-1) + \cdots + 1) = iA\frac{n(n+1)}{2}$.` },
    { tipo: 'exemplo', titulo: 'Exemplo 6 — Planilhas SAC e Price', md: String.raw`Monte as planilhas de um empréstimo de R\$ 12.000,00 em 4 prestações mensais a $5\%$ ao mês, nos sistemas SAC e Price.`,
      solucao: String.raw`**SAC:** $A = 3000$.

| mês | saldo antes | juros | amortização | prestação |
|---|---|---|---|---|
| 1 | 12000 | 600 | 3000 | 3600 |
| 2 | 9000 | 450 | 3000 | 3450 |
| 3 | 6000 | 300 | 3000 | 3300 |
| 4 | 3000 | 150 | 3000 | 3150 |

Prestações em PA de razão $-150 = -0{,}05\cdot 3000$; juros totais 1500.

**Price:** $P = 12000\cdot\frac{0{,}05}{1 - 1{,}05^{-4}} \approx 3384{,}14$. Mês 1: juros 600, amortização 2784,14, saldo 9215,86. Mês 2: juros 460,79, amortização 2923,35, saldo 6292,51; e assim por diante. Total pago $\approx 13\,536{,}57$, juros $\approx 1536{,}57$ — mais que no SAC, porque a dívida cai mais devagar no começo. Use o simulador abaixo para ver as tabelas completas.` },
    { tipo: 'widget', widget: 'AmortizacaoPriceSAC', props: {} },
    { tipo: 'atencao', md: String.raw`**Armadilhas frequentes:** (1) somar ou comparar valores em datas diferentes; (2) "dividir a taxa" em juros compostos ($2\%$ ao mês **não** é $24\%$ ao ano); (3) esquecer que a fórmula $VP = P\frac{1-(1+i)^{-n}}{i}$ pressupõe o primeiro pagamento **um período depois** — com entrada, o fator é multiplicado por $(1+i)$; (4) achar que o SAC é "mais barato" porque paga menos juros: à taxa do contrato, SAC e Price têm **o mesmo** valor presente (ambos valem a dívida).` },
    { tipo: 'exemplo', titulo: 'Exemplo 7 — Taxa de um parcelamento com 3 pagamentos (nível ENQ)', md: String.raw`Um produto custa R\$ 310,00 à vista, ou entrada de R\$ 100,00 mais 2 parcelas mensais de R\$ 121,00. Qual a taxa mensal de juros?`,
      solucao: String.raw`Na data 0: $310 = 100 + \frac{121}{1+i} + \frac{121}{(1+i)^2}$. Com $x = \frac{1}{1+i}$: $121x^2 + 121x - 210 = 0$.

$\Delta = 121^2 + 4\cdot 121\cdot 210 = 116281 = 341^2$, então $x = \frac{-121 + 341}{242} = \frac{10}{11}$ (a outra raiz é negativa e não serve). Logo $1 + i = 1{,}1$ e $i = 10\%$ ao mês.

Com mais parcelas, a equação tem grau maior e geralmente só se resolve numericamente — por isso o ENQ costuma dar valores "redondos" como estes, ou pedir apenas a equação.` },
  ],
  pontosChave: [
    { ideia: 'Juros simples: M = C(1 + in), montantes em PA', termos: ['juros simples', '1 + in', '1+in', 'pa', 'capital inicial'] },
    { ideia: 'Juros compostos: M = C(1 + i)^n, montantes em PG (juros sobre juros)', termos: ['juros compostos', '(1+i)^n', '(1 + i)^n', 'pg', 'juros sobre juros'] },
    { ideia: 'Taxas equivalentes: 1 + I = (1 + i)^k; taxa nominal se converte proporcionalmente', termos: ['equivalente', 'nominal', 'efetiva', '(1+i)^k', 'proporcional'] },
    { ideia: 'Valor do dinheiro no tempo: só se comparam valores na mesma data; multiplicar ou dividir por (1+i)^k', termos: ['data focal', 'mesma data', 'valor presente', 'transportar', 'descontar'] },
    { ideia: 'Série uniforme: VP = P(1 - (1+i)^(-n))/i; perpetuidade VP = P/i', termos: ['serie uniforme', 'prestacao', 'anuidade', 'perpetuidade', 'p/i'] },
    { ideia: 'SAC tem amortização constante e prestações em PA; Price tem prestações constantes', termos: ['sac', 'price', 'amortizacao', 'saldo devedor'] },
  ],
  questoes: [
    { id: 'md-fin-q01', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Um capital de R\$ 2.000,00 é aplicado a juros **simples** de $3\%$ ao mês durante 5 meses. O montante é`,
      opcoes: ['R\\$ 2.300,00', 'R\\$ 2.318,55', 'R\\$ 2.030,00', 'R\\$ 2.600,00', 'R\\$ 2.150,00'], correta: 0,
      solucao: String.raw`$M = 2000(1 + 0{,}03\cdot 5) = 2000\cdot 1{,}15 = 2300$. (R\$ 2.318,55 seria o montante a juros compostos.)` },
    { id: 'md-fin-q02', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Qual o montante, em reais, de R\$ 1.000,00 aplicados a juros compostos de $10\%$ ao ano por 2 anos?`, resposta: 1210,
      solucao: String.raw`$M = 1000\cdot 1{,}1^2 = 1210$.` },
    { id: 'md-fin-q03', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`A taxa anual equivalente a $10\%$ ao semestre, em juros compostos, é`,
      opcoes: ['$21\\%$', '$20\\%$', '$10\\%$', '$22\\%$', '$12\\%$'], correta: 0,
      solucao: String.raw`$1{,}1^2 = 1{,}21$, logo $21\%$ ao ano.` },
    { id: 'md-fin-q04', tipo: 'mc', categoria: 'conceito', dificuldade: 1,
      enunciado: String.raw`Ao longo dos períodos, os montantes de uma aplicação a juros simples e a juros compostos formam, respectivamente,`,
      opcoes: ['uma PA e uma PG', 'uma PG e uma PA', 'duas PAs', 'duas PGs', 'uma PA e uma sequência que não é PA nem PG'], correta: 0,
      solucao: String.raw`Simples: soma-se $Ci$ a cada período (PA). Compostos: multiplica-se por $1 + i$ (PG).` },
    { id: 'md-fin-q05', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Uma taxa nominal de $12\%$ ao ano é capitalizada mensalmente. Qual a taxa efetiva anual, em porcentagem, com duas casas decimais?`, resposta: 12.68, tolerancia: 0.01,
      solucao: String.raw`Taxa mensal $1\%$. Efetiva: $1{,}01^{12} - 1 \approx 0{,}126825$, ou seja, $\approx 12{,}68\%$.` },
    { id: 'md-fin-q06', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Um produto pode ser pago à vista com $20\%$ de desconto ou em duas parcelas iguais (no ato e após 30 dias) sem desconto. A taxa mensal de juros do parcelamento é aproximadamente`,
      opcoes: ['$66{,}67\\%$', '$20\\%$', '$25\\%$', '$40\\%$', '$33{,}33\\%$'], correta: 0,
      solucao: String.raw`Preço 100: à vista 80; parcelado 50 + 50. Dívida efetiva $80 - 50 = 30$, paga com 50: $i = \frac{50}{30} - 1 \approx 66{,}67\%$.` },
    { id: 'md-fin-q07', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`A juros compostos de $10\%$ ao mês, qual o valor presente (data 0), em reais, de três pagamentos de R\$ 1.331,00 nas datas 1, 2 e 3?`, resposta: 3310,
      solucao: String.raw`$\frac{1331}{1{,}1} + \frac{1331}{1{,}21} + \frac{1331}{1{,}331} = 1210 + 1100 + 1000 = 3310$.` },
    { id: 'md-fin-q08', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`R\$ 1.000,00 são financiados em 2 prestações mensais iguais, a primeira um mês após a compra, a $10\%$ ao mês. Cada prestação vale aproximadamente`,
      opcoes: ['R\\$ 576,19', 'R\\$ 550,00', 'R\\$ 605,00', 'R\\$ 523,81', 'R\\$ 600,00'], correta: 0,
      solucao: String.raw`$1000 = \frac{P}{1{,}1} + \frac{P}{1{,}21} = P\cdot\frac{2{,}1}{1{,}21}$, então $P = \frac{1210}{2{,}1} \approx 576{,}19$. (R\$ 523,81 seria a prestação com a primeira paga no ato.)` },
    { id: 'md-fin-q09', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Um empréstimo de R\$ 12.000,00 é pago pelo SAC em 4 prestações mensais a $5\%$ ao mês. Qual o valor, em reais, da 3ª prestação?`, resposta: 3300,
      solucao: String.raw`$A = 3000$. Antes da 3ª prestação o saldo é $12000 - 2\cdot 3000 = 6000$, juros 300. Prestação $= 3000 + 300 = 3300$.` },
    { id: 'md-fin-q10', tipo: 'mc', categoria: 'calculo', dificuldade: 3,
      enunciado: String.raw`Um imóvel gera aluguel líquido de R\$ 2.000,00 mensais, perpetuamente, começando daqui a um mês. Se a taxa de juros é $0{,}5\%$ ao mês, o valor presente desse fluxo é`,
      opcoes: ['R\\$ 400.000,00', 'R\\$ 24.000,00', 'R\\$ 200.000,00', 'R\\$ 4.000.000,00', 'R\\$ 40.000,00'], correta: 0,
      solucao: String.raw`Perpetuidade: $\frac{2000}{0{,}005} = 400\,000$.` },
    { id: 'md-fin-q11', tipo: 'num', categoria: 'calculo', dificuldade: 3,
      enunciado: String.raw`A juros compostos de $1\%$ ao mês, qual o menor número inteiro de meses para que um capital pelo menos dobre? (Use $\log 2 \approx 0{,}30103$ e $\log 1{,}01 \approx 0{,}0043214$.)`, resposta: 70,
      solucao: String.raw`$1{,}01^n \ge 2 \iff n \ge \frac{\log 2}{\log 1{,}01} \approx \frac{0{,}30103}{0{,}0043214} \approx 69{,}66$. Logo $n = 70$ meses. (Conferindo: $1{,}01^{69} \approx 1{,}987$ e $1{,}01^{70} \approx 2{,}007$.)` },
    { id: 'md-fin-q12', tipo: 'mc', categoria: 'calculo', dificuldade: 3,
      enunciado: String.raw`Com juros de $10\%$ ao mês, qual dos planos tem o **menor** valor presente para o comprador?`,
      opcoes: ['Entrada de R\\$ 200,00 e duas parcelas de R\\$ 480,00 (1 e 2 meses)', 'R\\$ 1.050,00 à vista', 'Três parcelas de R\\$ 400,00 (ato, 1 e 2 meses)', 'R\\$ 1.150,00 em um único pagamento daqui a 1 mês', 'Duas parcelas de R\\$ 600,00 (1 e 2 meses)'], correta: 0,
      solucao: String.raw`Na data 0: entrada + 2×480: $200 + 436{,}36 + 396{,}69 \approx 1033{,}06$; à vista 1050; 3×400: $\approx 1094{,}21$; 1150 em 1 mês: $\approx 1045{,}45$; 2×600 (1 e 2 meses): $545{,}45 + 495{,}87 \approx 1041{,}32$. O menor é o primeiro.` },
    { id: 'md-fin-q13', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1,
      enunciado: String.raw`Deduza a fórmula do valor presente de uma série de $n$ pagamentos iguais a $P$, nas datas $1, 2, \dots, n$, à taxa $i > 0$: $VP = P\cdot\dfrac{1 - (1+i)^{-n}}{i}$. Deduza também o valor presente da perpetuidade.`,
      solucao: String.raw`$VP = \sum_{k=1}^n \frac{P}{(1+i)^k}$, soma de PG com $a_1 = \frac{P}{1+i}$ e $q = \frac{1}{1+i}$. Logo
$$VP = \frac{P}{1+i}\cdot\frac{1 - q^n}{1 - q} = \frac{P}{1+i}\cdot\frac{1 - (1+i)^{-n}}{i/(1+i)} = P\frac{1 - (1+i)^{-n}}{i}.$$
Como $0 < q < 1$, $(1+i)^{-n} \to 0$ quando $n \to \infty$, e a perpetuidade vale $\frac{P}{i}$.`,
      rubrica: ['0,25: escreve VP como soma dos valores descontados', '0,25: identifica PG (1º termo e razão)', '0,25: simplifica até a fórmula', '0,25: obtém P/i justificando o limite'] },
    { id: 'md-fin-q14', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1,
      enunciado: String.raw`Um empréstimo $PV$ é pago pelo SAC em $n$ prestações à taxa $i$. Mostre que as prestações formam uma PA, determine sua razão e prove que o total de juros pagos é $i\cdot PV\cdot\frac{n+1}{2}$.`,
      solucao: String.raw`Seja $A = PV/n$. Antes da $k$-ésima prestação o saldo é $PV - (k-1)A = (n-k+1)A$; os juros são $i(n-k+1)A$ e a prestação $P_k = A + i(n-k+1)A$. Então $P_{k+1} - P_k = -iA$: PA de razão $-iA = -\frac{i\,PV}{n}$. Juros totais: $iA\sum_{k=1}^n (n-k+1) = iA\frac{n(n+1)}{2} = i\,PV\frac{n+1}{2}$.`,
      rubrica: ['0,25: saldo devedor antes da k-ésima prestação', '0,25: expressão de P_k', '0,25: razão -iA', '0,25: total de juros'] },
    { id: 'md-fin-q15', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
      enunciado: String.raw`Seja $i > 0$. (a) Prove por indução que $(1+i)^n \ge 1 + ni$ para todo inteiro $n \ge 1$, com igualdade só para $n = 1$. (b) Mostre que $(1+i)^{1/2} < 1 + \frac{i}{2}$. (c) Interprete (a) e (b) comparando juros simples e compostos.`,
      solucao: String.raw`(a) $n = 1$: igualdade. Se $(1+i)^k \ge 1 + ki$, então $(1+i)^{k+1} \ge (1 + ki)(1 + i) = 1 + (k+1)i + ki^2 > 1 + (k+1)i$, pois $ki^2 > 0$. Logo para $n \ge 2$ a desigualdade é estrita.

(b) Ambos os lados são positivos; elevando ao quadrado: $1 + i < 1 + i + \frac{i^2}{4}$, verdadeiro.

(c) Para prazos inteiros maiores que 1 período, juros compostos rendem mais que simples; para prazos menores que um período (meio período, por exemplo), os simples rendem mais.`,
      rubrica: ['(a) 0,25: base', '(a) 0,25: passo indutivo correto (uso de ki² > 0)', '(b) 0,5: argumento correto', '(c) 0,25: interpretação financeira'] },
    { id: 'md-fin-q16', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
      enunciado: String.raw`Dois fluxos de pagamentos, $\{(A_k, t_k)\}$ e $\{(B_j, s_j)\}$ (valor, data), são ditos equivalentes à taxa $i$ numa data $t$ se a soma dos valores de cada um, transportados para a data $t$ a juros compostos, coincidem. (a) Prove que, se forem equivalentes numa data $t$, serão equivalentes em qualquer outra data $t'$. (b) Mostre com um exemplo numérico que isso falha se o transporte for feito a juros simples.`,
      solucao: String.raw`(a) Na data $t$: $\sum_k A_k(1+i)^{t - t_k} = \sum_j B_j(1+i)^{t - s_j}$. Multiplicando ambos os lados por $(1+i)^{t'-t}$, obtém-se $\sum_k A_k(1+i)^{t' - t_k} = \sum_j B_j(1+i)^{t' - s_j}$, que é a equivalência na data $t'$.

(b) Taxa $10\%$ simples. Fluxo X: 100 na data 0. Fluxo Y: 110 na data 1 — equivalentes na data 1 ($100(1 + 0{,}1) = 110$). Na data 2: X vale $100(1 + 0{,}2) = 120$ e Y vale $110(1 + 0{,}1) = 121$. Não são mais equivalentes.`,
      rubrica: ['(a) 0,5: escreve a equivalência e multiplica pelo fator comum', '(a) 0,25: conclui para qualquer t\'', '(b) 0,5: contraexemplo numérico correto'] },
  ],
  ficha: {
    definicoes: [
      { nome: 'Capital, juros, montante', md: String.raw`$M = C + J$; taxa $i$ por período; prazo $n$ na mesma unidade da taxa.` },
      { nome: 'Juros simples', md: String.raw`Juros sempre sobre o capital inicial: $M = C(1 + in)$ (PA).` },
      { nome: 'Juros compostos', md: String.raw`Juros sobre o montante acumulado: $M = C(1+i)^n$ (PG de razão $1+i$).` },
      { nome: 'Taxas equivalentes', md: String.raw`Mesmo montante no mesmo prazo: $1 + I = (1+i)^k$.` },
      { nome: 'Taxa nominal', md: String.raw`Dada num período e capitalizada noutro; converte-se proporcionalmente (ex.: $12\%$ a.a. cap. mensal $= 1\%$ a.m.).` },
      { nome: 'Série uniforme', md: String.raw`Pagamentos iguais e periódicos; postecipada (1º pagamento em 1), antecipada (em 0), perpetuidade (infinitos).` },
      { nome: 'SAC e Price', md: String.raw`SAC: amortização constante $PV/n$. Price: prestação constante. Juros $=$ $i\cdot$ saldo devedor.` },
    ],
    resultados: [
      { tipo: 'Fórmula', nome: 'Juros simples', md: String.raw`$J = Cin$, $\;M = C(1 + in)$.` },
      { tipo: 'Fórmula', nome: 'Juros compostos', md: String.raw`$M = C(1+i)^n$.` },
      { tipo: 'Fórmula', nome: 'Equivalência de taxas', md: String.raw`$1 + I = (1+i)^k$; $\;i = (1+I)^{1/k} - 1$.` },
      { tipo: 'Propriedade', nome: 'Transporte no tempo', md: String.raw`$V$ na data $t$ vale $V(1+i)^k$ em $t+k$ e $V/(1+i)^k$ em $t-k$.` },
      { tipo: 'Teorema', nome: 'Data focal', md: String.raw`Em juros compostos, fluxos equivalentes numa data são equivalentes em todas.` },
      { tipo: 'Fórmula', nome: 'Valor presente da série', md: String.raw`$VP = P\,\dfrac{1 - (1+i)^{-n}}{i}$ (postecipada); antecipada: $\times(1+i)$.` },
      { tipo: 'Fórmula', nome: 'Valor futuro da série', md: String.raw`$VF = P\,\dfrac{(1+i)^n - 1}{i}$ (na data do último pagamento).` },
      { tipo: 'Fórmula', nome: 'Perpetuidade', md: String.raw`$VP = \dfrac{P}{i}$.` },
      { tipo: 'Fórmula', nome: 'Prestação Price', md: String.raw`$P = PV\,\dfrac{i}{1 - (1+i)^{-n}}$.` },
      { tipo: 'Proposição', nome: 'SAC', md: String.raw`$P_k = A + iA(n-k+1)$, PA de razão $-iA$; juros totais $iA\frac{n(n+1)}{2}$.` },
      { tipo: 'Fórmula', nome: 'À vista com desconto $d$ × 2 parcelas (0 e 30 dias)', md: String.raw`$i = \dfrac{d}{0{,}5 - d}$.` },
      { tipo: 'Propriedade', nome: 'Simples × compostos', md: String.raw`$(1+i)^n > 1 + in$ para $n > 1$; $<$ para $0 < n < 1$.` },
    ],
    dicas: [
      String.raw`Desenhe a linha do tempo e escolha uma data focal antes de qualquer conta.`,
      String.raw`Na comparação "à vista × parcelado", desconte a entrada: dívida real $=$ preço à vista $-$ entrada.`,
      String.raw`Para descobrir a taxa com 2 parcelas futuras, use $x = \frac{1}{1+i}$ e resolva a equação do 2º grau.`,
      String.raw`Série com entrada (antecipada) $=$ série postecipada $\times (1+i)$.`,
      String.raw`Plano melhor para o comprador: menor valor presente (à taxa que ele obtém).`,
    ],
    erros: [
      String.raw`Somar valores de datas diferentes.`,
      String.raw`Multiplicar a taxa pelo número de períodos em juros compostos ($2\%$ a.m. $\ne 24\%$ a.a.).`,
      String.raw`Usar a fórmula da série postecipada quando há entrada.`,
      String.raw`Calcular a taxa do parcelamento sobre o preço total em vez de sobre a dívida efetiva.`,
    ],
  },
};
