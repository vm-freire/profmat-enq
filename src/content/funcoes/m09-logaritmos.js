// Módulo 9 — Logaritmos e função logarítmica
const curva = (f, a, b, X, Y, n = 60) => {
  let s = '';
  for (let i = 0; i <= n; i++) { const x = a + ((b - a) * i) / n; s += (i ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(f(x)).toFixed(1) + ' '; }
  return s.trim();
};
const X9 = (x) => 110 + x * 20, Y9 = (y) => 230 - y * 20;
const figLog = '<svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg">'
  + '<line x1="40" y1="230" x2="290" y2="230" stroke="var(--muted)" stroke-width="1.5"/>'
  + '<line x1="110" y1="15" x2="110" y2="295" stroke="var(--muted)" stroke-width="1.5"/>'
  + '<line x1="' + X9(-3) + '" y1="' + Y9(-3) + '" x2="' + X9(8) + '" y2="' + Y9(8) + '" stroke="var(--ink-2)" stroke-width="1.5" stroke-dasharray="5 5"/>'
  + '<path d="' + curva((x) => 2 ** x, -3, 3, X9, Y9) + '" fill="none" stroke="var(--accent)" stroke-width="3"/>'
  + '<path d="' + curva((x) => Math.log2(x), 0.125, 8, X9, Y9, 90) + '" fill="none" stroke="var(--accent-2)" stroke-width="3"/>'
  + '<circle cx="' + X9(0) + '" cy="' + Y9(1) + '" r="4" fill="var(--accent)"/>'
  + '<circle cx="' + X9(1) + '" cy="' + Y9(0) + '" r="4" fill="var(--accent-2)"/>'
  + '<circle cx="' + X9(1) + '" cy="' + Y9(2) + '" r="4" fill="var(--accent)"/>'
  + '<circle cx="' + X9(2) + '" cy="' + Y9(1) + '" r="4" fill="var(--accent-2)"/>'
  + '<line x1="' + X9(1) + '" y1="' + Y9(2) + '" x2="' + X9(2) + '" y2="' + Y9(1) + '" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="3 3"/>'
  + '<text x="' + (X9(1) - 34) + '" y="' + (Y9(2) - 6) + '" font-size="12" fill="currentColor">(1, 2)</text>'
  + '<text x="' + (X9(2) + 6) + '" y="' + (Y9(1) + 14) + '" font-size="12" fill="currentColor">(2, 1)</text>'
  + '<text x="150" y="40" font-size="13" fill="var(--accent)">y = 2^x</text>'
  + '<text x="210" y="200" font-size="13" fill="var(--accent-2)">y = log₂ x</text>'
  + '<text x="230" y="105" font-size="12" fill="var(--ink-2)">y = x</text>'
  + '</svg>';

export default {
  id: 'logaritmos',
  titulo: 'Logaritmos e função logarítmica',
  nivel: 4,
  duracao: 55,
  resumo: 'O logaritmo como a operação inversa da potenciação: definição, propriedades, mudança de base, função logarítmica, caracterização, equações, inequações e aplicações.',
  objetivos: [
    'Entender $\\log_a b$ como "o expoente que se dá a $a$ para obter $b$".',
    'Demonstrar e usar as propriedades operatórias e a mudança de base.',
    'Conhecer a função logarítmica como inversa da exponencial e seu gráfico.',
    'Resolver equações e inequações logarítmicas com atenção às condições de existência e à base.',
    'Aplicar logaritmos em juros, número de algarismos, pH e escalas logarítmicas.',
  ],
  secoes: [
    {
      tipo: 'texto', titulo: 'A pergunta ao contrário',
      md: String.raw`No módulo anterior, perguntávamos: "quanto é $2^5$?" (resposta: $32$). Agora invertemos: **"a que expoente devo elevar 2 para obter 32?"** Resposta: $5$. Esse expoente tem nome: é o **logaritmo** de $32$ na base $2$, e escrevemos $\log_2 32 = 5$.

Alguns são fáceis de "ver": $\log_{10} 1000 = 3$, $\log_3 9 = 2$, $\log_2 \frac18 = -3$, $\log_5 1 = 0$.

E $\log_2 5$? Sabemos que $2^2 = 4 < 5 < 8 = 2^3$, então o expoente procurado está entre $2$ e $3$ (vale cerca de $2{,}32$). Ele **existe e é único** porque a função $2^x$ é crescente, contínua e assume todos os valores positivos. Esse é o ponto: logaritmo é só um **nome para um expoente**.`,
    },
    {
      tipo: 'definicao', titulo: 'Logaritmo',
      md: String.raw`Sejam $a > 0$, $a \neq 1$, e $b > 0$. O **logaritmo de $b$ na base $a$** é o único número real $c$ tal que $a^c = b$:
$$\log_a b = c \iff a^c = b.$$
Nomes: $a$ é a **base**, $b$ o **logaritmando**, $c$ o logaritmo. Condições de existência: **base positiva e diferente de 1, logaritmando positivo**.

Consequências imediatas da definição:
- $\log_a 1 = 0$ (pois $a^0 = 1$) e $\log_a a = 1$;
- $\log_a a^c = c$ e $a^{\log_a b} = b$ (uma operação desfaz a outra);
- $\log_a b = \log_a d \iff b = d$ (injetividade).

Notações: $\log b = \log_{10} b$ (decimal) e $\ln b = \log_e b$ (natural).`,
    },
    {
      tipo: 'quiz', pergunta: String.raw`Quanto vale $\log_3 \frac{1}{81}$?`,
      opcoes: ['$4$', '$-4$', String.raw`$\frac14$`, String.raw`$-\frac14$`, '$-27$'], correta: 1,
      explicacao: String.raw`$\frac{1}{81} = 3^{-4}$, então o expoente procurado é $-4$.`,
    },
    {
      tipo: 'teorema', titulo: 'Propriedades operatórias',
      md: String.raw`Para $a > 0$, $a \ne 1$, $x, y > 0$ e $r \in \mathbb{R}$:
$$\log_a(xy) = \log_a x + \log_a y, \qquad \log_a \frac{x}{y} = \log_a x - \log_a y, \qquad \log_a x^r = r\log_a x.$$
O logaritmo **transforma produto em soma** — exatamente o espelho de $a^{m+n} = a^m a^n$.`,
      prova: String.raw`Chame $m = \log_a x$ e $n = \log_a y$. Pela definição, $a^m = x$ e $a^n = y$.

**Produto:** $xy = a^m a^n = a^{m+n}$. Pela definição de logaritmo, $\log_a(xy) = m + n$.

**Quociente:** $\frac{x}{y} = \frac{a^m}{a^n} = a^{m - n}$, logo $\log_a\frac xy = m - n$.

**Potência:** $x^r = (a^m)^r = a^{rm}$, logo $\log_a x^r = rm = r\log_a x$.

Repare que **toda** propriedade do logaritmo é uma propriedade de potências "lida ao contrário".`,
    },
    {
      tipo: 'exemplo', titulo: 'Exemplo 1 — calculando com uma tabela mínima',
      md: String.raw`Sabendo que $\log 2 \approx 0{,}301$ e $\log 3 \approx 0{,}477$, calcule $\log 12$, $\log 5$ e $\log 1{,}5$.`,
      solucao: String.raw`**$\log 12$:** $12 = 2^2 \cdot 3$, então $\log 12 = 2\log 2 + \log 3 \approx 0{,}602 + 0{,}477 = 1{,}079$.

**$\log 5$:** o truque é $5 = \frac{10}{2}$: $\log 5 = \log 10 - \log 2 \approx 1 - 0{,}301 = 0{,}699$.

**$\log 1{,}5$:** $1{,}5 = \frac32$: $\log 1{,}5 = \log 3 - \log 2 \approx 0{,}176$.

Com só dois valores e as propriedades, calculamos muitos outros. Era assim que se faziam contas antes das calculadoras: tábuas de logaritmos transformavam multiplicações em somas.`,
    },
    {
      tipo: 'teorema', titulo: 'Mudança de base',
      md: String.raw`Para $a, c > 0$ diferentes de 1 e $b > 0$:
$$\log_a b = \frac{\log_c b}{\log_c a}.$$
Corolários: $\log_a b \cdot \log_b a = 1$ e $\log_{a^k} b = \frac1k \log_a b$.`,
      prova: String.raw`Seja $m = \log_a b$, ou seja, $a^m = b$. Aplicando $\log_c$ dos dois lados (pode, pois ambos são positivos) e usando a propriedade da potência:
$$\log_c (a^m) = \log_c b \ \Rightarrow\ m \log_c a = \log_c b.$$
Como $a \neq 1$, $\log_c a \neq 0$ e podemos dividir: $m = \frac{\log_c b}{\log_c a}$.

Para o corolário: $\log_a b \cdot \log_b a = \frac{\log_c b}{\log_c a}\cdot\frac{\log_c a}{\log_c b} = 1$.`,
    },
    {
      tipo: 'quiz', pergunta: String.raw`O produto $\log_2 3 \cdot \log_3 4 \cdot \log_4 5 \cdots \log_{63} 64$ vale:`,
      opcoes: ['$1$', '$5$', '$6$', '$32$', '$63$'], correta: 2,
      explicacao: String.raw`Escreva cada fator como $\frac{\ln(k+1)}{\ln k}$: o produto "telescopa" e sobra $\frac{\ln 64}{\ln 2} = \log_2 64 = 6$.`,
    },
    {
      tipo: 'texto', titulo: 'Explore as propriedades',
      md: String.raw`No widget abaixo, escolha dois números positivos $x$ e $y$ e uma base. Ele mostra $\log x$, $\log y$, $\log(xy)$ e $\log\frac xy$ lado a lado. Verifique com seus olhos que a soma dos dois primeiros dá o terceiro — e procure um contraexemplo para a "propriedade falsa" $\log(x + y) = \log x + \log y$ (você vai achar quase sempre!).`,
    },
    { tipo: 'widget', widget: 'PropriedadesLog' },
    {
      tipo: 'definicao', titulo: 'Função logarítmica',
      md: String.raw`Para $a > 0$, $a \neq 1$, a **função logarítmica de base $a$** é
$$g: (0, +\infty) \to \mathbb{R}, \qquad g(x) = \log_a x.$$
Ela é a **inversa** de $f(x) = a^x$: $\ g(f(x)) = x$ para todo $x$ real e $f(g(x)) = x$ para todo $x > 0$. Consequências:
- domínio $(0, +\infty)$, imagem $\mathbb{R}$;
- $a > 1$: **crescente**; $0 < a < 1$: **decrescente**;
- passa por $(1, 0)$ e por $(a, 1)$; o eixo $y$ é assíntota vertical;
- o gráfico é o **reflexo** do gráfico de $a^x$ em relação à reta $y = x$ (trocar $x$ com $y$).

Ela cresce **muito devagar**: $\log_2 x$ só chega a $10$ em $x = 1024$ e a $20$ em $x \approx 10^6$.`,
    },
    {
      tipo: 'texto', titulo: 'Veja o espelho',
      md: String.raw`No widget, mova a base e observe as duas curvas: $y = a^x$ e $y = \log_a x$. Marque um ponto $(p, q)$ na exponencial e confira que $(q, p)$ está na logarítmica. Note também o que acontece quando $a$ cruza o valor $1$: as duas curvas trocam de crescentes para decrescentes **juntas**.`,
    },
    { tipo: 'widget', widget: 'ExpLogEspelho', props: { modo: 'log' } },
    {
      tipo: 'figura', svg: figLog,
      legenda: 'y = 2^x e y = log₂ x são simétricas em relação à reta y = x: o ponto (1, 2) de uma corresponde ao ponto (2, 1) da outra.',
    },
    {
      tipo: 'teorema', titulo: 'Caracterização da função logarítmica',
      md: String.raw`Seja $f: (0, +\infty) \to \mathbb{R}$ **monótona injetiva** tal que
$$f(xy) = f(x) + f(y) \quad \text{para todos } x, y > 0.$$
Então existe $a > 0$, $a \neq 1$, com $f(x) = \log_a x$ para todo $x > 0$. Ou seja, as funções monótonas que transformam produtos em somas são exatamente os logaritmos.`,
      prova: String.raw`**Passo 1 — fatos básicos:** $f(1) = f(1 \cdot 1) = 2f(1)$, então $f(1) = 0$. Como $f$ é injetiva, $c = f(2) \neq f(1) = 0$.

**Passo 2 — transportar para uma função aditiva:** defina $h: \mathbb{R} \to \mathbb{R}$ por $h(t) = f(2^t)$. Ela é monótona injetiva (composição de monótonas injetivas) e
$$h(t + s) = f(2^t \cdot 2^s) = f(2^t) + f(2^s) = h(t) + h(s).$$
**Passo 3 — caracterização da função linear:** uma função monótona com $h(t + s) = h(t) + h(s)$ é linear: $h(t) = h(1)\,t = ct$ (resultado visto no módulo de função afim).

**Passo 4 — voltar:** para $x > 0$, escreva $x = 2^t$ com $t = \log_2 x$. Então $f(x) = h(t) = c\log_2 x$. Escolhendo $a = 2^{1/c}$, temos $\log_a x = \frac{\log_2 x}{\log_2 a} = \frac{\log_2 x}{1/c} = c\log_2 x$. Logo $f = \log_a$.`,
    },
    {
      tipo: 'exemplo', titulo: 'Exemplo 2 — equações logarítmicas',
      md: String.raw`Resolva: (a) $\log_2(x - 1) + \log_2(x + 1) = 3$; (b) $\log_x 49 = 2$; (c) $2^x = 5$.`,
      solucao: String.raw`**(a)** *Condições de existência:* $x - 1 > 0$ e $x + 1 > 0$, isto é, $x > 1$.
Pela propriedade do produto: $\log_2[(x - 1)(x + 1)] = 3$, logo $x^2 - 1 = 2^3 = 8$ e $x = \pm 3$. Só $x = 3$ satisfaz $x > 1$. **Resposta:** $S = \{3\}$.

**(b)** *Condições:* base $x > 0$, $x \neq 1$. Definição: $x^2 = 49$, $x = \pm 7$; só $x = 7$ serve. $S = \{7\}$.

**(c)** Aplique logaritmo decimal: $x\log 2 = \log 5$, logo $x = \frac{\log 5}{\log 2} = \log_2 5 \approx \frac{0{,}699}{0{,}301} \approx 2{,}32$.`,
    },
    {
      tipo: 'atencao',
      md: String.raw`Três armadilhas que o ENQ adora:
- **Esquecer as condições de existência.** Ao usar $\log A + \log B = \log(AB)$, você amplia o domínio (o produto pode ser positivo com $A$ e $B$ negativos). Sempre confira as soluções na equação **original**.
- $\log(x + y) \neq \log x + \log y$ e $(\log x)^2 \neq \log x^2$.
- Em inequações com base entre $0$ e $1$, o sentido **inverte**.`,
    },
    {
      tipo: 'exemplo', titulo: 'Exemplo 3 — inequações logarítmicas',
      md: String.raw`Resolva: (a) $\log_{1/2}(x - 3) > -1$; (b) $\log_2(x^2 - x) \le 1$.`,
      solucao: String.raw`**(a)** *Existência:* $x > 3$. Escreva $-1 = \log_{1/2} 2$. Como a base $\frac12 < 1$, a função é **decrescente** e o sentido inverte: $x - 3 < 2$, ou $x < 5$. Juntando: $S = (3, 5)$.

**(b)** *Existência:* $x^2 - x > 0 \iff x < 0$ ou $x > 1$. Escreva $1 = \log_2 2$; base $2 > 1$, sentido mantido: $x^2 - x \le 2 \iff x^2 - x - 2 \le 0 \iff -1 \le x \le 2$.
Interseção com a condição de existência: $S = [-1, 0) \cup (1, 2]$.`,
    },
    {
      tipo: 'quiz', pergunta: String.raw`O conjunto solução de $\log_{1/3}(x - 1) \ge -2$ é:`,
      opcoes: [String.raw`$x \ge 10$`, String.raw`$1 < x \le 10$`, String.raw`$x \le 10$`, String.raw`$1 < x \le 7$`, String.raw`$x > 1$`], correta: 1,
      explicacao: String.raw`Existência: $x > 1$. $-2 = \log_{1/3} 9$; base menor que 1 inverte: $x - 1 \le 9$, $x \le 10$. Juntando: $1 < x \le 10$.`,
    },
    {
      tipo: 'exemplo', titulo: 'Exemplo 4 — aplicações',
      md: String.raw`(a) Quantos algarismos tem $2^{100}$? (Use $\log 2 \approx 0{,}30103$.)
(b) A juros compostos de $10\%$ ao ano, em quanto tempo um capital dobra? (Use $\log 1{,}1 \approx 0{,}0414$.)`,
      solucao: String.raw`**(a)** Um inteiro $N$ tem $k$ algarismos quando $10^{k-1} \le N < 10^k$, isto é, $k - 1 \le \log N < k$. Então $k = \lfloor \log N \rfloor + 1$.
$\log 2^{100} = 100 \log 2 \approx 30{,}103$, logo $k = 31$ algarismos.

**(b)** $(1{,}1)^t = 2 \Rightarrow t = \frac{\log 2}{\log 1{,}1} \approx \frac{0{,}301}{0{,}0414} \approx 7{,}27$ anos. (Compare com a "regra do 72": $72/10 \approx 7{,}2$.)`,
    },
    {
      tipo: 'texto', titulo: 'Escalas logarítmicas no mundo real',
      md: String.raw`Quando uma grandeza varia em **muitas ordens de grandeza**, usamos seu logaritmo para torná-la manejável:
- **pH:** $\mathrm{pH} = -\log[\mathrm{H}^+]$. Água pura: $[\mathrm{H}^+] = 10^{-7}$, pH $7$. Cada unidade de pH a menos significa uma solução **10 vezes** mais ácida.
- **Escala Richter:** $M = \frac23 \log\frac{E}{E_0}$. Dois graus a mais significam $10^3 = 1000$ vezes mais energia.
- **Decibéis:** $\beta = 10\log\frac{I}{I_0}$. Aumentar $10$ dB é multiplicar a intensidade por $10$.

Em todos, a ideia é a mesma da caracterização: **multiplicar** a grandeza corresponde a **somar** na escala.`,
    },
    {
      tipo: 'dica',
      md: String.raw`Roteiro para equações e inequações logarítmicas:
1. Escreva as **condições de existência** antes de qualquer conta.
2. Reduza a uma igualdade/desigualdade entre logaritmos de mesma base (ou use a definição).
3. Elimine o log (por injetividade ou monotonicidade, **invertendo** se a base estiver em $(0,1)$).
4. **Interseccione** com as condições de existência.
5. Se aparecer $(\log x)^2$, substitua $y = \log x$.`,
    },
  ],
  pontosChave: [
    { ideia: 'Definição: log_a b = c se e só se a^c = b, com a > 0, a ≠ 1, b > 0', termos: ['a^c = b', 'expoente', 'definicao', 'base', 'logaritmando'] },
    { ideia: 'Propriedades: log do produto é soma, do quociente é diferença, da potência', termos: ['produto', 'soma', 'quociente', 'potencia', 'r log'] },
    { ideia: 'Mudança de base: log_a b = log_c b / log_c a', termos: ['mudanca de base', 'log_c b', 'divide'] },
    { ideia: 'Função logarítmica é a inversa da exponencial; gráfico simétrico em relação a y = x', termos: ['inversa', 'y = x', 'simetrico', 'reflexo', 'dominio positivo'] },
    { ideia: 'Condições de existência e verificação das soluções', termos: ['condicao de existencia', 'logaritmando positivo', 'verificar', 'descartar'] },
    { ideia: 'Inequações: inverter o sentido quando 0 < a < 1', termos: ['inverte', 'decrescente', 'base menor que 1'] },
    { ideia: 'Caracterização: monótona com f(xy) = f(x) + f(y) é logaritmo', termos: ['caracterizacao', 'f(xy)', 'soma', 'produto em soma'] },
    { ideia: 'Aplicações: número de algarismos, juros, pH, escalas', termos: ['algarismos', 'ph', 'richter', 'escala', 'juros'] },
  ],
  questoes: [
    {
      id: 'fn-lg-q01', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Calcule $\log_2 32$.`,
      resposta: 5,
      solucao: String.raw`$2^5 = 32$, logo $\log_2 32 = 5$.`,
    },
    {
      id: 'fn-lg-q02', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Calcule $\log_3 \frac{1}{81}$.`,
      resposta: -4,
      solucao: String.raw`$\frac{1}{81} = 3^{-4}$, logo o logaritmo é $-4$.`,
    },
    {
      id: 'fn-lg-q03', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Determine $x$ tal que $\log_x 49 = 2$.`,
      resposta: 7,
      solucao: String.raw`$x^2 = 49$ com $x > 0$, $x \ne 1$: $x = 7$.`,
    },
    {
      id: 'fn-lg-q04', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Calcule $\log_4 8$ (dê a resposta como fração ou decimal).`,
      resposta: '3/2',
      solucao: String.raw`$4^c = 8 \Rightarrow 2^{2c} = 2^3 \Rightarrow c = \frac32$.`,
    },
    {
      id: 'fn-lg-q05', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Sabendo que $\log 2 \approx 0{,}301$ e $\log 3 \approx 0{,}477$, o valor aproximado de $\log 12$ é:`,
      opcoes: [String.raw`$0{,}778$`, String.raw`$1{,}079$`, String.raw`$0{,}903$`, String.raw`$1{,}255$`, String.raw`$0{,}144$`], correta: 1,
      solucao: String.raw`$\log 12 = \log(2^2 \cdot 3) = 2\log 2 + \log 3 \approx 0{,}602 + 0{,}477 = 1{,}079$.`,
    },
    {
      id: 'fn-lg-q06', tipo: 'mc', categoria: 'conceito', dificuldade: 2,
      enunciado: String.raw`O domínio da função $f(x) = \log_{x - 1}(5 - x)$ é:`,
      opcoes: [String.raw`$(1, 5)$`, String.raw`$(1, 2) \cup (2, 5)$`, String.raw`$(-\infty, 5)$`, String.raw`$(2, 5)$`, String.raw`$[1, 5]$`], correta: 1,
      solucao: String.raw`Base: $x - 1 > 0$ e $x - 1 \neq 1$, isto é, $x > 1$ e $x \ne 2$. Logaritmando: $5 - x > 0$, $x < 5$. Domínio: $(1, 2) \cup (2, 5)$.`,
    },
    {
      id: 'fn-lg-q07', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Resolva $\log_2(x - 1) + \log_2(x + 1) = 3$.`,
      resposta: 3,
      solucao: String.raw`Existência: $x > 1$. Então $\log_2(x^2 - 1) = 3$, $x^2 = 9$, $x = \pm 3$; só $x = 3$ serve.`,
    },
    {
      id: 'fn-lg-q08', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`O conjunto solução da inequação $\log_{1/2}(x - 3) > -1$ é:`,
      opcoes: [String.raw`$(5, +\infty)$`, String.raw`$(3, 5)$`, String.raw`$(-\infty, 5)$`, String.raw`$(3, +\infty)$`, String.raw`$(3, \frac72)$`], correta: 1,
      solucao: String.raw`Existência $x > 3$. $-1 = \log_{1/2} 2$ e a base é menor que 1 (inverte): $x - 3 < 2$, $x < 5$. Logo $(3, 5)$.`,
    },
    {
      id: 'fn-lg-q09', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`O valor de $\log_2 3 \cdot \log_3 4 \cdot \log_4 5 \cdots \log_{63} 64$ é:`,
      opcoes: ['$1$', '$5$', '$6$', '$32$', '$64$'], correta: 2,
      solucao: String.raw`Mudando para base qualquer, $\prod_{k=2}^{63}\frac{\log(k+1)}{\log k} = \frac{\log 64}{\log 2} = \log_2 64 = 6$.`,
    },
    {
      id: 'fn-lg-q10', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Usando $\log 2 \approx 0{,}301$ e $\log 5 \approx 0{,}699$, resolva $2^x = 5$ (aproxime com duas casas decimais).`,
      resposta: 2.32, tolerancia: 0.02,
      solucao: String.raw`$x = \frac{\log 5}{\log 2} \approx \frac{0{,}699}{0{,}301} \approx 2{,}32$.`,
    },
    {
      id: 'fn-lg-q11', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Sabendo que $\log 2 \approx 0{,}30103$, o número $2^{100}$ tem quantos algarismos?`,
      opcoes: ['$30$', '$31$', '$32$', '$100$', '$301$'], correta: 1,
      solucao: String.raw`$\log 2^{100} = 30{,}103$, então $10^{30} \le 2^{100} < 10^{31}$: são $31$ algarismos.`,
    },
    {
      id: 'fn-lg-q12', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Uma solução tem concentração $[\mathrm{H}^+] = 2 \cdot 10^{-4}$ mol/L. Sendo $\mathrm{pH} = -\log[\mathrm{H}^+]$ e $\log 2 \approx 0{,}30$, o pH é aproximadamente:`,
      opcoes: [String.raw`$3{,}7$`, String.raw`$4{,}3$`, String.raw`$4{,}0$`, String.raw`$3{,}3$`, String.raw`$2{,}4$`], correta: 0,
      solucao: String.raw`$\log(2 \cdot 10^{-4}) = \log 2 - 4 \approx -3{,}70$, logo $\mathrm{pH} \approx 3{,}7$.`,
    },
    {
      id: 'fn-lg-q13', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Na escala Richter, $M = \frac23\log\frac{E}{E_0}$. Um terremoto de magnitude $8$ libera quantas vezes a energia de um terremoto de magnitude $6$?`,
      resposta: 1000,
      solucao: String.raw`$M_1 - M_2 = \frac23\log\frac{E_1}{E_2} = 2 \Rightarrow \log\frac{E_1}{E_2} = 3 \Rightarrow \frac{E_1}{E_2} = 10^3 = 1000$.`,
    },
    {
      id: 'fn-lg-q14', tipo: 'mc', categoria: 'calculo', dificuldade: 3,
      enunciado: String.raw`O conjunto solução de $\log_2(x^2 - x) \le 1$ é:`,
      opcoes: [String.raw`$[-1, 2]$`, String.raw`$[-1, 0) \cup (1, 2]$`, String.raw`$(0, 1)$`, String.raw`$(-\infty, 0) \cup (1, +\infty)$`, String.raw`$(1, 2]$`], correta: 1,
      solucao: String.raw`Existência: $x^2 - x > 0 \iff x < 0$ ou $x > 1$. Desigualdade (base $2 > 1$): $x^2 - x \le 2 \iff -1 \le x \le 2$. Interseção: $[-1, 0) \cup (1, 2]$.`,
    },
    {
      id: 'fn-lg-q15', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.25,
      enunciado: String.raw`Sejam $a, c > 0$, diferentes de $1$, e $x, y, b > 0$.`,
      itens: [
        { enunciado: String.raw`(a) Prove que $\log_a(xy) = \log_a x + \log_a y$.`, valor: 0.5, solucao: String.raw`Sejam $m = \log_a x$ e $n = \log_a y$, ou seja $a^m = x$, $a^n = y$. Então $xy = a^m a^n = a^{m+n}$, e pela definição $\log_a(xy) = m + n$.` },
        { enunciado: String.raw`(b) Prove que $\log_a b = \dfrac{\log_c b}{\log_c a}$.`, valor: 0.75, solucao: String.raw`Seja $m = \log_a b$, isto é, $a^m = b$. Aplicando $\log_c$: $\log_c a^m = \log_c b$, e pela propriedade da potência $m\log_c a = \log_c b$. Como $a \ne 1$, $\log_c a \ne 0$ (injetividade: $\log_c a = 0 = \log_c 1$ só se $a = 1$); dividindo, $m = \frac{\log_c b}{\log_c a}$.` },
      ],
      solucao: String.raw`Ambas as propriedades saem da definição de logaritmo e das propriedades das potências.`,
      rubrica: [
        '0,5: (a) usa a definição e a^m · a^n = a^{m+n}.',
        '0,25: (b) aplica log_c e a propriedade da potência.',
        '0,25: (b) justifica que log_c a ≠ 0.',
        '0,25: (b) conclui a fórmula.',
      ],
    },
    {
      id: 'fn-lg-q16', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
      enunciado: String.raw`Prove que $\log_2 3$ é um número irracional.`,
      solucao: String.raw`Note que $\log_2 3 > 0$, pois $3 > 1$. Suponha, por absurdo, que $\log_2 3 = \frac pq$ com $p, q$ inteiros positivos. Pela definição, $2^{p/q} = 3$; elevando à potência $q$: $2^p = 3^q$. O lado esquerdo é par (pois $p \ge 1$) e o direito é ímpar (produto de ímpares). Contradição. Logo $\log_2 3$ é irracional.

(Alternativa: pelo Teorema Fundamental da Aritmética, $2^p = 3^q$ com $p, q \ge 1$ é impossível, pois as fatorações seriam diferentes.)`,
      rubrica: [
        '0,25: observa que log_2 3 > 0 e supõe log_2 3 = p/q com p, q positivos.',
        '0,5: usa a definição para obter 2^p = 3^q.',
        '0,5: obtém a contradição por paridade (ou TFA).',
      ],
    },
    {
      id: 'fn-lg-q17', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
      enunciado: String.raw`Seja $f: (0, +\infty) \to \mathbb{R}$ tal que $f(xy) = f(x) + f(y)$ para todos $x, y > 0$.`,
      itens: [
        { enunciado: String.raw`(a) Prove que $f(1) = 0$ e $f\left(\frac1x\right) = -f(x)$.`, valor: 0.375, solucao: String.raw`$f(1) = f(1\cdot 1) = 2f(1) \Rightarrow f(1) = 0$. Então $0 = f(1) = f\left(x\cdot\frac1x\right) = f(x) + f\left(\frac1x\right)$.` },
        { enunciado: String.raw`(b) Prove que $f(x^n) = n f(x)$ para todo $n \in \mathbb{Z}$.`, valor: 0.375, solucao: String.raw`Para $n \ge 1$, por indução: $f(x^{n+1}) = f(x^n) + f(x) = nf(x) + f(x)$. Para $n = 0$: $f(1) = 0$. Para $n < 0$: $f(x^{n}) = f\big((x^{-n})^{-1}\big) = -f(x^{-n}) = -(-n)f(x) = nf(x)$, por (a).` },
        { enunciado: String.raw`(c) Prove que $f(x^{p/q}) = \frac pq f(x)$ para $p \in \mathbb{Z}$, $q \in \mathbb{N}^*$.`, valor: 0.5, solucao: String.raw`Seja $y = x^{p/q}$; então $y^q = x^p$. Por (b): $q f(y) = f(y^q) = f(x^p) = p f(x)$. Logo $f(y) = \frac pq f(x)$.` },
      ],
      solucao: String.raw`Tudo decorre da equação funcional: primeiro $f(1) = 0$, depois inteiros por indução e inversos, e racionais elevando à potência $q$.`,
      rubrica: [
        '0,375: f(1) = 0 e f(1/x) = −f(x).',
        '0,375: indução para n natural e extensão aos negativos.',
        '0,5: caso racional usando y^q = x^p.',
      ],
    },
    {
      id: 'fn-lg-q18', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.25,
      enunciado: String.raw`Considere a expressão $E(x) = (\log_2 x)^2 - 3\log_2 x + 2$, definida para $x > 0$.`,
      itens: [
        { enunciado: String.raw`(a) Resolva a equação $E(x) = 0$.`, valor: 0.5, solucao: String.raw`Com $y = \log_2 x$: $y^2 - 3y + 2 = 0$, $y \in \{1, 2\}$. Então $x = 2$ ou $x = 4$; ambos positivos. $S = \{2, 4\}$.` },
        { enunciado: String.raw`(b) Resolva a inequação $E(x) < 0$.`, valor: 0.75, solucao: String.raw`$y^2 - 3y + 2 < 0 \iff 1 < y < 2 \iff 1 < \log_2 x < 2$. Como $\log_2$ é crescente (base $2 > 1$): $2 < x < 4$. $S = (2, 4)$.` },
      ],
      solucao: String.raw`Substituição $y = \log_2 x$ reduz a uma quadrática; volta-se a $x$ usando a monotonicidade crescente de $\log_2$.`,
      rubrica: [
        '0,25: faz a substituição y = log_2 x.',
        '0,25: (a) resolve a quadrática e obtém x = 2 e x = 4.',
        '0,35: (b) estuda o sinal: 1 < y < 2.',
        '0,4: (b) converte para 2 < x < 4 justificando pela monotonicidade.',
      ],
    },
  ],
  ficha: {
    definicoes: [
      { nome: 'Logaritmo', md: String.raw`$\log_a b = c \iff a^c = b$ ($a > 0$, $a \neq 1$, $b > 0$).` },
      { nome: 'Logaritmos usuais', md: String.raw`$\log b = \log_{10} b$; $\ln b = \log_e b$.` },
      { nome: 'Função logarítmica', md: String.raw`$g(x) = \log_a x$, $g: (0, +\infty) \to \mathbb{R}$, inversa de $a^x$.` },
      { nome: 'Condições de existência', md: String.raw`Base positiva e $\ne 1$; logaritmando positivo.` },
    ],
    resultados: [
      { tipo: 'Propriedade', nome: 'Imediatas', md: String.raw`$\log_a 1 = 0$, $\log_a a = 1$, $a^{\log_a b} = b$, $\log_a a^c = c$.` },
      { tipo: 'Propriedade', nome: 'Produto e quociente', md: String.raw`$\log_a(xy) = \log_a x + \log_a y$; $\log_a\frac xy = \log_a x - \log_a y$.` },
      { tipo: 'Propriedade', nome: 'Potência', md: String.raw`$\log_a x^r = r\log_a x$.` },
      { tipo: 'Fórmula', nome: 'Mudança de base', md: String.raw`$\log_a b = \frac{\log_c b}{\log_c a}$; $\ \log_a b \cdot \log_b a = 1$; $\ \log_{a^k} b = \frac1k\log_a b$.` },
      { tipo: 'Propriedade', nome: 'Monotonicidade', md: String.raw`$a > 1$: crescente; $0 < a < 1$: decrescente. Injetora.` },
      { tipo: 'Propriedade', nome: 'Gráfico', md: String.raw`Passa por $(1, 0)$ e $(a, 1)$; eixo $y$ assíntota; simétrico de $a^x$ em relação a $y = x$.` },
      { tipo: 'Teorema', nome: 'Caracterização', md: String.raw`$f$ monótona injetiva com $f(xy) = f(x) + f(y)$ $\Rightarrow f = \log_a$ para algum $a$.` },
      { tipo: 'Fórmula', nome: 'Número de algarismos', md: String.raw`$N \ge 1$ inteiro tem $\lfloor \log N \rfloor + 1$ algarismos.` },
    ],
    dicas: [
      String.raw`Escreva as condições de existência ANTES de resolver.`,
      String.raw`$\log 5 = 1 - \log 2$: muito útil com tabela mínima.`,
      String.raw`Produtos encadeados $\log_a b \cdot \log_b c \cdots$ telescopam por mudança de base.`,
      String.raw`$(\log x)^2$ na equação: substitua $y = \log x$.`,
    ],
    erros: [
      String.raw`$\log(x + y) \ne \log x + \log y$ e $(\log x)^2 \ne 2\log x$.`,
      String.raw`Base em $(0,1)$: a inequação inverte o sentido.`,
      String.raw`Juntar logs ($\log A + \log B = \log AB$) pode criar soluções estranhas: confira na equação original.`,
    ],
  },
};
