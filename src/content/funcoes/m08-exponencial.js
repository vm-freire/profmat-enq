// Módulo 8 — Função exponencial
const curva = (f, a, b, X, Y, n = 48) => {
  let s = '';
  for (let i = 0; i <= n; i++) { const x = a + ((b - a) * i) / n; s += (i ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(f(x)).toFixed(1) + ' '; }
  return s.trim();
};
const X8 = (x) => 200 + x * 50, Y8 = (y) => 210 - y * 22;
const figExp = '<svg viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg">'
  + '<line x1="30" y1="210" x2="380" y2="210" stroke="var(--muted)" stroke-width="1.5"/>'
  + '<line x1="200" y1="15" x2="200" y2="230" stroke="var(--muted)" stroke-width="1.5"/>'
  + '<path d="' + curva((x) => 2 ** x, -3, 3, X8, Y8) + '" fill="none" stroke="var(--accent)" stroke-width="3"/>'
  + '<path d="' + curva((x) => 0.5 ** x, -3, 3, X8, Y8) + '" fill="none" stroke="var(--accent-2)" stroke-width="3" stroke-dasharray="7 5"/>'
  + '<circle cx="200" cy="' + Y8(1) + '" r="5" fill="currentColor"/>'
  + '<text x="208" y="' + (Y8(1) + 16) + '" font-size="13" fill="currentColor">(0, 1)</text>'
  + '<text x="300" y="40" font-size="14" fill="var(--accent)">y = 2^x</text>'
  + '<text x="40" y="40" font-size="14" fill="var(--accent-2)">y = (1/2)^x</text>'
  + '<text x="300" y="228" font-size="12" fill="var(--ink-2)">eixo x: assíntota</text>'
  + '</svg>';

export default {
  id: 'exponencial',
  titulo: 'Função exponencial',
  nivel: 3,
  duracao: 50,
  resumo: 'De potências de expoente natural até a função exponencial real: propriedades, gráfico, caracterização, equações, inequações e modelagem (juros, crescimento, meia-vida, o número e).',
  objetivos: [
    'Entender por que $a^0 = 1$, $a^{-n} = 1/a^n$ e $a^{p/q} = \\sqrt[q]{a^p}$: as definições que preservam as propriedades.',
    'Conhecer domínio, imagem, monotonicidade e gráfico de $f(x) = a^x$.',
    'Resolver equações e inequações exponenciais, atentando para bases entre 0 e 1.',
    'Reconhecer a caracterização da exponencial: transforma somas em produtos (PA em PG).',
    'Modelar juros compostos, crescimento populacional e decaimento radioativo.',
  ],
  secoes: [
    {
      tipo: 'texto', titulo: 'Começando do começo: potências como multiplicação repetida',
      md: String.raw`Para um número real $a$ e um natural $n \ge 1$, $a^n$ significa multiplicar $a$ por ele mesmo $n$ vezes:
$$a^n = \underbrace{a \cdot a \cdots a}_{n \text{ fatores}}.$$
Daí saem, só contando fatores, as regras que você conhece desde o fundamental:
$$a^m \cdot a^n = a^{m+n}, \qquad (a^m)^n = a^{mn}, \qquad (ab)^n = a^n b^n.$$
Por exemplo, $2^3 \cdot 2^4 = (2\cdot2\cdot2)(2\cdot2\cdot2\cdot2) = 2^7$.

A grande pergunta deste módulo é: **o que significa $2^{-3}$, $2^{1/2}$ ou $2^{\sqrt 2}$?** Não dá para "multiplicar 2 por ele mesmo $\sqrt 2$ vezes". A resposta matemática é elegante: **definimos** esses números de modo que as regras acima continuem valendo.`,
    },
    {
      tipo: 'definicao', titulo: 'Expoente zero e expoente negativo',
      md: String.raw`Seja $a \neq 0$. Queremos manter $a^m \cdot a^n = a^{m+n}$.
- Com $n = 0$: $a^m \cdot a^0 = a^m$, o que força $a^0 = 1$.
- Com $n = -m$: $a^m \cdot a^{-m} = a^0 = 1$, o que força $a^{-m} = \dfrac{1}{a^m}$.

Então **definimos** $a^0 = 1$ e $a^{-n} = \frac{1}{a^n}$. Não é "regra decorada": é a **única** escolha compatível com a propriedade fundamental. Exemplo: $2^{-3} = \frac18$, $\left(\frac23\right)^{-2} = \frac94$.`,
    },
    {
      tipo: 'definicao', titulo: 'Expoente racional',
      md: String.raw`Seja $a > 0$ e $r = \frac{p}{q}$ com $p \in \mathbb{Z}$, $q \in \mathbb{N}$, $q \ge 1$. Queremos $(a^{p/q})^q = a^{p}$ (mantendo $(a^m)^n = a^{mn}$). Então $a^{p/q}$ deve ser o número positivo cuja $q$-ésima potência é $a^p$:
$$a^{p/q} = \sqrt[q]{a^p} = \left(\sqrt[q]{a}\right)^p.$$
Exemplos: $8^{2/3} = (\sqrt[3]{8})^2 = 2^2 = 4$; $\ 16^{-3/4} = \frac{1}{(\sqrt[4]{16})^3} = \frac18$.

**Por que exigir $a > 0$?** Porque com base negativa a definição fica inconsistente: $(-8)^{1/3} = -2$, mas $\frac13 = \frac26$ e $(-8)^{2/6} = \sqrt[6]{64} = 2$. Duas frações iguais dariam valores diferentes!`,
    },
    {
      tipo: 'quiz', pergunta: String.raw`Quanto vale $8^{2/3} + 16^{-1/4}$?`,
      opcoes: [String.raw`$4{,}5$`, String.raw`$4{,}25$`, String.raw`$6$`, String.raw`$2{,}5$`, String.raw`$3{,}5$`], correta: 0,
      explicacao: String.raw`$8^{2/3} = (\sqrt[3]{8})^2 = 4$ e $16^{-1/4} = \frac{1}{\sqrt[4]{16}} = \frac12$. Soma: $4{,}5$.`,
    },
    {
      tipo: 'teorema', titulo: 'Monotonicidade nos racionais',
      md: String.raw`Seja $a > 1$. Se $r < s$ são racionais, então $a^r < a^s$. (Se $0 < a < 1$, a desigualdade se inverte: $a^r > a^s$.)`,
      prova: String.raw`**Passo 1:** basta provar que $a^t > 1$ para todo racional $t > 0$, porque $a^s = a^r \cdot a^{s-r}$ e $s - r > 0$.

**Passo 2:** seja $t = \frac{p}{q}$ com $p, q$ naturais positivos. Primeiro, $a^p > 1$, pois é produto de $p$ números maiores que $1$.

**Passo 3 (por absurdo):** se fosse $b = a^{p/q} \le 1$, então $b^q \le 1$ (produto de $q$ números positivos $\le 1$). Mas $b^q = a^p > 1$. Contradição. Logo $a^{p/q} > 1$.

Para $0 < a < 1$, escreva $a = 1/c$ com $c > 1$ e use $a^r = 1/c^r$.`,
    },
    {
      tipo: 'texto', titulo: 'E o expoente irracional? A ideia de aproximação',
      md: String.raw`Como calcular $2^{\sqrt 2}$? Use que $\sqrt2 = 1{,}41421\ldots$ e aproxime por racionais:
$$2^{1{,}4} \approx 2{,}639, \quad 2^{1{,}41} \approx 2{,}657, \quad 2^{1{,}414} \approx 2{,}6647, \quad 2^{1{,}4142} \approx 2{,}66512, \ \dots$$
e, por cima, $2^{1{,}5} \approx 2{,}828$, $2^{1{,}42} \approx 2{,}676$, $2^{1{,}415} \approx 2{,}6665$...

Pelo teorema anterior, as aproximações por baixo **crescem** e as por cima **decrescem**, e elas se apertam em torno de um único número real. Esse número é, por definição, $2^{\sqrt 2} \approx 2{,}6651$. Formalmente: para $x$ irracional e $a > 1$, $a^x$ é o único real tal que $a^r < a^x < a^s$ sempre que $r < x < s$ com $r, s$ racionais.

Com isso, $a^x$ fica definido para **todo** $x$ real, e todas as propriedades ($a^{x+y} = a^x a^y$, $(a^x)^y = a^{xy}$, monotonicidade) continuam válidas.`,
    },
    {
      tipo: 'definicao', titulo: 'Função exponencial',
      md: String.raw`Dado $a > 0$, $a \neq 1$, a **função exponencial de base $a$** é
$$f: \mathbb{R} \to \mathbb{R}, \qquad f(x) = a^x.$$
Propriedades fundamentais:
1. $a^{x+y} = a^x \cdot a^y$ e $a^0 = 1$;
2. $a^x > 0$ para todo $x$: a imagem é $(0, +\infty)$ (a curva nunca toca o eixo $x$);
3. se $a > 1$, $f$ é **crescente**; se $0 < a < 1$, é **decrescente**;
4. $f$ é **injetora**: $a^x = a^y \Rightarrow x = y$ (consequência de 3);
5. para $a > 1$: $a^x$ fica arbitrariamente grande quando $x \to +\infty$ e se aproxima de $0$ quando $x \to -\infty$.

Por que excluir $a = 1$? Porque $1^x = 1$ é constante, sem graça e não injetora.`,
    },
    {
      tipo: 'texto', titulo: 'Explore: a base muda tudo',
      md: String.raw`No widget abaixo, mova a base $a$ e observe o gráfico de $y = a^x$:
- todas as curvas passam por $(0, 1)$, porque $a^0 = 1$;
- para $a > 1$ a curva sobe; para $0 < a < 1$, desce; perto de $a = 1$ fica quase horizontal;
- o gráfico de $\left(\frac1a\right)^x$ é o espelho de $a^x$ em relação ao eixo $y$, pois $\left(\frac1a\right)^x = a^{-x}$.

O widget também mostra a curva refletida em torno da reta $y = x$ — guarde essa imagem: ela é o **logaritmo**, assunto do próximo módulo.`,
    },
    { tipo: 'widget', widget: 'ExpLogEspelho', props: { modo: 'exp' } },
    {
      tipo: 'figura', svg: figExp,
      legenda: 'Gráficos de y = 2^x (crescente) e y = (1/2)^x (decrescente): simétricos em relação ao eixo y, ambos passam por (0, 1) e têm o eixo x como assíntota.',
    },
    {
      tipo: 'exemplo', titulo: 'Exemplo 1 — equações exponenciais',
      md: String.raw`Resolva: (a) $4^{x+1} = 8^{x}$; (b) $9^x - 4 \cdot 3^x + 3 = 0$.`,
      solucao: String.raw`**(a) Mesma base.** $4^{x+1} = 2^{2x+2}$ e $8^x = 2^{3x}$. Como $2^t$ é injetora, $2x + 2 = 3x$, logo $x = 2$. Conferência: $4^3 = 64 = 8^2$. ✓

**(b) Substituição.** Note que $9^x = (3^2)^x = (3^x)^2$. Faça $y = 3^x$ (atenção: $y > 0$):
$$y^2 - 4y + 3 = 0 \Rightarrow y = 1 \ \text{ou} \ y = 3.$$
Ambos são positivos, então servem. $3^x = 1 \Rightarrow x = 0$; $3^x = 3 \Rightarrow x = 1$. **Resposta:** $S = \{0, 1\}$.

Se alguma raiz em $y$ fosse negativa ou nula, seria **descartada**, porque $3^x > 0$.`,
    },
    {
      tipo: 'quiz', pergunta: String.raw`O conjunto solução de $\left(\frac12\right)^x > 8$ é:`,
      opcoes: [String.raw`$x > 3$`, String.raw`$x < 3$`, String.raw`$x > -3$`, String.raw`$x < -3$`, String.raw`$x < \frac18$`], correta: 3,
      explicacao: String.raw`$8 = \left(\frac12\right)^{-3}$. A base $\frac12$ é menor que 1, logo a função é **decrescente** e a desigualdade se inverte: $x < -3$.`,
    },
    {
      tipo: 'atencao',
      md: String.raw`Em inequações exponenciais, compare os expoentes **mantendo** o sentido se a base for maior que 1 e **invertendo** se a base estiver entre 0 e 1. Erro clássico: resolver $(0{,}2)^{x} \le 25$ como $x \le -2$. Correto: $25 = (0{,}2)^{-2}$ e, como $0{,}2 < 1$, $x \ge -2$.`,
    },
    {
      tipo: 'teorema', titulo: 'Caracterização da função exponencial',
      md: String.raw`Seja $f: \mathbb{R} \to (0, +\infty)$ **monótona injetiva** (crescente ou decrescente). São equivalentes:
1. $f(nx) = f(x)^n$ para todo $n \in \mathbb{Z}$ e todo $x \in \mathbb{R}$;
2. $f(x) = a^x$ para todo $x$, onde $a = f(1)$;
3. $f(x + y) = f(x) \cdot f(y)$ para quaisquer $x, y \in \mathbb{R}$.

Em palavras: **as únicas funções monótonas que transformam somas em produtos são as exponenciais.**`,
      prova: String.raw`**(2) ⇒ (3):** é a propriedade $a^{x+y} = a^x a^y$.

**(3) ⇒ (1):** por indução, $f(nx) = f(x + \cdots + x) = f(x)^n$ para $n \ge 1$. Também $f(0) = f(0+0) = f(0)^2$ e, como $f(0) > 0$, $f(0) = 1$. Daí $1 = f(0) = f(x + (-x)) = f(x)f(-x)$, ou seja, $f(-x) = f(x)^{-1}$, o que cobre os $n$ negativos.

**(1) ⇒ (2):** seja $a = f(1)$.
- *Racionais:* para $r = \frac{m}{n}$, $f(r)^n = f(nr) = f(m) = f(1)^m = a^m$; logo $f(r) = a^{m/n} = a^r$.
- *Irracionais (aqui entra a monotonicidade):* suponha $f$ crescente (então $a = f(1) > f(0) = 1$) e que $f(x) < a^x$ para algum $x$. Como as potências racionais de $a$ se aproximam de $a^x$, existe racional $r$ com $f(x) < a^r < a^x$. Da segunda desigualdade, $r < x$; como $f$ é crescente, $f(r) \le f(x)$, isto é, $a^r \le f(x)$ — contradição. O caso $f(x) > a^x$ é análogo, e o caso decrescente também.

**Por que importa:** para saber se um fenômeno é exponencial, basta verificar que ele "transforma soma em produto": aumentos iguais no tempo multiplicam a grandeza pelo mesmo fator.`,
    },
    {
      tipo: 'teorema', titulo: 'PA no domínio vira PG na imagem',
      md: String.raw`Se $f(x) = b \cdot a^x$, então para todo $h$ a razão $\dfrac{f(x + h)}{f(x)} = a^h$ **não depende de $x$**. Em particular, se $x_1, x_2, x_3, \dots$ é uma PA de razão $h$, então $f(x_1), f(x_2), f(x_3), \dots$ é uma PG de razão $a^h$.

Reciprocamente (Lima), se $g: \mathbb{R} \to (0, +\infty)$ é monótona injetiva e $\frac{g(x+h)}{g(x)}$ depende só de $h$, então $g(x) = b\,a^x$ com $b = g(0)$ e $a = \frac{g(1)}{g(0)}$.`,
      prova: String.raw`**Ida:** $\frac{b\,a^{x+h}}{b\,a^x} = a^h$.

**Volta:** defina $f(x) = \frac{g(x)}{g(0)}$. Ela é monótona injetiva e positiva. Pela hipótese, $\frac{g(x+y)}{g(y)} = \frac{g(x)}{g(0)}$ (a razão só depende do acréscimo $x$; compare partindo de $y$ e partindo de $0$). Então
$$f(x+y) = \frac{g(x+y)}{g(0)} = \frac{g(x)}{g(0)} \cdot \frac{g(y)}{g(0)} = f(x)f(y).$$
Pela caracterização, $f(x) = a^x$ com $a = f(1)$; logo $g(x) = g(0)\,a^x$.`,
    },
    {
      tipo: 'exemplo', titulo: 'Exemplo 2 — juros compostos',
      md: String.raw`Um capital de $1000$ reais é aplicado a juros compostos de $10\%$ ao ano. (a) Qual o montante após 2 anos? (b) Após quantos anos completos o montante passa de $2000$ reais?`,
      solucao: String.raw`**Modelo:** a cada ano o montante é multiplicado por $1{,}1$. Tempos em PA (ano $0, 1, 2, \dots$) geram montantes em PG: $M(t) = 1000 \cdot (1{,}1)^t$.

**(a)** $M(2) = 1000 \cdot 1{,}21 = 1210$ reais.

**(b)** Queremos $(1{,}1)^t > 2$. Tabelando: $1{,}1^7 \approx 1{,}949$ e $1{,}1^8 \approx 2{,}144$. Logo, após **8 anos**. (No próximo módulo resolveremos isso com logaritmos: $t > \frac{\log 2}{\log 1{,}1} \approx 7{,}27$.)`,
    },
    {
      tipo: 'texto', titulo: 'Linear × exponencial: quem ganha?',
      md: String.raw`No widget abaixo você define uma quantidade inicial e uma taxa de crescimento por período, e compara o **crescimento exponencial** (multiplica pelo mesmo fator) com o **crescimento linear** (soma o mesmo valor). Observe:
- no começo o linear pode até estar na frente;
- mas, cedo ou tarde, a exponencial ultrapassa qualquer reta — e de forma dramática;
- o **tempo de duplicação** é constante: não importa de onde você parte, leva o mesmo tempo para dobrar.`,
    },
    { tipo: 'widget', widget: 'CrescimentoExponencial' },
    {
      tipo: 'exemplo', titulo: 'Exemplo 3 — meia-vida',
      md: String.raw`Um isótopo radioativo tem meia-vida de 5 anos (a cada 5 anos, metade da massa se desintegra). Partindo de 80 g: (a) escreva a massa $Q(t)$ após $t$ anos; (b) quanto resta após 15 anos? (c) após quanto tempo restam 2,5 g?`,
      solucao: String.raw`**(a)** A cada 5 anos multiplica por $\frac12$; em $t$ anos são $\frac{t}{5}$ meias-vidas:
$$Q(t) = 80 \cdot \left(\tfrac12\right)^{t/5}.$$
**(b)** $Q(15) = 80 \cdot \left(\frac12\right)^3 = 80 \cdot \frac18 = 10$ g.

**(c)** $80 \cdot \left(\frac12\right)^{t/5} = 2{,}5 \Rightarrow \left(\frac12\right)^{t/5} = \frac{1}{32} = \left(\frac12\right)^5 \Rightarrow \frac{t}{5} = 5 \Rightarrow t = 25$ anos.`,
    },
    {
      tipo: 'quiz', pergunta: String.raw`Uma população de bactérias dobra a cada 3 horas. Em 12 horas, ela fica multiplicada por:`,
      opcoes: ['$4$', '$8$', '$16$', '$24$', '$32$'], correta: 2,
      explicacao: String.raw`12 horas correspondem a $12/3 = 4$ duplicações: fator $2^4 = 16$. (Erro comum: pensar em $2 \cdot 4 = 8$, que seria crescimento linear.)`,
    },
    {
      tipo: 'texto', titulo: 'O número $e$: juros cada vez mais frequentes',
      md: String.raw`Imagine um banco generoso que paga $100\%$ ao ano. Com capitalização anual, 1 real vira $2$. Se capitalizar semestralmente ($50\%$ por semestre): $(1 + \frac12)^2 = 2{,}25$. Mensalmente: $(1 + \frac{1}{12})^{12} \approx 2{,}613$. Diariamente: $(1 + \frac{1}{365})^{365} \approx 2{,}7146$.

Os valores $\left(1 + \frac1n\right)^n$ crescem com $n$, mas **não explodem**: aproximam-se de um número especial,
$$e = \lim_{n \to \infty}\left(1 + \frac1n\right)^n \approx 2{,}71828\ldots$$
o **número de Euler**, irracional (até transcendente). A função $e^x$ é a exponencial "natural": ela aparece em juros contínuos ($M = C e^{it}$), crescimento populacional, resfriamento, cargas elétricas, probabilidade...`,
    },
    {
      tipo: 'dica',
      md: String.raw`Roteiro para problemas de modelagem exponencial:
1. Identifique o **fator** por período (crescer $i\%$ → fator $1 + i$; diminuir $i\%$ → fator $1 - i$; dobrar → $2$; meia-vida → $\frac12$).
2. Escreva $Q(t) = Q_0 \cdot (\text{fator})^{t/T}$, em que $T$ é a duração do período.
3. Para achar o tempo, iguale e reduza à mesma base (ou use logaritmos).`,
    },
  ],
  pontosChave: [
    { ideia: 'Definições de a^0, a^(−n) e a^(p/q) escolhidas para preservar a^(m+n) = a^m·a^n', termos: ['a^0 = 1', 'expoente negativo', 'raiz', 'preservar', 'propriedade'] },
    { ideia: 'f(x) = a^x com a > 0, a ≠ 1: domínio R, imagem (0, +∞), passa por (0,1)', termos: ['dominio', 'imagem', 'positiva', '(0,1)', 'assintota'] },
    { ideia: 'Crescente se a > 1, decrescente se 0 < a < 1; injetora', termos: ['crescente', 'decrescente', 'injetora', 'base menor que 1'] },
    { ideia: 'Inequação: inverte o sentido quando a base está entre 0 e 1', termos: ['inverte', 'sentido', 'inequacao', 'base entre 0 e 1'] },
    { ideia: 'Caracterização: monótona com f(x+y) = f(x)f(y) é exponencial; PA vira PG', termos: ['caracterizacao', 'f(x+y)', 'produto', 'pa', 'pg'] },
    { ideia: 'Modelagem: juros compostos, crescimento e meia-vida Q0·fator^(t/T)', termos: ['juros compostos', 'meia-vida', 'duplicacao', 'modelagem', 'fator'] },
    { ideia: 'Número e como limite de (1 + 1/n)^n', termos: ['numero e', 'euler', '(1 + 1/n)^n', '2,718'] },
  ],
  questoes: [
    {
      id: 'fn-ex-q01', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Calcule $8^{2/3}$.`,
      resposta: 4,
      solucao: String.raw`$8^{2/3} = (\sqrt[3]{8})^2 = 2^2 = 4$.`,
    },
    {
      id: 'fn-ex-q02', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`A solução da equação $2^{x+1} = 32$ é:`,
      opcoes: ['$x = 3$', '$x = 4$', '$x = 5$', '$x = 16$', '$x = 15$'], correta: 1,
      solucao: String.raw`$32 = 2^5$; por injetividade, $x + 1 = 5$, logo $x = 4$.`,
    },
    {
      id: 'fn-ex-q03', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Resolva $2^x \cdot 4^x = 64$.`,
      resposta: 2,
      solucao: String.raw`$2^x \cdot 2^{2x} = 2^{3x} = 2^6$, logo $3x = 6$ e $x = 2$.`,
    },
    {
      id: 'fn-ex-q04', tipo: 'mc', categoria: 'conceito', dificuldade: 1,
      enunciado: String.raw`Qual das funções abaixo é decrescente em $\mathbb{R}$?`,
      opcoes: [String.raw`$f(x) = 2^x$`, String.raw`$f(x) = \left(\frac32\right)^x$`, String.raw`$f(x) = (0{,}7)^x$`, String.raw`$f(x) = \pi^x$`, String.raw`$f(x) = e^x$`], correta: 2,
      solucao: String.raw`$a^x$ é decrescente exatamente quando $0 < a < 1$. Das bases, só $0{,}7$ está entre $0$ e $1$.`,
    },
    {
      id: 'fn-ex-q05', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Um capital de 1000 reais é aplicado a juros compostos de $10\%$ ao ano. Qual o montante, em reais, após 2 anos?`,
      resposta: 1210,
      solucao: String.raw`$M = 1000 \cdot (1{,}1)^2 = 1000 \cdot 1{,}21 = 1210$.`,
    },
    {
      id: 'fn-ex-q06', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Qual a soma das soluções reais de $9^x - 4 \cdot 3^x + 3 = 0$?`,
      resposta: 1,
      solucao: String.raw`Com $y = 3^x > 0$: $y^2 - 4y + 3 = 0$, $y \in \{1, 3\}$, logo $x \in \{0, 1\}$. Soma $1$.`,
    },
    {
      id: 'fn-ex-q07', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`O conjunto solução de $\left(\frac12\right)^x > 8$ é:`,
      opcoes: [String.raw`$\{x \in \mathbb{R} : x > 3\}$`, String.raw`$\{x \in \mathbb{R} : x < 3\}$`, String.raw`$\{x \in \mathbb{R} : x > -3\}$`, String.raw`$\{x \in \mathbb{R} : x < -3\}$`, String.raw`$\varnothing$`], correta: 3,
      solucao: String.raw`$8 = \left(\frac12\right)^{-3}$ e a base $\frac12 < 1$ torna a função decrescente: $\left(\frac12\right)^x > \left(\frac12\right)^{-3} \iff x < -3$.`,
    },
    {
      id: 'fn-ex-q08', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Um material radioativo tem meia-vida de 5 anos. Partindo de 80 g, quantos gramas restam após 15 anos?`,
      resposta: 10,
      solucao: String.raw`$Q(15) = 80 \cdot \left(\frac12\right)^{15/5} = 80 \cdot \frac18 = 10$ g.`,
    },
    {
      id: 'fn-ex-q09', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Seja $f(x) = k \cdot b^x$, com $b > 0$, tal que $f(0) = 3$ e $f(2) = 12$. Então $f(3)$ vale:`,
      opcoes: ['$18$', '$24$', '$27$', '$36$', '$48$'], correta: 1,
      solucao: String.raw`$f(0) = k = 3$. $f(2) = 3b^2 = 12 \Rightarrow b^2 = 4 \Rightarrow b = 2$ (pois $b > 0$). Logo $f(3) = 3 \cdot 8 = 24$.`,
    },
    {
      id: 'fn-ex-q10', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`O produto das soluções de $2^{x^2 - 3x} = \frac14$ é:`,
      opcoes: ['$2$', '$3$', '$-2$', '$1$', '$-3$'], correta: 0,
      solucao: String.raw`$\frac14 = 2^{-2}$, então $x^2 - 3x = -2$, ou $x^2 - 3x + 2 = 0$: $x = 1$ ou $x = 2$. Produto $2$.`,
    },
    {
      id: 'fn-ex-q11', tipo: 'mc', categoria: 'conceito', dificuldade: 2,
      enunciado: String.raw`Uma função $f: \mathbb{R} \to (0, +\infty)$ satisfaz $f(x + y) = f(x)f(y)$ para todos $x, y$ e $f(1) = 3$. Então $f(-2)$ vale:`,
      opcoes: [String.raw`$-9$`, String.raw`$-6$`, String.raw`$\frac19$`, String.raw`$\frac16$`, String.raw`$9$`], correta: 2,
      solucao: String.raw`$f(0) = f(0)^2$ e $f(0) > 0$ dão $f(0) = 1$. $f(2) = f(1)^2 = 9$ e $f(2)f(-2) = f(0) = 1$, logo $f(-2) = \frac19$.`,
    },
    {
      id: 'fn-ex-q12', tipo: 'mc', categoria: 'conceito', dificuldade: 2,
      enunciado: String.raw`Sejam $a = 2^{0{,}3}$, $b = \left(\frac12\right)^{-0{,}4}$ e $c = 4^{0{,}1}$. Então:`,
      opcoes: [String.raw`$a < b < c$`, String.raw`$c < a < b$`, String.raw`$b < a < c$`, String.raw`$c < b < a$`, String.raw`$a < c < b$`], correta: 1,
      solucao: String.raw`Tudo na base 2: $a = 2^{0{,}3}$, $b = 2^{0{,}4}$, $c = 2^{0{,}2}$. Como $2^x$ é crescente: $c < a < b$.`,
    },
    {
      id: 'fn-ex-q13', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Uma cultura de bactérias dobra a cada 4 horas. Em quantas horas uma população de 1000 bactérias passa a 32000?`,
      opcoes: ['$8$', '$16$', '$20$', '$32$', '$128$'], correta: 2,
      solucao: String.raw`$1000 \cdot 2^{t/4} = 32000 \Rightarrow 2^{t/4} = 32 = 2^5 \Rightarrow t = 20$ horas.`,
    },
    {
      id: 'fn-ex-q14', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Uma aplicação rende $1\%$ ao mês, a juros compostos. Qual a taxa anual equivalente, em porcentagem (aproxime para duas casas decimais)?`,
      resposta: 12.68, tolerancia: 0.05,
      solucao: String.raw`Em 12 meses o fator é $(1{,}01)^{12} \approx 1{,}1268$, isto é, um rendimento de cerca de $12{,}68\%$ ao ano (maior que $12\%$, por causa dos juros sobre juros).`,
    },
    {
      id: 'fn-ex-q15', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
      enunciado: String.raw`Seja $a > 1$. Prove que se $r < s$ são números racionais, então $a^r < a^s$.`,
      solucao: String.raw`Como $a^s = a^r \cdot a^{s-r}$ e $a^r > 0$, basta mostrar $a^t > 1$ para racional $t = \frac pq > 0$ ($p, q \in \mathbb{N}^*$). Temos $a^p > 1$ (produto de fatores maiores que $1$). Se $b = a^{p/q} \le 1$, então $b^q \le 1$; mas $b^q = a^p > 1$, contradição. Logo $a^{t} > 1$ e $a^s = a^r a^{s-r} > a^r$.`,
      rubrica: [
        '0,25: reduz o problema a provar a^t > 1 para t racional positivo.',
        '0,25: justifica a^p > 1 para p natural positivo.',
        '0,5: argumento por absurdo com b = a^{p/q} e b^q = a^p.',
        '0,25: conclui a^s > a^r usando a^s = a^r · a^{s−r} e a^r > 0.',
      ],
    },
    {
      id: 'fn-ex-q16', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
      enunciado: String.raw`Seja $f: \mathbb{R} \to \mathbb{R}$ uma função, não identicamente nula, tal que $f(x + y) = f(x)f(y)$ para todos $x, y \in \mathbb{R}$. Seja $a = f(1)$.`,
      itens: [
        { enunciado: String.raw`(a) Prove que $f(x) > 0$ para todo $x$.`, valor: 0.5, solucao: String.raw`$f(x) = f(\frac x2 + \frac x2) = f(\frac x2)^2 \ge 0$. Se $f(x_0) = 0$ para algum $x_0$, então para todo $x$: $f(x) = f(x_0 + (x - x_0)) = f(x_0)f(x - x_0) = 0$, e $f$ seria identicamente nula. Logo $f(x) > 0$ sempre.` },
        { enunciado: String.raw`(b) Prove que $f(n) = a^n$ para todo $n \in \mathbb{Z}$.`, valor: 0.375, solucao: String.raw`$f(0) = f(0)^2$ e $f(0) > 0$ dão $f(0) = 1$. Por indução, $f(n+1) = f(n)f(1) = a^n \cdot a$. Para negativos: $f(n)f(-n) = f(0) = 1$, logo $f(-n) = a^{-n}$.` },
        { enunciado: String.raw`(c) Prove que $f(r) = a^r$ para todo $r \in \mathbb{Q}$.`, valor: 0.375, solucao: String.raw`Para $r = \frac mn$, $n > 0$: $f(r)^n = f(nr) = f(m) = a^m$ (indução como em (b)). Como $f(r) > 0$, $f(r) = \sqrt[n]{a^m} = a^{m/n}$.` },
      ],
      solucao: String.raw`Positividade por $f(x) = f(x/2)^2$ e pela não nulidade; depois indução nos inteiros e raiz $n$-ésima positiva para racionais.`,
      rubrica: [
        '0,25: mostra f(x) ≥ 0 via f(x) = f(x/2)^2.',
        '0,25: exclui zeros usando que f não é identicamente nula.',
        '0,375: f(0) = 1, indução e inteiros negativos.',
        '0,375: caso racional com f(r)^n = a^m e positividade.',
      ],
    },
    {
      id: 'fn-ex-q17', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.25,
      enunciado: String.raw`Seja $f(x) = b \cdot a^x$ com $a > 0$, $a \ne 1$, $b \ne 0$.`,
      itens: [
        { enunciado: String.raw`(a) Prove que se $(x_n)$ é uma progressão aritmética de razão $h$, então $(f(x_n))$ é uma progressão geométrica, e determine sua razão.`, valor: 0.75, solucao: String.raw`$x_{n+1} = x_n + h$, então $\frac{f(x_{n+1})}{f(x_n)} = \frac{b\,a^{x_n + h}}{b\,a^{x_n}} = a^h$, constante (não depende de $n$). Logo é uma PG de razão $a^h$.` },
        { enunciado: String.raw`(b) Sabendo que $f(1) = 6$ e $f(3) = 54$, determine $a$ e $b$.`, valor: 0.5, solucao: String.raw`$\frac{f(3)}{f(1)} = a^2 = 9 \Rightarrow a = 3$ ($a > 0$). Então $3b = 6 \Rightarrow b = 2$: $f(x) = 2 \cdot 3^x$.` },
      ],
      solucao: String.raw`A razão $f(x + h)/f(x) = a^h$ não depende de $x$; daí a PG. Com os dados, $a^2 = 9$, $a = 3$, $b = 2$.`,
      rubrica: [
        '0,5: calcula a razão f(x_{n+1})/f(x_n) = a^h.',
        '0,25: conclui que é PG por a razão não depender de n.',
        '0,5: determina a = 3 (descartando −3) e b = 2.',
      ],
    },
    {
      id: 'fn-ex-q18', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.25,
      enunciado: String.raw`Uma população de bactérias triplica a cada 2 horas. No instante $t = 0$ há $N_0$ bactérias.`,
      itens: [
        { enunciado: String.raw`(a) Escreva $N(t)$, o número de bactérias após $t$ horas, e calcule $N(6)$ em função de $N_0$.`, valor: 0.375, solucao: String.raw`$N(t) = N_0 \cdot 3^{t/2}$; $N(6) = N_0 \cdot 3^3 = 27N_0$.` },
        { enunciado: String.raw`(b) Em quanto tempo a população atinge $81N_0$?`, valor: 0.375, solucao: String.raw`$3^{t/2} = 81 = 3^4 \Rightarrow t = 8$ horas.` },
        { enunciado: String.raw`(c) Prove que, para qualquer $h > 0$, a razão $N(t + h)/N(t)$ não depende de $t$, e interprete.`, valor: 0.5, solucao: String.raw`$\frac{N(t+h)}{N(t)} = \frac{N_0 3^{(t+h)/2}}{N_0 3^{t/2}} = 3^{h/2}$. Interpretação: em intervalos de mesma duração, a população é multiplicada pelo mesmo fator, não importa o instante inicial (característica do crescimento exponencial).` },
      ],
      solucao: String.raw`Modelo $N_0 3^{t/2}$; $N(6) = 27N_0$; $t = 8$ h; razão $3^{h/2}$ independente de $t$.`,
      rubrica: [
        '0,375: modelo correto e N(6) = 27 N_0.',
        '0,375: resolve 3^{t/2} = 81 obtendo t = 8.',
        '0,5: calcula a razão 3^{h/2} e interpreta.',
      ],
    },
  ],
  ficha: {
    definicoes: [
      { nome: 'Expoente inteiro', md: String.raw`$a^0 = 1$, $a^{-n} = \frac{1}{a^n}$ ($a \neq 0$).` },
      { nome: 'Expoente racional', md: String.raw`$a^{p/q} = \sqrt[q]{a^p}$, com $a > 0$, $q \ge 1$.` },
      { nome: 'Expoente irracional', md: String.raw`$a^x$ ($a>1$) é o único real com $a^r < a^x < a^s$ para racionais $r < x < s$.` },
      { nome: 'Função exponencial', md: String.raw`$f(x) = a^x$, $a > 0$, $a \neq 1$, $f: \mathbb{R} \to (0, +\infty)$.` },
      { nome: 'Número e', md: String.raw`$e = \lim_{n\to\infty}\left(1 + \frac1n\right)^n \approx 2{,}71828$.` },
    ],
    resultados: [
      { tipo: 'Propriedade', nome: 'Regras', md: String.raw`$a^{x+y} = a^xa^y$, $(a^x)^y = a^{xy}$, $(ab)^x = a^xb^x$, $a^{x-y} = \frac{a^x}{a^y}$.` },
      { tipo: 'Propriedade', nome: 'Monotonicidade', md: String.raw`$a > 1$: crescente; $0 < a < 1$: decrescente. Em ambos, injetora.` },
      { tipo: 'Propriedade', nome: 'Imagem e gráfico', md: String.raw`Imagem $(0, +\infty)$; passa por $(0,1)$; eixo $x$ é assíntota.` },
      { tipo: 'Propriedade', nome: 'Simetria', md: String.raw`$\left(\frac1a\right)^x = a^{-x}$: gráficos simétricos em relação ao eixo $y$.` },
      { tipo: 'Teorema', nome: 'Caracterização', md: String.raw`$f$ monótona injetiva positiva com $f(x+y) = f(x)f(y)$ $\iff f(x) = a^x$, $a = f(1)$.` },
      { tipo: 'Teorema', nome: 'PA → PG', md: String.raw`$f(x) = b\,a^x$ $\Rightarrow$ $\frac{f(x+h)}{f(x)} = a^h$; PA no domínio vira PG na imagem.` },
      { tipo: 'Fórmula', nome: 'Juros compostos', md: String.raw`$M = C(1 + i)^t$.` },
      { tipo: 'Fórmula', nome: 'Meia-vida / duplicação', md: String.raw`$Q(t) = Q_0 \left(\frac12\right)^{t/T}$; $\ N(t) = N_0 \cdot 2^{t/T}$.` },
    ],
    dicas: [
      String.raw`Equação: reduza à mesma base e use injetividade.`,
      String.raw`$a^{2x}$ e $a^x$ juntos: substitua $y = a^x$ e descarte $y \le 0$.`,
      String.raw`Inequação com base em $(0,1)$: inverta o sentido.`,
      String.raw`Comparar potências: escreva todas na mesma base.`,
    ],
    erros: [
      String.raw`Achar que dobrar 4 vezes multiplica por 8: o fator é $2^4 = 16$.`,
      String.raw`$a^{x+y} \neq a^x + a^y$ e $(a + b)^x \neq a^x + b^x$.`,
      String.raw`Base negativa não define exponencial: $(-8)^{1/3}$ e $(-8)^{2/6}$ dariam valores diferentes.`,
    ],
  },
};
