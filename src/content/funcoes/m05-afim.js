export default {
  id: 'afim',
  titulo: 'Função afim',
  nivel: 2,
  duracao: 50,
  resumo: 'Função afim f(x) = ax + b: taxa de variação, gráfico, proporcionalidade, o teorema de caracterização por acréscimos e a relação com progressões aritméticas.',
  objetivos: [
    'Interpretar os coeficientes a (taxa de variação) e b (valor inicial) de uma função afim.',
    'Determinar uma função afim a partir de dois valores e estudar seu sinal.',
    'Entender o Teorema Fundamental da Proporcionalidade e sua prova.',
    'Usar o teorema de caracterização da função afim por acréscimos proporcionais.',
    'Relacionar funções afins e progressões aritméticas e modelar situações reais.',
  ],
  secoes: [
    {
      tipo: 'texto',
      titulo: 'A corrida de táxi',
      md: String.raw`Um táxi cobra 4,50 reais de bandeirada (só por entrar no carro) e mais 2,75 reais por quilômetro rodado. Quanto custa uma corrida de $x$ km?
$$P(x) = 2{,}75\,x + 4{,}50.$$

Repare no padrão: **cada quilômetro a mais acrescenta sempre os mesmos 2,75 reais**, não importa se é o 1º ou o 30º quilômetro. E o 4,50 é o valor "de partida", quando $x = 0$. Esse é o retrato de uma **função afim**: uma parte fixa mais uma parte que cresce em ritmo constante.

Muitos fenômenos do dia a dia são assim: conta de água com taxa mínima, salário com fixo mais comissão, conversão de Celsius para Fahrenheit, posição de um carro em velocidade constante.`,
    },
    {
      tipo: 'definicao',
      titulo: 'Função afim',
      md: String.raw`Uma função $f: \mathbb{R} \to \mathbb{R}$ é **afim** quando existem constantes reais $a$ e $b$ tais que
$$f(x) = ax + b \quad \text{para todo } x \in \mathbb{R}.$$

Casos particulares importantes:

- $b = 0$: $f(x) = ax$ é chamada **linear** (é o modelo da proporcionalidade);
- $a = 0$: $f(x) = b$ é **constante**;
- $a = 1$, $b = 0$: $f(x) = x$ é a **identidade**;
- $a = 1$: $f(x) = x + b$ é uma **translação**.

O número $b = f(0)$ é o **valor inicial**. O número $a$ é a **taxa de variação** (ou coeficiente angular). Não é correto chamar $a$ de "coeficiente angular" sem pensar: geometricamente, $a$ é a tangente do ângulo que o gráfico faz com o eixo $x$ — **se** as escalas dos eixos forem iguais.`,
    },
    {
      tipo: 'teorema',
      titulo: 'A taxa de variação é constante',
      md: String.raw`Se $f(x) = ax + b$, então, para quaisquer $x_1 \ne x_2$,
$$\frac{f(x_2) - f(x_1)}{x_2 - x_1} = a.$$
Em particular, o acréscimo $f(x + h) - f(x) = ah$ depende **só de $h$**, e não de $x$.`,
      prova: String.raw`Basta fazer a conta: $f(x_2) - f(x_1) = (ax_2 + b) - (ax_1 + b) = a(x_2 - x_1)$. Dividindo por $x_2 - x_1 \ne 0$ obtemos $a$.

Consequência prática: **conhecendo dois valores, conhecemos a função inteira**. A taxa $a$ sai do quociente acima, e depois $b = f(x_1) - a x_1$.`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 1 — a função por dois pontos',
      md: String.raw`Uma função afim satisfaz $f(2) = 7$ e $f(5) = 16$. Determine $f$ e calcule $f(10)$.`,
      solucao: String.raw`**Passo 1 (taxa):** $a = \dfrac{16 - 7}{5 - 2} = \dfrac{9}{3} = 3$.

**Passo 2 (valor inicial):** $b = f(2) - 3 \cdot 2 = 7 - 6 = 1$.

**Passo 3:** $f(x) = 3x + 1$. Conferindo: $f(5) = 16$ ✔. Então $f(10) = 31$.

Atalho mental: de 5 para 10 são 5 unidades, cada uma vale 3, logo $f(10) = 16 + 15 = 31$.`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Uma função afim tem $f(0) = 4$ e $f(2) = 10$. Qual é a taxa de variação $a$?`,
      opcoes: ['2', '3', '4', '5'],
      correta: 1,
      explicacao: String.raw`$a = \frac{10 - 4}{2 - 0} = 3$, e $b = f(0) = 4$: $f(x) = 3x + 4$.`,
    },
    {
      tipo: 'texto',
      titulo: 'O gráfico é uma reta',
      md: String.raw`Por que o gráfico de $f(x) = ax + b$ é uma reta? Tome três pontos quaisquer $P_i = (x_i, ax_i + b)$ do gráfico. A inclinação de $P_1P_2$ e a de $P_2P_3$ são ambas iguais a $a$ (teorema anterior). Dois segmentos com um ponto comum e mesma inclinação estão na mesma reta. Logo, quaisquer três pontos do gráfico são colineares: o gráfico é uma reta (não vertical). Reciprocamente, toda reta não vertical é gráfico de uma função afim.

Use o explorador: mexa em $a$ e em $b$. Note que $b$ só **desloca** a reta para cima/baixo (é onde ela corta o eixo $y$), enquanto $a$ controla a **inclinação**: observe o triangulinho com base 1 e altura $a$.`,
    },
    { tipo: 'widget', widget: 'AfimInterativa' },
    {
      tipo: 'figura',
      svg: '<svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" stroke-width="1.5" fill="none"><line x1="20" y1="220" x2="390" y2="220"/><line x1="60" y1="250" x2="60" y2="10"/></g><line x1="20" y1="200" x2="380" y2="40" stroke="var(--accent)" stroke-width="3"/><g stroke="var(--accent-2)" stroke-width="2" stroke-dasharray="5 4" fill="none"><line x1="150" y1="160" x2="290" y2="160"/><line x1="290" y1="160" x2="290" y2="97.8"/></g><circle cx="60" cy="182.2" r="5" fill="var(--accent)"/><circle cx="150" cy="160" r="4" fill="currentColor"/><circle cx="290" cy="97.8" r="4" fill="currentColor"/><g fill="currentColor" font-size="14"><text x="66" y="200">b = f(0)</text><text x="205" y="180">h</text><text x="298" y="135">a·h</text><text x="300" y="60">y = ax + b</text><text x="380" y="238">x</text><text x="44" y="20">y</text></g></svg>',
      legenda: 'Em qualquer trecho de comprimento h, a função afim sobe exatamente a·h. O ponto onde a reta corta o eixo y é (0, b).',
    },
    {
      tipo: 'teorema',
      titulo: 'Monotonia e sinal',
      md: String.raw`Seja $f(x) = ax + b$.

1. $f$ é crescente se $a > 0$, decrescente se $a < 0$ e constante se $a = 0$.
2. Se $a \ne 0$, $f$ é bijetiva, tem um único zero $x_0 = -\frac{b}{a}$, e a inversa $f^{-1}(y) = \frac{y - b}{a}$ também é afim.
3. Se $a > 0$: $f(x) < 0$ para $x < x_0$ e $f(x) > 0$ para $x > x_0$. Se $a < 0$, os sinais se invertem.`,
      prova: String.raw`(1) Se $x_1 < x_2$, então $f(x_2) - f(x_1) = a(x_2 - x_1)$, e $x_2 - x_1 > 0$. Logo o sinal da diferença é o sinal de $a$.

(2) $ax + b = y \iff x = \frac{y - b}{a}$, que existe e é único para cada $y$ quando $a \ne 0$. Com $y = 0$, $x_0 = -b/a$.

(3) Como $f(x_0) = 0$ e $f(x) - f(x_0) = a(x - x_0)$, temos $f(x) = a(x - x_0)$: o sinal de $f(x)$ é o sinal de $a$ vezes o sinal de $x - x_0$.`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 2 — inequação produto',
      md: String.raw`Resolva $(2x - 3)(5 - x) \ge 0$.`,
      solucao: String.raw`**Passo 1 (zeros):** $2x - 3 = 0 \iff x = \frac32$; $5 - x = 0 \iff x = 5$.

**Passo 2 (sinais):** $2x - 3$ ($a = 2 > 0$) é negativo antes de $\frac32$ e positivo depois. $5 - x$ ($a = -1 < 0$) é positivo antes de 5 e negativo depois.

**Passo 3 (quadro de sinais):**
- $x < \frac32$: $(-)\cdot(+) = -$;
- $\frac32 < x < 5$: $(+)\cdot(+) = +$;
- $x > 5$: $(+)\cdot(-) = -$.

Incluindo os zeros (a desigualdade é $\ge$): $S = \left[\frac32, 5\right]$.`,
    },
    {
      tipo: 'texto',
      titulo: 'Proporcionalidade: a função linear',
      md: String.raw`Dizemos que $y$ é **diretamente proporcional** a $x$ quando existe uma constante $k$ com $y = kx$. Na escola, a gente costuma "testar" proporcionalidade assim: dobrou $x$, dobrou $y$; triplicou $x$, triplicou $y$. Em linguagem de funções:
$$f(nx) = n\,f(x) \quad \text{para todo } n \in \mathbb{Z} \text{ e todo } x \in \mathbb{R}.$$

Mas atenção: isso é o mesmo que $f(x) = kx$? Testamos só multiplicadores **inteiros**! E se o $x$ for $\sqrt{2}$? O teorema seguinte (presente no livro de Elon Lages Lima, base do MA11) mostra que, com uma hipótese bem natural — **monotonia** — a resposta é sim. É exatamente isso que justifica a "regra de três".`,
    },
    {
      tipo: 'teorema',
      titulo: 'Teorema Fundamental da Proporcionalidade',
      md: String.raw`Seja $f: \mathbb{R} \to \mathbb{R}$ uma função crescente. São equivalentes:

1. $f(nx) = n\,f(x)$ para todo $n \in \mathbb{Z}$ e todo $x \in \mathbb{R}$;
2. pondo $a = f(1)$, tem-se $f(x) = ax$ para todo $x \in \mathbb{R}$;
3. $f(x + y) = f(x) + f(y)$ para quaisquer $x, y \in \mathbb{R}$.

(O mesmo vale para $f$ decrescente.)`,
      prova: String.raw`Vamos provar a parte central, (1) $\Rightarrow$ (2). As demais implicações são contas diretas: (2) $\Rightarrow$ (3) porque $a(x + y) = ax + ay$, e (3) $\Rightarrow$ (1) por indução em $n$ (com $f(0) = f(0 + 0) = 2f(0)$, que dá $f(0) = 0$, e $f(-x) + f(x) = f(0) = 0$).

**Passo 1 — racionais.** Seja $r = \frac{m}{n}$ com $m \in \mathbb{Z}$, $n \in \mathbb{N}$, $n \ge 1$. Então
$$n \cdot f(rx) = f(n \cdot rx) = f(mx) = m \cdot f(x),$$
logo $f(rx) = r f(x)$. Com $x = 1$: $f(r) = ar$ para **todo racional** $r$.

**Passo 2 — sinal de $a$.** Com $n = 0$, $f(0) = 0$. Como $f$ é crescente, $a = f(1) > f(0) = 0$.

**Passo 3 — irracionais, por contradição.** Suponha que, para algum $x$, $f(x) < ax$. Então $\frac{f(x)}{a} < x$. Entre dois reais distintos sempre há um racional: escolha $r \in \mathbb{Q}$ com
$$\frac{f(x)}{a} < r < x.$$
Da primeira desigualdade, $f(x) < ar = f(r)$. Da segunda, $r < x$, e como $f$ é crescente, $f(r) < f(x)$. Contradição! O caso $f(x) > ax$ é análogo (escolhe-se $r$ com $x < r < \frac{f(x)}{a}$). Logo $f(x) = ax$ para todo $x$. ∎

**Comentário:** a monotonia é o que "costura" os racionais aos irracionais. Sem ela, existem funções aditivas esquisitíssimas que não são lineares (mas não são construtíveis explicitamente).`,
    },
    {
      tipo: 'teorema',
      titulo: 'Caracterização da função afim',
      md: String.raw`Seja $f: \mathbb{R} \to \mathbb{R}$ monótona injetiva (crescente ou decrescente). Se o acréscimo $f(x + h) - f(x) = \varphi(h)$ depende apenas de $h$, mas não de $x$, então $f$ é afim: existem $a, b$ com $f(x) = ax + b$.`,
      prova: String.raw`**Passo 1 — $\varphi$ é aditiva.** Por hipótese, $\varphi(h) = f(x + h) - f(x)$ para **qualquer** $x$. Então
$$\varphi(h + k) = f(x + h + k) - f(x) = \underbrace{[f(x + k + h) - f(x + k)]}_{\varphi(h)} + \underbrace{[f(x + k) - f(x)]}_{\varphi(k)}.$$
Ou seja, $\varphi(h + k) = \varphi(h) + \varphi(k)$.

**Passo 2 — $\varphi$ é monótona.** Tomando $x = 0$, $\varphi(h) = f(h) - f(0)$: é $f$ deslocada verticalmente, logo tem a mesma monotonia de $f$.

**Passo 3 — usar o Teorema Fundamental.** $\varphi$ é monótona e aditiva (item 3 do teorema anterior), logo $\varphi(h) = ah$ com $a = \varphi(1)$.

**Passo 4 — conclusão.** Com $b = f(0)$: $f(x) = f(0) + [f(0 + x) - f(0)] = b + \varphi(x) = ax + b$. ∎

**Por que isso importa:** em problemas de modelagem, raramente alguém lhe dá a fórmula. O que se observa é "acréscimos iguais em $x$ produzem acréscimos iguais em $y$". O teorema garante que, então, o modelo correto é afim.`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Em qual das tabelas abaixo os valores podem ser de uma função afim?`,
      opcoes: [
        String.raw`$x$: 0, 1, 2, 3 e $y$: 1, 2, 4, 8`,
        String.raw`$x$: 0, 1, 2, 3 e $y$: 1, 4, 7, 10`,
        String.raw`$x$: 0, 1, 2, 3 e $y$: 0, 1, 4, 9`,
        String.raw`$x$: 0, 1, 2, 3 e $y$: 5, 4, 2, 1`,
      ],
      correta: 1,
      explicacao: String.raw`Para acréscimos iguais em $x$ (de 1 em 1), os acréscimos em $y$ precisam ser iguais. Só na segunda tabela eles são constantes: $+3, +3, +3$. Na quarta: $-1, -2, -1$.`,
    },
    {
      tipo: 'texto',
      titulo: 'Função afim e progressões aritméticas',
      md: String.raw`Se $x_1, x_2, x_3, \dots$ é uma **progressão aritmética** (PA) de razão $r$, isto é, $x_{n+1} = x_n + r$, e $f(x) = ax + b$, então
$$f(x_{n+1}) - f(x_n) = a(x_{n+1} - x_n) = ar.$$
Portanto **$f$ transforma PA em PA**: a sequência $f(x_1), f(x_2), \dots$ é uma PA de razão $ar$. Por exemplo, com $f(x) = 3x + 2$ e a PA $1, 4, 7, 10$ (razão 3), obtemos $5, 14, 23, 32$ (razão $9 = 3 \cdot 3$).

Vale a recíproca (outra forma do teorema de caracterização): se $f$ é monótona e transforma **toda** PA em PA, então $f$ é afim. A ideia: para quaisquer $x$ e $h$, a sequência $x - h, x, x + h$ é uma PA, logo $f(x) - f(x - h) = f(x + h) - f(x)$; a partir daí, usando a monotonia, mostra-se que o acréscimo depende só de $h$ e cai-se no teorema anterior (aceitaremos essa recíproca sem prova).

Uma PA, aliás, **é** uma função afim restrita aos naturais: $a_n = a_1 + (n - 1)r = rn + (a_1 - r)$.

No widget abaixo, escolha uma função e veja os acréscimos: com passos iguais em $x$, os "degraus" em $y$ são todos iguais se, e somente se, a função é afim.`,
    },
    { tipo: 'widget', widget: 'AcrescimosAfim' },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 3 — modelagem: qual plano de celular?',
      md: String.raw`O plano A cobra 30 reais fixos mais 0,50 real por minuto. O plano B cobra 50 reais fixos mais 0,25 real por minuto. A partir de quantos minutos o plano B passa a ser mais vantajoso?`,
      solucao: String.raw`**Passo 1 (modelos):** $A(t) = 30 + 0{,}5t$ e $B(t) = 50 + 0{,}25t$, com $t$ em minutos.

**Passo 2 (empate):** $30 + 0{,}5t = 50 + 0{,}25t \iff 0{,}25t = 20 \iff t = 80$.

**Passo 3 (comparar):** $A(t) - B(t) = 0{,}25t - 20$, que é uma função afim crescente, positiva para $t > 80$. Logo, acima de **80 minutos**, B é mais barato; abaixo, A é mais barato; em 80 minutos, ambos custam 70 reais.`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 4 — Celsius e Fahrenheit',
      md: String.raw`A água congela a $0\,°C = 32\,°F$ e ferve a $100\,°C = 212\,°F$. Sabendo que a conversão é afim, encontre $F(C)$ e a temperatura em que as duas escalas marcam o mesmo número.`,
      solucao: String.raw`Taxa: $a = \frac{212 - 32}{100 - 0} = 1{,}8$. Valor inicial: $F(0) = 32$. Logo $F = 1{,}8C + 32$.

Mesmo número: $C = 1{,}8C + 32 \iff -0{,}8C = 32 \iff C = -40$. Então $-40\,°C = -40\,°F$.

Por que é afim? Porque os termômetros são construídos com escalas uniformes: acréscimos iguais de temperatura correspondem a acréscimos iguais nas duas escalas — exatamente a hipótese do teorema de caracterização.`,
    },
    {
      tipo: 'atencao',
      md: String.raw`**"Afim" não é "proporcional".** $f(x) = 2x + 5$ é afim, mas $y$ **não** é proporcional a $x$: $f(1) = 7$ e $f(2) = 9 \ne 14$. O que é proporcional ao acréscimo de $x$ é o **acréscimo** de $y$: $\Delta y = a \cdot \Delta x$. Só quando $b = 0$ há proporcionalidade entre $x$ e $y$. Muitos erros de "regra de três" no cotidiano (e em questões do ENQ) vêm de ignorar a parte fixa $b$.`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Seja $f$ afim com $f(x + 2) - f(x) = 6$ para todo $x$ e $f(0) = 1$. Quanto vale $f(5)$?`,
      opcoes: ['11', '13', '16', '31'],
      correta: 2,
      explicacao: String.raw`Acréscimo de 6 para cada 2 unidades: $a = 3$. Com $b = 1$, $f(x) = 3x + 1$ e $f(5) = 16$.`,
    },
    {
      tipo: 'dica',
      md: String.raw`**Estratégia ENQ.** Quando uma questão disser "a variação de $y$ é proporcional à variação de $x$", "aumentos iguais produzem aumentos iguais" ou "a cada unidade, soma-se sempre o mesmo valor", pense imediatamente em função afim: ache $a$ pelo quociente de acréscimos e $b$ por um valor conhecido. Em demonstrações, cite o **teorema de caracterização** e verifique suas hipóteses (monotonia + acréscimo dependendo só de $h$).`,
    },
  ],
  pontosChave: [
    { ideia: 'Função afim é f(x) = ax + b; b = f(0) é o valor inicial', termos: ['ax + b', 'afim', 'valor inicial', 'f(0)'] },
    { ideia: 'Taxa de variação constante: [f(x2) - f(x1)]/(x2 - x1) = a', termos: ['taxa de variacao', 'constante', 'coeficiente', 'inclinacao'] },
    { ideia: 'Gráfico é uma reta; crescente se a > 0, decrescente se a < 0', termos: ['reta', 'crescente', 'decrescente', 'a > 0'] },
    { ideia: 'Teorema fundamental da proporcionalidade: f monótona com f(nx) = nf(x) é linear f(x) = ax', termos: ['proporcionalidade', 'f(nx)', 'linear', 'monotona', 'racional'] },
    { ideia: 'Caracterização: f monótona cujo acréscimo f(x+h) - f(x) depende só de h é afim', termos: ['caracterizacao', 'acrescimo', 'depende so de h', 'f(x+h)'] },
    { ideia: 'Função afim transforma PA de razão r em PA de razão ar', termos: ['progressao aritmetica', 'pa', 'razao ar'] },
    { ideia: 'Afim com b diferente de 0 não é proporcional', termos: ['nao e proporcional', 'parte fixa', 'b = 0'] },
  ],
  questoes: [
    {
      id: 'fn-af-q01', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Uma função afim $f$ satisfaz $f(1) = 5$ e $f(3) = 11$. Calcule $f(10)$.`,
      resposta: 32,
      solucao: String.raw`$a = \frac{11 - 5}{3 - 1} = 3$, $b = 5 - 3 = 2$. $f(x) = 3x + 2$ e $f(10) = 32$.`,
    },
    {
      id: 'fn-af-q02', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`A taxa média de variação de $f(x) = -4x + 7$ entre $x = 2$ e $x = 5$ é:`,
      opcoes: ['$-12$', '$-4$', '$4$', '$7$', '$-1$'],
      correta: 1,
      solucao: String.raw`Para função afim, a taxa de variação é sempre o coeficiente $a = -4$. Conferindo: $\frac{f(5) - f(2)}{3} = \frac{-13 - (-1)}{3} = -4$.`,
    },
    {
      id: 'fn-af-q03', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`O conjunto solução de $(2x - 3)(5 - x) \ge 0$ é:`,
      opcoes: [
        String.raw`$\left[\frac32, 5\right]$`,
        String.raw`$\left(-\infty, \frac32\right] \cup [5, +\infty)$`,
        String.raw`$\left(\frac32, 5\right)$`,
        String.raw`$[5, +\infty)$`,
        String.raw`$\left[-5, -\frac32\right]$`,
      ],
      correta: 0,
      solucao: String.raw`Zeros em $\frac32$ e $5$. O produto é positivo entre os zeros (o primeiro fator tem $a > 0$, o segundo $a < 0$) e negativo fora. Incluindo os zeros: $\left[\frac32, 5\right]$.`,
    },
    {
      id: 'fn-af-q04', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`O plano A cobra 30 reais mais 0,50 real por minuto; o plano B, 50 reais mais 0,25 real por minuto. Para quantos minutos os dois planos custam o mesmo?`,
      resposta: 80,
      solucao: String.raw`$30 + 0{,}5t = 50 + 0{,}25t \iff t = 80$.`,
    },
    {
      id: 'fn-af-q05', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Seja $f(x) = ax + b$ com $a > 0$ tal que $f(f(x)) = 4x + 9$ para todo $x$. Calcule $f(1)$.`,
      resposta: 5,
      solucao: String.raw`$f(f(x)) = a(ax + b) + b = a^2 x + (ab + b)$. Igualando: $a^2 = 4$, logo $a = 2$ (pois $a > 0$), e $3b = 9$, $b = 3$. Então $f(x) = 2x + 3$ e $f(1) = 5$.`,
    },
    {
      id: 'fn-af-q06', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`O gráfico de uma função afim passa por $(0, 3)$ e $(2, 0)$. A lei dessa função é:`,
      opcoes: [String.raw`$f(x) = -\frac32 x + 3$`, String.raw`$f(x) = \frac32 x + 3$`, String.raw`$f(x) = -\frac23 x + 3$`, String.raw`$f(x) = 3x + 2$`, String.raw`$f(x) = -\frac32 x + 2$`],
      correta: 0,
      solucao: String.raw`$b = 3$ e $a = \frac{0 - 3}{2 - 0} = -\frac32$.`,
    },
    {
      id: 'fn-af-q07', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Sabendo que a conversão de Celsius para Fahrenheit é afim, com $0\,°C = 32\,°F$ e $100\,°C = 212\,°F$, em que temperatura as duas escalas indicam o mesmo valor numérico?`,
      resposta: -40,
      solucao: String.raw`$F = 1{,}8C + 32$. $C = 1{,}8C + 32 \iff C = -40$.`,
    },
    {
      id: 'fn-af-q08', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Uma função afim satisfaz $f(x + 2) - f(x) = 6$ para todo $x$ e $f(0) = 1$. Então $f(5)$ vale:`,
      opcoes: ['11', '13', '16', '31', '15'],
      correta: 2,
      solucao: String.raw`$2a = 6 \Rightarrow a = 3$; $b = 1$; $f(5) = 16$.`,
    },
    {
      id: 'fn-af-q09', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Três máquinas iguais produzem 120 peças em 4 horas. Mantido o ritmo, quantas peças 5 dessas máquinas produzem em 6 horas?`,
      resposta: 300,
      solucao: String.raw`A produção é proporcional ao número de máquinas e ao tempo: cada máquina faz $\frac{120}{3 \cdot 4} = 10$ peças por hora. Logo $5 \cdot 6 \cdot 10 = 300$.`,
    },
    {
      id: 'fn-af-q10', tipo: 'mc', categoria: 'conceito', dificuldade: 3,
      enunciado: String.raw`Seja $f: \mathbb{R} \to \mathbb{R}$ crescente tal que $f(x + y) = f(x) + f(y)$ para quaisquer $x, y$ reais e $f(1) = 3$. Então $f(\sqrt{2})$ é igual a:`,
      opcoes: [String.raw`$3\sqrt2$`, String.raw`$\sqrt2 + 3$`, String.raw`$3$`, String.raw`$\sqrt6$`, 'não pode ser determinado'],
      correta: 0,
      solucao: String.raw`Pelo Teorema Fundamental da Proporcionalidade, $f$ crescente e aditiva é linear: $f(x) = f(1)x = 3x$. Logo $f(\sqrt2) = 3\sqrt2$.`,
    },
    {
      id: 'fn-af-q11', tipo: 'mc', categoria: 'conceito', dificuldade: 2,
      enunciado: String.raw`Um salário é composto por 1500 reais fixos mais 4% das vendas do mês. Sobre o salário $S$ em função das vendas $v$, é correto afirmar:`,
      opcoes: [
        String.raw`$S$ é proporcional a $v$.`,
        String.raw`Se as vendas dobram, o salário dobra.`,
        String.raw`O acréscimo de salário é proporcional ao acréscimo das vendas.`,
        String.raw`$S$ é uma função quadrática de $v$.`,
        String.raw`$S(0) = 0$.`,
      ],
      correta: 2,
      solucao: String.raw`$S(v) = 0{,}04v + 1500$ é afim com $b \ne 0$: não é proporcional (e $S(0) = 1500$), mas $\Delta S = 0{,}04\,\Delta v$.`,
    },
    {
      id: 'fn-af-q12', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2,
      enunciado: String.raw`Seja $f(x) = ax + b$.`,
      itens: [
        { enunciado: String.raw`(a) Prove que, se $(x_n)$ é uma progressão aritmética de razão $r$, então $(f(x_n))$ é uma progressão aritmética. Qual a sua razão?`, valor: 0.75, solucao: String.raw`$f(x_{n+1}) - f(x_n) = a x_{n+1} + b - a x_n - b = a(x_{n+1} - x_n) = ar$, constante. Logo $(f(x_n))$ é PA de razão $ar$.` },
        { enunciado: String.raw`(b) Mostre que toda PA $(a_n)_{n \ge 1}$ é a restrição a $\mathbb{N}$ de uma função afim.`, valor: 0.5, solucao: String.raw`$a_n = a_1 + (n - 1)r = rn + (a_1 - r)$, isto é, $a_n = g(n)$ com $g(x) = rx + (a_1 - r)$, afim.` },
      ],
      valor: 1.25,
      solucao: String.raw`Ver itens.`,
      rubrica: ['0,5: calcula a diferença de termos consecutivos e conclui que é constante', '0,25: identifica a razão ar', '0,5: escreve a_n como função afim de n'],
    },
    {
      id: 'fn-af-q13', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3,
      enunciado: String.raw`Seja $f: \mathbb{R} \to \mathbb{R}$ crescente tal que, para todo $h$, o acréscimo $f(x + h) - f(x)$ não depende de $x$. Supondo conhecido o Teorema Fundamental da Proporcionalidade (uma função crescente e aditiva $\varphi$ satisfaz $\varphi(x) = \varphi(1)\,x$), prove que $f$ é afim.`,
      valor: 1.25,
      solucao: String.raw`Defina $\varphi(h) = f(x + h) - f(x)$, que por hipótese independe de $x$; em particular $\varphi(h) = f(h) - f(0)$.

**Aditiva:** $\varphi(h + k) = f(x + h + k) - f(x) = [f((x + k) + h) - f(x + k)] + [f(x + k) - f(x)] = \varphi(h) + \varphi(k)$.

**Crescente:** $\varphi(h) = f(h) - f(0)$ e $f$ é crescente.

Pelo teorema, $\varphi(h) = ah$ com $a = \varphi(1)$. Então $f(x) = f(0) + \varphi(x) = ax + b$, com $b = f(0)$.`,
      rubrica: ['0,25: define φ e observa que φ(h) = f(h) - f(0)', '0,5: prova a aditividade de φ', '0,25: justifica a monotonia de φ', '0,25: aplica o teorema e conclui f(x) = ax + b'],
    },
    {
      id: 'fn-af-q14', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2,
      enunciado: String.raw`Sejam $f(x) = ax + b$ e $g(x) = cx + d$ funções afins.`,
      itens: [
        { enunciado: String.raw`(a) Mostre que $g \circ f$ é afim e determine seus coeficientes.`, valor: 0.5, solucao: String.raw`$g(f(x)) = c(ax + b) + d = (ac)x + (bc + d)$: afim com taxa $ac$ e valor inicial $bc + d$.` },
        { enunciado: String.raw`(b) Determine todas as funções afins $f$ tais que $f \circ f$ é a identidade.`, valor: 0.75, solucao: String.raw`Por (a), $f(f(x)) = a^2 x + (ab + b)$. Precisamos $a^2 = 1$ e $b(a + 1) = 0$. Se $a = 1$: $2b = 0$, $b = 0$, $f(x) = x$. Se $a = -1$: qualquer $b$ serve, $f(x) = -x + b$. Conferindo: $-(-x + b) + b = x$. Resposta: $f(x) = x$ ou $f(x) = b - x$, $b \in \mathbb{R}$.` },
      ],
      valor: 1.25,
      solucao: String.raw`Ver itens.`,
      rubrica: ['0,5: composição correta com coeficientes', '0,25: monta o sistema a² = 1 e b(a+1) = 0', '0,5: analisa os dois casos e encontra todas as soluções'],
    },
    {
      id: 'fn-af-q15', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3,
      enunciado: String.raw`Seja $f: \mathbb{R} \to \mathbb{R}$ crescente com $f(nx) = n f(x)$ para todo $n \in \mathbb{Z}$ e todo $x \in \mathbb{R}$. Seja $a = f(1)$.`,
      itens: [
        { enunciado: String.raw`(a) Prove que $f(r) = ar$ para todo $r \in \mathbb{Q}$.`, valor: 0.5, solucao: String.raw`Seja $r = m/n$, $n \ge 1$. Então $n f(r) = f(nr) = f(m) = f(m \cdot 1) = m f(1) = ma$, logo $f(r) = \frac{m}{n} a = ar$.` },
        { enunciado: String.raw`(b) Prove que $f(x) = ax$ para todo $x \in \mathbb{R}$.`, valor: 0.75, solucao: String.raw`$f(0) = f(0 \cdot 1) = 0$ e $a = f(1) > f(0) = 0$. Se $f(x) < ax$ para algum $x$, existe racional $r$ com $f(x)/a < r < x$; então $f(r) = ar > f(x)$, mas $r < x$ e $f$ crescente dão $f(r) < f(x)$: contradição. Se $f(x) > ax$, escolha $r$ com $x < r < f(x)/a$: $f(r) = ar < f(x)$, mas $r > x$ dá $f(r) > f(x)$: contradição. Logo $f(x) = ax$.` },
      ],
      valor: 1.25,
      solucao: String.raw`Ver itens. É a prova do Teorema Fundamental da Proporcionalidade.`,
      rubrica: ['0,5: item (a) completo', '0,25: mostra que a > 0', '0,5: argumento por contradição usando a densidade de Q nos dois casos'],
    },
  ],
  ficha: {
    definicoes: [
      { nome: 'Função afim', md: String.raw`$f(x) = ax + b$, $a, b \in \mathbb{R}$.` },
      { nome: 'Função linear', md: String.raw`Caso $b = 0$: $f(x) = ax$ (modelo da proporcionalidade).` },
      { nome: 'Taxa de variação', md: String.raw`$a = \dfrac{f(x_2) - f(x_1)}{x_2 - x_1}$, independe de $x_1 \ne x_2$.` },
      { nome: 'Valor inicial', md: String.raw`$b = f(0)$: ordenada do ponto onde o gráfico corta o eixo $y$.` },
      { nome: 'Grandezas proporcionais', md: String.raw`$y = kx$ para uma constante $k$; equivalente (com monotonia) a $f(nx) = nf(x)$.` },
    ],
    resultados: [
      { tipo: 'Propriedade', nome: 'Acréscimo', md: String.raw`$f(x + h) - f(x) = ah$, depende só de $h$.` },
      { tipo: 'Propriedade', nome: 'Gráfico', md: String.raw`O gráfico é uma reta não vertical; toda reta não vertical é gráfico de afim.` },
      { tipo: 'Proposição', nome: 'Monotonia', md: String.raw`$a > 0$: crescente; $a < 0$: decrescente; $a = 0$: constante.` },
      { tipo: 'Fórmula', nome: 'Zero e inversa', md: String.raw`Se $a \ne 0$: zero $x_0 = -b/a$, $f(x) = a(x - x_0)$, $f^{-1}(y) = (y - b)/a$.` },
      { tipo: 'Teorema', nome: 'Fundamental da Proporcionalidade', md: String.raw`$f$ crescente com $f(nx) = nf(x)$, $\forall n \in \mathbb{Z}$ $\iff f(x) = ax$, $a = f(1)$ $\iff f(x + y) = f(x) + f(y)$.` },
      { tipo: 'Teorema', nome: 'Caracterização da afim', md: String.raw`$f$ monótona com $f(x + h) - f(x)$ dependendo só de $h$ $\Rightarrow f(x) = ax + b$.` },
      { tipo: 'Proposição', nome: 'PA', md: String.raw`Afim leva PA de razão $r$ em PA de razão $ar$; PA é afim restrita a $\mathbb{N}$: $a_n = rn + (a_1 - r)$.` },
      { tipo: 'Propriedade', nome: 'Composição', md: String.raw`$(cx + d) \circ (ax + b) = acx + (bc + d)$: composta de afins é afim.` },
    ],
    dicas: [
      String.raw`Dois valores determinam a afim: $a$ pelo quociente dos acréscimos, depois $b = f(x_1) - ax_1$.`,
      String.raw`Sinal de $ax + b$: mesmo sinal de $a$ à direita do zero, sinal contrário à esquerda.`,
      String.raw`"Acréscimos iguais geram acréscimos iguais" $\Rightarrow$ afim (teorema de caracterização).`,
      String.raw`Inequações produto/quociente: quadro de sinais com os zeros de cada fator.`,
    ],
    erros: [
      String.raw`Afim com $b \ne 0$ **não** é proporcional: dobrar $x$ não dobra $y$.`,
      String.raw`Na inequação quociente, o zero do denominador nunca entra na solução.`,
      String.raw`No Teorema Fundamental, a monotonia é essencial para passar dos racionais aos reais.`,
    ],
  },
};
