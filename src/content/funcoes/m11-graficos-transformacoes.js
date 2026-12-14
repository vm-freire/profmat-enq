// Módulo 11 — Gráficos e transformações; funções por partes, modulares e periódicas
export default {
  id: 'graficos-transformacoes',
  titulo: 'Gráficos e transformações',
  nivel: 5,
  duracao: 55,
  resumo: 'Como o gráfico de f muda quando fazemos a·f(bx+c)+d; paridade; funções definidas por partes, modulares, máximo inteiro e funções periódicas.',
  objetivos: [
    'Obter o gráfico de $a\\,f(bx+c)+d$ a partir do gráfico de $f$, na ordem correta.',
    'Reconhecer e demonstrar propriedades de funções pares e ímpares.',
    'Trabalhar com funções definidas por partes e com o máximo inteiro.',
    'Resolver equações e inequações modulares, distinguindo $|f(x)|$ de $f(|x|)$.',
    'Determinar períodos fundamentais e provar que uma função é (ou não é) periódica.',
  ],
  secoes: [
    {
      tipo: 'texto',
      titulo: 'O gráfico como fotografia',
      md: String.raw`O **gráfico** de uma função $f: D \to \mathbb{R}$ é o conjunto
$$G(f) = \{(x, f(x)) : x \in D\} \subset \mathbb{R}^2.$$
Pense nele como uma **fotografia** da função: num relance você vê onde ela cresce, onde é positiva, onde atinge máximo...

Neste módulo vamos aprender a **editar a foto**: se você já conhece o gráfico de $f$ (por exemplo $y = x^2$ ou $y = \mathrm{sen}\,x$), consegue desenhar sem fazer tabela o gráfico de $f(x) + 3$, $f(x - 2)$, $-f(x)$, $2f(x)$, $f(3x)$, $|f(x)|$... São só **deslocamentos, reflexões e esticões** da mesma foto. Isso economiza um tempo enorme na prova.`,
    },
    {
      tipo: 'teorema',
      titulo: 'Translações',
      md: String.raw`Seja $c > 0$ e $d \in \mathbb{R}$.
- O gráfico de $y = f(x) + d$ é o de $f$ **deslocado verticalmente** de $d$ (para cima se $d > 0$, para baixo se $d < 0$).
- O gráfico de $y = f(x - c)$ é o de $f$ deslocado $c$ unidades para a **direita**; o de $y = f(x + c)$, $c$ unidades para a **esquerda**.`,
      prova: String.raw`**Vertical.** $(x, y) \in G(f) \iff y = f(x) \iff y + d = f(x) + d \iff (x, y + d) \in G(f + d)$. Cada ponto subiu $d$.

**Horizontal.** Seja $g(x) = f(x - c)$. Então $(x, y) \in G(f) \iff y = f(x) = f((x + c) - c) = g(x + c) \iff (x + c, y) \in G(g)$. Cada ponto andou $c$ para a **direita**.

O "sinal trocado" assusta, mas tem uma leitura intuitiva: em $g(x) = f(x - 2)$, para $g$ "repetir" o que $f$ fazia em $0$, é preciso esperar $x$ chegar a $2$. A função fica **atrasada** — ou seja, deslocada para a direita.`,
    },
    {
      tipo: 'figura',
      svg: `<svg viewBox="0 0 300 240" xmlns="http://www.w3.org/2000/svg">
  <line x1="10" y1="220" x2="295" y2="220" stroke="currentColor" stroke-width="1.2" opacity="0.6"/>
  <line x1="110" y1="5" x2="110" y2="235" stroke="currentColor" stroke-width="1.2" opacity="0.6"/>
  <path d="M34 16 L39 42 L44 67 L50 89 L55 110 L60 129 L65 147 L70 162 L75 176 L80 187 L85 197 L90 205 L95 212 L100 216 L105 219 L110 220 L115 219 L120 216 L125 212 L130 205 L135 197 L140 187 L145 176 L150 162 L155 147 L160 129 L165 110 L170 89 L176 67 L181 42 L186 16" fill="none" stroke="var(--ink-2)" stroke-width="2" stroke-dasharray="6 4"/>
  <path d="M90 -12 L95 14 L100 39 L106 61 L111 82 L116 101 L121 119 L126 134 L131 148 L136 159 L141 169 L146 177 L151 184 L156 188 L161 191 L166 192 L171 191 L176 188 L181 184 L186 177 L191 169 L196 159 L201 148 L206 134 L211 119 L216 101 L221 82 L226 61 L232 39 L237 14 L242 -12" fill="none" stroke="var(--accent)" stroke-width="2.6"/>
  <line x1="113" y1="219" x2="160" y2="195" stroke="var(--accent-2)" stroke-width="2"/>
  <polygon points="166,192 156,193 160,199" fill="var(--accent-2)"/>
  <circle cx="110" cy="220" r="4" fill="var(--ink-2)"/>
  <circle cx="166" cy="192" r="4.5" fill="var(--accent)"/>
  <text x="60" y="30" fill="var(--ink-2)" font-size="12">y = x²</text>
  <text x="200" y="30" fill="var(--accent)" font-size="12">y = (x − 2)² + 1</text>
  <text x="172" y="210" fill="currentColor" font-size="11">(2, 1)</text>
  <text x="118" y="236" fill="currentColor" font-size="11">(0, 0)</text>
</svg>`,
      legenda: 'O vértice (0,0) da parábola y = x² vai para (2,1): duas unidades para a direita (x − 2) e uma para cima (+1). A forma da curva não muda.',
    },
    {
      tipo: 'teorema',
      titulo: 'Reflexões e dilatações',
      md: String.raw`- $y = -f(x)$: reflexão do gráfico no **eixo $x$**.
- $y = f(-x)$: reflexão no **eixo $y$**.
- $y = a f(x)$, $a > 0$: **dilatação vertical** de fator $a$ (estica se $a > 1$, achata se $0 < a < 1$). Os zeros de $f$ não se mexem.
- $y = f(bx)$, $b > 0$: **dilatação horizontal** de fator $\frac{1}{b}$ (comprime se $b > 1$, estica se $0 < b < 1$). O ponto em $x = 0$ não se mexe.`,
      prova: String.raw`Mesma técnica das translações: acompanhe um ponto $(x_0, y_0)$ do gráfico de $f$.

- $(x_0, y_0) \mapsto (x_0, -y_0)$ pertence a $G(-f)$: reflexão no eixo $x$.
- Para $g(x) = f(-x)$: $g(-x_0) = f(x_0) = y_0$, logo $(-x_0, y_0) \in G(g)$: reflexão no eixo $y$.
- Para $g = af$: $(x_0, a y_0) \in G(g)$; as ordenadas são multiplicadas por $a$.
- Para $g(x) = f(bx)$: $g\left(\frac{x_0}{b}\right) = f(x_0) = y_0$, logo $\left(\frac{x_0}{b}, y_0\right) \in G(g)$; as abscissas são **divididas** por $b$. Com $b = 2$, tudo acontece "na metade do tempo": compressão.`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`O gráfico de $g(x) = f(x + 3) - 1$ é obtido do gráfico de $f$ por um deslocamento de`,
      opcoes: ['3 para a direita e 1 para baixo', '3 para a esquerda e 1 para baixo', '3 para a esquerda e 1 para cima', '3 para a direita e 1 para cima'],
      correta: 1,
      explicacao: String.raw`$f(x + 3) = f(x - (-3))$: deslocamento de $3$ para a **esquerda**. O $-1$ fora da função desce o gráfico $1$ unidade.`,
    },
    {
      tipo: 'dica',
      md: String.raw`**A ordem certa em $y = a\,f(bx + c) + d$.** O erro mais comum é ler "$+c$" como "anda $c$". Antes, **fatore o $b$**:
$$a\,f(bx + c) + d = a\,f\!\left(b\left(x + \tfrac{c}{b}\right)\right) + d.$$
Agora siga, a partir do gráfico de $f$:
1. **dilatação horizontal** de fator $\frac{1}{|b|}$ (e reflexão no eixo $y$ se $b < 0$);
2. **translação horizontal** de $-\frac{c}{b}$ (isto é, para a esquerda se $\frac{c}{b} > 0$);
3. **dilatação vertical** de fator $|a|$ (e reflexão no eixo $x$ se $a < 0$);
4. **translação vertical** de $d$.

Regra mnemônica: **o que está dentro do parêntese mexe no eixo $x$ e age "ao contrário"; o que está fora mexe no eixo $y$ e age "como se lê".**`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 1 — Montando um gráfico por etapas',
      md: String.raw`Esboce $g(x) = 2\,\mathrm{sen}\left(2x - \frac{\pi}{2}\right) + 1$ a partir de $y = \mathrm{sen}\,x$ e determine período, imagem e o primeiro máximo positivo.`,
      solucao: String.raw`**Fatorando:** $g(x) = 2\,\mathrm{sen}\left(2\left(x - \frac{\pi}{4}\right)\right) + 1$.

**Passo 1:** $\mathrm{sen}\,2x$ — comprime horizontalmente pela metade; período passa de $2\pi$ para $\pi$.

**Passo 2:** $\mathrm{sen}\left(2(x - \frac{\pi}{4})\right)$ — desloca $\frac{\pi}{4}$ para a direita. (Atenção: **não** é $\frac{\pi}{2}$!)

**Passo 3:** multiplica por $2$ — a amplitude vira $2$; os valores vão de $-2$ a $2$.

**Passo 4:** soma $1$ — sobe tudo $1$; imagem $[-1, 3]$.

**Período:** $\frac{2\pi}{2} = \pi$. **Máximo:** $g = 3$ quando $2x - \frac{\pi}{2} = \frac{\pi}{2}$, isto é, $x = \frac{\pi}{2}$. Conferindo: $g(\frac{\pi}{2}) = 2\,\mathrm{sen}\,\frac{\pi}{2} + 1 = 3$. ✓`,
    },
    {
      tipo: 'texto',
      md: String.raw`**Experimente:** no widget abaixo, escolha uma função-base e mexa nos controles $a$, $b$, $c$ e $d$ de $y = a\,f(bx + c) + d$. A curva tracejada é a original. Faça um teste de cada vez: só $d$; só $c$ (repare que a curva anda **contra** o sinal); só $b$ (com $b = 2$ e depois $b = 0{,}5$); só $a$ negativo. Depois tente reproduzir o Exemplo 1.`,
    },
    { tipo: 'widget', widget: 'TransformacoesGrafico' },
    {
      tipo: 'quiz',
      pergunta: String.raw`O gráfico de $y = f(2x - 6)$ é obtido do gráfico de $y = f(2x)$ por qual translação horizontal?`,
      opcoes: ['6 unidades para a direita', '3 unidades para a direita', '6 unidades para a esquerda', '3 unidades para a esquerda'],
      correta: 1,
      explicacao: String.raw`$f(2x - 6) = f(2(x - 3))$. Partindo de $h(x) = f(2x)$, temos $f(2x - 6) = h(x - 3)$: translação de $3$ para a direita.`,
    },
    {
      tipo: 'definicao',
      titulo: 'Funções pares e ímpares',
      md: String.raw`Seja $D \subset \mathbb{R}$ **simétrico** ($x \in D \Rightarrow -x \in D$). Uma função $f: D \to \mathbb{R}$ é
- **par** se $f(-x) = f(x)$ para todo $x \in D$ — gráfico simétrico em relação ao **eixo $y$**;
- **ímpar** se $f(-x) = -f(x)$ para todo $x \in D$ — gráfico simétrico em relação à **origem**.

Exemplos: $x^2$, $x^4$, $|x|$, $\cos x$ são pares; $x$, $x^3$, $\mathrm{sen}\,x$, $\mathrm{tg}\,x$ são ímpares; $x + 1$ e $2^x$ não são nem uma coisa nem outra. O nome vem dos polinômios: $x^n$ é par se $n$ é par e ímpar se $n$ é ímpar.

Observação útil: se $f$ é ímpar e $0 \in D$, então $f(0) = -f(0)$, logo $f(0) = 0$.`,
    },
    {
      tipo: 'teorema',
      titulo: 'Decomposição em parte par e parte ímpar',
      md: String.raw`Toda função $f: \mathbb{R} \to \mathbb{R}$ se escreve, de modo **único**, como $f = p + i$ com $p$ par e $i$ ímpar. Explicitamente:
$$p(x) = \frac{f(x) + f(-x)}{2}, \qquad i(x) = \frac{f(x) - f(-x)}{2}.$$`,
      prova: String.raw`**Existência.** Basta conferir: $p(-x) = \frac{f(-x) + f(x)}{2} = p(x)$ (par); $i(-x) = \frac{f(-x) - f(x)}{2} = -i(x)$ (ímpar); e $p(x) + i(x) = \frac{2f(x)}{2} = f(x)$.

*De onde saíram essas fórmulas?* Se $f = p + i$, então $f(-x) = p(x) - i(x)$. Somando e subtraindo as duas igualdades, isolamos $p$ e $i$ — é a "análise" que descobre a resposta.

**Unicidade.** Se $f = p + i = p' + i'$, então $h = p - p' = i' - i$ é par (diferença de pares) e ímpar (diferença de ímpares). Logo $h(x) = h(-x) = -h(x)$, donde $h(x) = 0$ para todo $x$: $p = p'$ e $i = i'$.

Exemplo: $f(x) = 2^x$ tem parte par $\frac{2^x + 2^{-x}}{2}$ e parte ímpar $\frac{2^x - 2^{-x}}{2}$.`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Qual das funções abaixo é ímpar?`,
      opcoes: [String.raw`$f(x) = x^3 + 1$`, String.raw`$f(x) = x\,\mathrm{sen}\,x$`, String.raw`$f(x) = x^3 \cos x$`, String.raw`$f(x) = |x| + x^2$`],
      correta: 2,
      explicacao: String.raw`$(-x)^3\cos(-x) = -x^3\cos x$. As outras: $x^3 + 1$ não é par nem ímpar; $x\,\mathrm{sen}\,x$ é par (ímpar × ímpar); $|x| + x^2$ é par.`,
    },
    {
      tipo: 'texto',
      titulo: 'Funções definidas por partes',
      md: String.raw`Muitas situações reais mudam de "regra" conforme a faixa da variável: conta de água, imposto de renda, tarifa de táxi com bandeirada. Escrevemos, por exemplo,
$$f(x) = \begin{cases} 30, & 0 \le x \le 10 \\ 30 + 5(x - 10), & x > 10 \end{cases}$$
(conta de água, em reais, para um consumo de $x$ m³: até $10$ m³ paga-se a tarifa mínima; cada m³ excedente custa $5$ reais).

Para desenhar, desenhe **cada pedaço só no seu intervalo** e marque com bolinha cheia ou vazia quem pertence a cada parte. Para calcular $f(a)$, primeiro descubra **em que faixa** $a$ está.

Dois exemplos importantíssimos de funções por partes:
- o **módulo**: $|x| = x$ se $x \ge 0$ e $|x| = -x$ se $x < 0$;
- o **máximo inteiro** (ou "piso"): $\lfloor x \rfloor$ é o maior inteiro $\le x$. Assim $\lfloor 2{,}7 \rfloor = 2$, $\lfloor 3 \rfloor = 3$ e $\lfloor -2{,}5 \rfloor = -3$ (cuidado com os negativos!). A **parte fracionária** é $\{x\} = x - \lfloor x \rfloor \in [0, 1)$. O gráfico de $\lfloor x \rfloor$ é uma escada.`,
    },
    {
      tipo: 'definicao',
      titulo: 'Módulo e distância',
      md: String.raw`Para $x \in \mathbb{R}$, $|x| = \max\{x, -x\}$, e $|x - a|$ é a **distância** entre $x$ e $a$ na reta. Por isso:
$$|x - a| < r \iff a - r < x < a + r, \qquad |x - a| > r \iff x < a - r \text{ ou } x > a + r \quad (r > 0).$$
Duas construções gráficas diferentes — não confunda:
- $y = |f(x)|$: a parte do gráfico de $f$ que está **abaixo** do eixo $x$ é **refletida para cima**; o resto fica igual.
- $y = f(|x|)$: apaga-se a parte com $x < 0$ e **copia-se a parte $x \ge 0$ no lado esquerdo**, por reflexão no eixo $y$. O resultado é sempre uma função **par**.`,
    },
    {
      tipo: 'texto',
      md: String.raw`**Experimente:** no widget abaixo, compare lado a lado $f(x)$, $|f(x)|$ e $f(|x|)$ para várias funções. Repare que $|f(x)|$ nunca fica abaixo do eixo $x$, enquanto $f(|x|)$ pode ficar — mas é sempre simétrica em relação ao eixo $y$. Use também o modo de equação $|f(x)| = k$ para contar soluções.`,
    },
    { tipo: 'widget', widget: 'ModularPartes' },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 2 — Equações e inequações modulares',
      md: String.raw`Resolva: (a) $|2x - 3| = 5$; (b) $|2x - 1| \le 5$; (c) $|x - 1| + |x - 3| = 4$; (d) $|x - 2| < 2x + 1$.`,
      solucao: String.raw`**(a)** $|u| = 5 \iff u = 5$ ou $u = -5$. Então $2x - 3 = 5 \Rightarrow x = 4$, ou $2x - 3 = -5 \Rightarrow x = -1$. $S = \{-1, 4\}$.

**(b)** $|u| \le 5 \iff -5 \le u \le 5$: $-5 \le 2x - 1 \le 5 \iff -4 \le 2x \le 6 \iff -2 \le x \le 3$. $S = [-2, 3]$.

**(c)** Os "pontos críticos" são $1$ e $3$ (onde cada módulo muda de regra). Divida a reta:
- $x \le 1$: $(1 - x) + (3 - x) = 4 - 2x = 4 \Rightarrow x = 0$ ✓ (está na faixa).
- $1 < x < 3$: $(x - 1) + (3 - x) = 2 \neq 4$: nenhuma solução.
- $x \ge 3$: $(x - 1) + (x - 3) = 2x - 4 = 4 \Rightarrow x = 4$ ✓.

$S = \{0, 4\}$. **Interpretação:** procuramos pontos cuja soma das distâncias a $1$ e a $3$ é $4$. Entre $1$ e $3$ essa soma vale sempre $2$; fora, cresce.

**(d)** Por casos:
- $x \ge 2$: $x - 2 < 2x + 1 \iff x > -3$: vale para todo $x \ge 2$.
- $x < 2$: $2 - x < 2x + 1 \iff x > \frac13$: dá $\frac13 < x < 2$.

União: $S = \left(\frac13, +\infty\right)$.`,
    },
    {
      tipo: 'atencao',
      md: String.raw`**Pegadinhas com módulo:**
- $\sqrt{x^2} = |x|$, e **não** $x$. Por exemplo, $\sqrt{(-3)^2} = 3$.
- $|a + b| \le |a| + |b|$ (desigualdade triangular), mas em geral $|a + b| \ne |a| + |b|$.
- Em $|f(x)| = g(x)$, é obrigatório $g(x) \ge 0$: depois de resolver $f(x) = \pm g(x)$, **descarte** as soluções com $g(x) < 0$.
- Ao resolver por casos, só aceite a solução se ela estiver **dentro da faixa** do caso.`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Quantas soluções reais tem a equação $|x^2 - 4| = 3$?`,
      opcoes: ['1', '2', '3', '4'],
      correta: 3,
      explicacao: String.raw`$x^2 - 4 = 3 \Rightarrow x = \pm\sqrt7$; $x^2 - 4 = -3 \Rightarrow x = \pm 1$. São $4$ soluções. Graficamente: a reta $y = 3$ corta o "W" de $|x^2 - 4|$ em quatro pontos.`,
    },
    {
      tipo: 'definicao',
      titulo: 'Funções periódicas',
      md: String.raw`Uma função $f: \mathbb{R} \to \mathbb{R}$ é **periódica** se existe $T > 0$ tal que $f(x + T) = f(x)$ para todo $x$. Tal $T$ é **um período**. Se existe um menor período positivo, ele se chama **período fundamental**.

Observações:
- Se $T$ é período, então $2T, 3T, \ldots$ também são (aplique a definição repetidas vezes). Por isso falamos em "o" período querendo dizer o **fundamental**.
- Funções constantes são periódicas, mas **não têm** período fundamental (todo $T > 0$ serve).
- Exemplos: $\mathrm{sen}$ e $\cos$ (período $2\pi$), $\mathrm{tg}$ (período $\pi$), a parte fracionária $\{x\} = x - \lfloor x \rfloor$ (período $1$).`,
    },
    {
      tipo: 'teorema',
      titulo: 'Período de f(bx + c)',
      md: String.raw`Se $f$ tem período fundamental $T$ e $b \ne 0$, então $g(x) = a\,f(bx + c) + d$ (com $a \ne 0$) tem período fundamental $\dfrac{T}{|b|}$. Em particular, $a\,\mathrm{sen}(bx + c) + d$ e $a\cos(bx + c) + d$ têm período $\dfrac{2\pi}{|b|}$.`,
      prova: String.raw`**É período.** $g\left(x + \frac{T}{|b|}\right) = a\,f\left(bx + c \pm T\right) + d = a\,f(bx + c) + d = g(x)$ (usamos que $-T$ também é período de $f$, caso $b < 0$).

**É o menor.** Suponha que $0 < S < \frac{T}{|b|}$ fosse período de $g$. Dado qualquer $u \in \mathbb{R}$, tome $x = \frac{u - c}{b}$, de modo que $bx + c = u$. Então
$$a f(u + bS) + d = g(x + S) = g(x) = a f(u) + d \;\Rightarrow\; f(u + bS) = f(u).$$
Assim $|b|S$ seria um período de $f$ (positivo, e $f(u - |b| S) = f(u)$ também) menor que $T$, contradição.

Note que $a$, $c$ e $d$ **não mudam o período** — só $b$ muda.`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 3 — Períodos e não periodicidade',
      md: String.raw`(a) Qual o período de $f(x) = \mathrm{sen}\,3x + \cos 2x$? (b) Mostre que $\{x\} = x - \lfloor x \rfloor$ tem período fundamental $1$. (c) A função $x \mapsto x^2$ é periódica?`,
      solucao: String.raw`**(a)** $\mathrm{sen}\,3x$ tem período $\frac{2\pi}{3}$ e $\cos 2x$ tem período $\pi$. Um período comum deve ser múltiplo de ambos: $\frac{2\pi}{3}k = \pi m \iff 2k = 3m$; o menor caso é $k = 3$, $m = 2$, dando $2\pi$. Logo $2\pi$ é período de $f$. E é o menor: um período de uma soma de senoides de frequências diferentes precisa ser período de cada parcela, e o menor múltiplo comum é $2\pi$ (por exemplo, $\pi$ falha: $f(x+\pi) = -\mathrm{sen}\,3x + \cos 2x \ne f(x)$).

**(b)** Como $\lfloor x + 1 \rfloor = \lfloor x \rfloor + 1$ (somar $1$ empurra o maior inteiro $\le x$ uma unidade), temos $\{x + 1\} = x + 1 - \lfloor x \rfloor - 1 = \{x\}$. Se $0 < T < 1$ fosse período, teríamos $\{T\} = \{0\} = 0$; mas $\{T\} = T \ne 0$. Logo o período fundamental é $1$.

**(c)** Não. Se $(x + T)^2 = x^2$ para todo $x$, então $2xT + T^2 = 0$ para todo $x$; com $x = 0$ sai $T = 0$. Outra forma: uma função periódica que não é constante não pode ser ilimitada **e** monótona em $[0, \infty)$ — ela "volta" aos mesmos valores.`,
    },
    {
      tipo: 'atencao',
      md: String.raw`**Soma de periódicas nem sempre é periódica!** $\mathrm{sen}\,x$ (período $2\pi$) e $\mathrm{sen}(\sqrt2\,x)$ (período $\sqrt2\,\pi$) são periódicas, mas $\mathrm{sen}\,x + \mathrm{sen}(\sqrt2\,x)$ **não é**: os períodos têm razão $\sqrt2$, irracional, e não há múltiplo comum. Para somas de senos e cossenos, a soma é periódica exatamente quando a razão entre os períodos é **racional**; nesse caso o período é o "mmc" deles.`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Uma função $f(x) = a\,\mathrm{sen}(bx) + d$, com $a > 0$ e $b > 0$, tem valor máximo $5$, mínimo $-1$ e período $\pi$. Então $a + b + d$ vale`,
      opcoes: ['6', '7', '8', '9'],
      correta: 1,
      explicacao: String.raw`$d$ é o ponto médio: $\frac{5 + (-1)}{2} = 2$; $a$ é a amplitude: $\frac{5 - (-1)}{2} = 3$; período $\frac{2\pi}{b} = \pi \Rightarrow b = 2$. Soma: $3 + 2 + 2 = 7$.`,
    },
  ],
  pontosChave: [
    { ideia: 'f(x) + d desloca verticalmente; f(x − c) desloca c para a direita (sinal "ao contrário" dentro da função)', termos: ['translacao', 'deslocamento', 'f(x-c)', 'direita', 'vertical'] },
    { ideia: 'a·f(x) dilata verticalmente; f(bx) comprime horizontalmente por 1/b; sinais negativos refletem nos eixos', termos: ['dilatacao', 'reflexao', 'f(bx)', 'comprime', 'estica'] },
    { ideia: 'Em a·f(bx + c) + d, fatorar: a·f(b(x + c/b)) + d; translação horizontal é −c/b', termos: ['fatorar', 'c/b', 'ordem', 'a f(bx+c)+d'] },
    { ideia: 'Par: f(−x) = f(x), simetria no eixo y; ímpar: f(−x) = −f(x), simetria na origem; toda função = par + ímpar', termos: ['par', 'impar', 'simetria', 'f(-x)', 'decomposicao'] },
    { ideia: '|f(x)| reflete para cima a parte negativa; f(|x|) copia a parte x ≥ 0 para a esquerda', termos: ['modulo', '|f(x)|', 'f(|x|)', 'reflete'] },
    { ideia: '|x − a| é distância; |x − a| < r equivale a a − r < x < a + r; resolver por casos nos pontos críticos', termos: ['distancia', 'casos', 'pontos criticos', '|x-a|<r'] },
    { ideia: 'Periódica: f(x + T) = f(x); período de a·f(bx + c) + d é T/|b|; soma de periódicas pode não ser periódica', termos: ['periodica', 'periodo', 't/|b|', 'periodo fundamental', '2pi/b'] },
    { ideia: 'Máximo inteiro ⌊x⌋ e parte fracionária {x} = x − ⌊x⌋, de período 1', termos: ['maximo inteiro', 'piso', 'parte fracionaria', 'floor'] },
  ],
  questoes: [
    {
      id: 'fn-gt-q01', tipo: 'mc', categoria: 'conceito', dificuldade: 1,
      enunciado: String.raw`O gráfico de $g(x) = f(x - 2) + 3$ é obtido a partir do gráfico de $f$ por uma translação de`,
      opcoes: ['2 unidades para a direita e 3 para cima', '2 unidades para a esquerda e 3 para cima', '2 unidades para a direita e 3 para baixo', '3 unidades para a direita e 2 para cima', '2 unidades para a esquerda e 3 para baixo'],
      correta: 0,
      solucao: String.raw`$f(x - 2)$ atrasa a função em $2$ (desloca para a direita) e $+3$ sobe o gráfico $3$ unidades.`,
    },
    {
      id: 'fn-gt-q02', tipo: 'mc', categoria: 'conceito', dificuldade: 1,
      enunciado: String.raw`Em relação ao gráfico de $y = f(x)$, o gráfico de $y = f(3x)$ sofre uma`,
      opcoes: ['dilatação horizontal de fator 3', 'compressão horizontal de fator 3 (abscissas divididas por 3)', 'dilatação vertical de fator 3', 'compressão vertical de fator 3', 'translação horizontal de 3 unidades'],
      correta: 1,
      solucao: String.raw`Se $(x_0, y_0) \in G(f)$, então $g(x_0/3) = f(x_0) = y_0$, logo $(x_0/3, y_0) \in G(g)$: as abscissas são divididas por $3$.`,
    },
    {
      id: 'fn-gt-q03', tipo: 'mc', categoria: 'conceito', dificuldade: 1,
      enunciado: String.raw`Qual das funções a seguir é par?`,
      opcoes: [String.raw`$f(x) = \cos x + x^2$`, String.raw`$f(x) = \mathrm{sen}\,x + x^2$`, String.raw`$f(x) = x^3 - x$`, String.raw`$f(x) = (x + 1)^2$`, String.raw`$f(x) = 2^x$`],
      correta: 0,
      solucao: String.raw`$\cos(-x) + (-x)^2 = \cos x + x^2$. As demais: $\mathrm{sen}\,x + x^2$ não é par nem ímpar; $x^3 - x$ é ímpar; $(x + 1)^2$ e $2^x$ não são pares (teste $x = 1$ e $x = -1$).`,
    },
    {
      id: 'fn-gt-q04', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Calcule a soma das soluções reais da equação $|2x - 3| = 5$.`,
      resposta: 3,
      solucao: String.raw`$2x - 3 = 5 \Rightarrow x = 4$; $2x - 3 = -5 \Rightarrow x = -1$. Soma: $4 + (-1) = 3$.`,
    },
    {
      id: 'fn-gt-q05', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`O conjunto solução de $|x - 1| < 3$ é`,
      opcoes: [String.raw`$(-2, 4)$`, String.raw`$(-4, 2)$`, String.raw`$(-\infty, -2) \cup (4, +\infty)$`, String.raw`$(-2, 3)$`, String.raw`$[-2, 4]$`],
      correta: 0,
      solucao: String.raw`$|x - 1| < 3 \iff -3 < x - 1 < 3 \iff -2 < x < 4$: pontos a distância menor que $3$ de $1$.`,
    },
    {
      id: 'fn-gt-q06', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Calcule $\lfloor -2{,}5 \rfloor + \lfloor 3{,}9 \rfloor$, onde $\lfloor x \rfloor$ é o maior inteiro menor ou igual a $x$.`,
      resposta: 0,
      solucao: String.raw`$\lfloor -2{,}5 \rfloor = -3$ (o maior inteiro $\le -2{,}5$ é $-3$, não $-2$) e $\lfloor 3{,}9 \rfloor = 3$. Soma: $0$.`,
    },
    {
      id: 'fn-gt-q07', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`O período fundamental de $f(x) = \mathrm{sen}(3x) + \cos(2x)$ é`,
      opcoes: [String.raw`$2\pi$`, String.raw`$\pi$`, String.raw`$\frac{2\pi}{3}$`, String.raw`$6\pi$`, String.raw`$\frac{\pi}{6}$`],
      correta: 0,
      solucao: String.raw`Períodos das parcelas: $\frac{2\pi}{3}$ e $\pi$. O menor múltiplo comum: $\frac{2\pi}{3}\cdot 3 = \pi \cdot 2 = 2\pi$. E $\pi$ não serve: $f(x + \pi) = -\mathrm{sen}\,3x + \cos 2x$.`,
    },
    {
      id: 'fn-gt-q08', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Quantas soluções reais possui a equação $|x^2 - 4| = 3$?`,
      resposta: 4,
      solucao: String.raw`$x^2 - 4 = 3 \Rightarrow x = \pm\sqrt7$; $x^2 - 4 = -3 \Rightarrow x = \pm1$. Total: $4$.`,
    },
    {
      id: 'fn-gt-q09', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`O valor mínimo de $f(x) = |x - 1| + |x + 2|$, para $x \in \mathbb{R}$, é`,
      opcoes: ['0', '1', '2', '3', '4'],
      correta: 3,
      solucao: String.raw`$f(x)$ é a soma das distâncias de $x$ a $1$ e a $-2$. Para $-2 \le x \le 1$ essa soma vale exatamente a distância entre $-2$ e $1$, que é $3$; fora desse intervalo é maior. Mínimo: $3$.`,
    },
    {
      id: 'fn-gt-q10', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Seja $f(x) = \begin{cases} 2x + 1, & x < 1 \\ x^2 - 3, & x \ge 1 \end{cases}$. O valor de $f(f(0))$ é`,
      opcoes: [String.raw`$-2$`, String.raw`$3$`, String.raw`$1$`, String.raw`$-1$`, String.raw`$0$`],
      correta: 0,
      solucao: String.raw`$f(0) = 2\cdot 0 + 1 = 1$ (pois $0 < 1$). Como $1 \ge 1$, $f(1) = 1^2 - 3 = -2$.`,
    },
    {
      id: 'fn-gt-q11', tipo: 'mc', categoria: 'conceito', dificuldade: 2,
      enunciado: String.raw`Seja $f(x) = x^2 - 2x - 3$. Sobre os gráficos de $g(x) = |f(x)|$ e $h(x) = f(|x|)$, é correto afirmar que`,
      opcoes: [
        String.raw`$g$ e $h$ têm o mesmo gráfico`,
        String.raw`$g(x) \ge 0$ para todo $x$, e $h$ é par com valor mínimo $-4$`,
        String.raw`$h(x) \ge 0$ para todo $x$, e $g$ é par`,
        String.raw`ambas são pares`,
        String.raw`$h$ tem exatamente quatro raízes`,
      ],
      correta: 1,
      solucao: String.raw`$g = |f| \ge 0$ sempre. $h(x) = f(|x|)$ é par; para $x \ge 0$, $h(x) = x^2 - 2x - 3 = (x - 1)^2 - 4$, com mínimo $-4$ em $x = 1$ (e em $x = -1$ por simetria). As raízes de $h$ são $\pm 3$ (a raiz $-1$ de $f$ é descartada), só duas. $g$ não é par: $g(3) = 0 \ne g(-3) = 12$.`,
    },
    {
      id: 'fn-gt-q12', tipo: 'num', categoria: 'calculo', dificuldade: 3,
      enunciado: String.raw`Uma função $f: \mathbb{R} \to \mathbb{R}$ tem valor máximo $5$, atingido somente em $x = 1$. Seja $g(x) = -2\,f(3x - 6) + 1$. Qual é o valor mínimo de $g$?`,
      resposta: -9,
      solucao: String.raw`Como $-2 < 0$, o máximo de $f$ vira mínimo de $g$: $g_{\min} = -2\cdot 5 + 1 = -9$, atingido quando $3x - 6 = 1$, isto é, $x = \frac{7}{3}$. (A composição com $3x - 6$, que é bijetora, não altera o conjunto de valores.)`,
    },
    {
      id: 'fn-gt-q13', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`O conjunto solução da inequação $|x - 2| < 2x + 1$ é`,
      opcoes: [String.raw`$\left(\frac13, +\infty\right)$`, String.raw`$(-3, +\infty)$`, String.raw`$\left(\frac13, 2\right)$`, String.raw`$[2, +\infty)$`, String.raw`$\left(-3, \frac13\right)$`],
      correta: 0,
      solucao: String.raw`Se $x \ge 2$: $x - 2 < 2x + 1 \iff x > -3$, verdadeiro para todo $x \ge 2$. Se $x < 2$: $2 - x < 2x + 1 \iff x > \frac13$. União: $\left(\frac13, 2\right) \cup [2, \infty) = \left(\frac13, \infty\right)$.`,
    },
    {
      id: 'fn-gt-q14', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`A função $f(x) = a\,\mathrm{sen}(bx) + d$, com $a > 0$ e $b > 0$, tem máximo $5$, mínimo $-1$ e período $\pi$. Calcule $a + b + d$.`,
      resposta: 7,
      solucao: String.raw`$d = \frac{5 + (-1)}{2} = 2$, $a = \frac{5 - (-1)}{2} = 3$, $\frac{2\pi}{b} = \pi \Rightarrow b = 2$. Soma: $7$.`,
    },
    {
      id: 'fn-gt-q15', tipo: 'mc', categoria: 'conceito', dificuldade: 3,
      enunciado: String.raw`Considere as afirmações: (I) a soma de duas funções periódicas é sempre periódica; (II) se $f$ é ímpar e definida em $0$, então $f(0) = 0$; (III) a composta $f \circ g$ de uma função qualquer $f$ com uma função par $g$ é par. Está correto apenas o que se afirma em`,
      opcoes: ['I', 'II', 'III', 'I e II', 'II e III'],
      correta: 4,
      solucao: String.raw`(I) falsa: $\mathrm{sen}\,x + \mathrm{sen}(\sqrt2 x)$ não é periódica. (II) verdadeira: $f(0) = f(-0) = -f(0) \Rightarrow f(0) = 0$. (III) verdadeira: $(f \circ g)(-x) = f(g(-x)) = f(g(x))$.`,
    },
    {
      id: 'fn-gt-q16', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2,
      enunciado: String.raw`Seja $f: \mathbb{R} \to \mathbb{R}$ uma função qualquer.`,
      itens: [
        { enunciado: String.raw`(a) Prove que existem funções $p$ par e $i$ ímpar tais que $f = p + i$.`, valor: 0.5, solucao: String.raw`Defina $p(x) = \frac{f(x) + f(-x)}{2}$ e $i(x) = \frac{f(x) - f(-x)}{2}$. Então $p(-x) = p(x)$, $i(-x) = -i(x)$ e $p + i = f$.` },
        { enunciado: String.raw`(b) Prove que essa decomposição é única.`, valor: 0.5, solucao: String.raw`Se $p + i = p' + i'$, então $h = p - p' = i' - i$ é par e ímpar ao mesmo tempo: $h(x) = h(-x) = -h(x)$, logo $h \equiv 0$, isto é, $p = p'$ e $i = i'$.` },
        { enunciado: String.raw`(c) Determine $p$ e $i$ para $f(x) = x^3 + 2x^2 - x + 5$.`, valor: 0.25, solucao: String.raw`$p(x) = 2x^2 + 5$ (termos de grau par) e $i(x) = x^3 - x$ (termos de grau ímpar).` },
      ],
      valor: 1.25,
      solucao: String.raw`Ver itens. A ideia da existência vem de resolver o sistema $f(x) = p + i$, $f(-x) = p - i$.`,
      rubrica: ['0,25: apresenta as fórmulas de p e i.', '0,25: verifica paridade de p, imparidade de i e que p + i = f.', '0,25: (b) considera h = p − p\' = i\' − i.', '0,25: (b) conclui h ≡ 0.', '0,25: (c) obtém p e i corretamente.'],
    },
    {
      id: 'fn-gt-q17', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2,
      enunciado: String.raw`Sejam $f, g: \mathbb{R} \to \mathbb{R}$. Prove que: (a) se $f$ e $g$ são ímpares, então $f\cdot g$ é par e $f + g$ é ímpar; (b) se $f$ é ímpar e $g$ é ímpar, então $f \circ g$ é ímpar; (c) se $f$ é par e $g$ é ímpar, então $f \circ g$ é par.`,
      valor: 1.25,
      solucao: String.raw`(a) $(fg)(-x) = f(-x)g(-x) = (-f(x))(-g(x)) = f(x)g(x)$: par. $(f + g)(-x) = -f(x) - g(x) = -(f + g)(x)$: ímpar.

(b) $(f \circ g)(-x) = f(g(-x)) = f(-g(x)) = -f(g(x))$: ímpar.

(c) $(f \circ g)(-x) = f(g(-x)) = f(-g(x)) = f(g(x))$: par (usamos que $f$ é par).`,
      rubrica: ['0,25: produto de ímpares é par.', '0,25: soma de ímpares é ímpar.', '0,25: (b) usa g ímpar e depois f ímpar, na ordem correta.', '0,25: (c) usa g ímpar e f par.', '0,25: escrita clara, partindo de (−x) e usando a definição em cada passo.'],
    },
    {
      id: 'fn-gt-q18', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2,
      enunciado: String.raw`Considere a equação $|x - 1| + |x - 3| = 4$ e a inequação $|x - 1| + |x - 3| < 4$.`,
      itens: [
        { enunciado: String.raw`(a) Resolva a equação, analisando casos.`, valor: 0.5, solucao: String.raw`$x \le 1$: $4 - 2x = 4 \Rightarrow x = 0$ ✓. $1 < x < 3$: soma $= 2 \ne 4$. $x \ge 3$: $2x - 4 = 4 \Rightarrow x = 4$ ✓. $S = \{0, 4\}$.` },
        { enunciado: String.raw`(b) Resolva a inequação.`, valor: 0.5, solucao: String.raw`$x \le 1$: $4 - 2x < 4 \iff x > 0$, dá $(0, 1]$. $1 < x < 3$: $2 < 4$ sempre, dá $(1, 3)$. $x \ge 3$: $2x - 4 < 4 \iff x < 4$, dá $[3, 4)$. União: $(0, 4)$.` },
        { enunciado: String.raw`(c) Interprete geometricamente os resultados na reta real.`, valor: 0.25, solucao: String.raw`$|x - 1| + |x - 3|$ é a soma das distâncias de $x$ aos pontos $1$ e $3$. Entre eles a soma vale $2$ (a distância entre $1$ e $3$); fora, aumenta $2$ para cada unidade de afastamento. A soma é $4$ nos pontos a distância $1$ do segmento $[1,3]$, isto é, $0$ e $4$, e é menor que $4$ entre eles.` },
      ],
      valor: 1.25,
      solucao: String.raw`Ver itens.`,
      rubrica: ['0,25: identifica os pontos críticos 1 e 3 e separa os casos.', '0,25: (a) resolve cada caso verificando a faixa.', '0,25: (b) resolve cada caso.', '0,25: (b) une corretamente: (0, 4).', '0,25: (c) interpretação por distâncias.'],
    },
    {
      id: 'fn-gt-q19', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3,
      enunciado: String.raw`Seja $\{x\} = x - \lfloor x \rfloor$ a parte fracionária de $x$.`,
      itens: [
        { enunciado: String.raw`(a) Prove que $\lfloor x + n \rfloor = \lfloor x \rfloor + n$ para todo real $x$ e todo inteiro $n$.`, valor: 0.5, solucao: String.raw`Seja $m = \lfloor x \rfloor$, isto é, $m \in \mathbb{Z}$ e $m \le x < m + 1$. Somando $n$: $m + n \le x + n < m + n + 1$, com $m + n$ inteiro. Pela definição, $\lfloor x + n \rfloor = m + n$.` },
        { enunciado: String.raw`(b) Prove que $x \mapsto \{x\}$ é periódica de período fundamental $1$.`, valor: 0.75, solucao: String.raw`Por (a) com $n = 1$: $\{x + 1\} = x + 1 - \lfloor x \rfloor - 1 = \{x\}$, logo $1$ é período. Se $0 < T < 1$ fosse período, então $\{T\} = \{0 + T\} = \{0\} = 0$; mas $\lfloor T \rfloor = 0$, logo $\{T\} = T \ne 0$. Contradição. Portanto o período fundamental é $1$.` },
      ],
      valor: 1.25,
      solucao: String.raw`Ver itens.`,
      rubrica: ['0,25: (a) escreve a caracterização m ≤ x < m + 1.', '0,25: (a) conclui somando n.', '0,25: (b) verifica que 1 é período.', '0,25: (b) supõe 0 < T < 1 período e avalia em x = 0.', '0,25: (b) obtém a contradição {T} = T ≠ 0.'],
    },
    {
      id: 'fn-gt-q20', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3,
      enunciado: String.raw`Prove que a função $f(x) = \mathrm{sen}(x^2)$ **não** é periódica. (Sugestão: estude os zeros de $f$ e a distância entre zeros consecutivos.)`,
      valor: 1.25,
      solucao: String.raw`Os zeros de $f$ são os $x$ com $x^2 = k\pi$, $k \in \mathbb{Z}_{\ge 0}$, isto é, $x = \pm\sqrt{k\pi}$. Em particular, $0$ e $\sqrt{\pi}$ são zeros e **não há zero** em $(0, \sqrt\pi)$.

Suponha, por absurdo, que $T > 0$ seja um período. Então o conjunto $Z$ dos zeros satisfaz $z \in Z \iff z + T \in Z$, e por indução $z \in Z \iff z + nT \in Z$ para todo $n \in \mathbb{N}$. Logo, para todo $n$, o intervalo $(nT, nT + \sqrt\pi)$ **não contém zeros** de $f$ (se contivesse um zero $w$, então $w - nT \in (0, \sqrt\pi)$ seria zero).

Por outro lado, a distância entre zeros positivos consecutivos é
$$\sqrt{(k + 1)\pi} - \sqrt{k\pi} = \frac{\pi}{\sqrt{(k + 1)\pi} + \sqrt{k\pi}} \xrightarrow{k \to \infty} 0.$$
Escolha $k_0$ com essa distância menor que $\sqrt\pi$ para todo $k \ge k_0$. Para $n$ grande, $nT > \sqrt{k_0\pi}$; então o intervalo $(nT, nT + \sqrt\pi)$, de comprimento $\sqrt\pi$, está à direita de $\sqrt{k_0\pi}$ e contém necessariamente um zero de $f$ (os zeros ali estão espaçados de menos de $\sqrt\pi$). Contradição. Logo $f$ não é periódica.`,
      rubrica: ['0,25: determina os zeros x = ±√(kπ).', '0,25: observa que (0, √π) não contém zeros.', '0,25: usa a periodicidade para concluir que (nT, nT + √π) não contém zeros.', '0,25: mostra que a distância entre zeros consecutivos tende a 0.', '0,25: obtém a contradição e conclui.'],
    },
  ],
  ficha: {
    definicoes: [
      { nome: 'Gráfico', md: String.raw`$G(f) = \{(x, f(x)) : x \in D\}$.` },
      { nome: 'Função par / ímpar', md: String.raw`Par: $f(-x) = f(x)$ (simetria no eixo $y$). Ímpar: $f(-x) = -f(x)$ (simetria na origem). Domínio simétrico.` },
      { nome: 'Módulo', md: String.raw`$|x| = x$ se $x \ge 0$, $|x| = -x$ se $x < 0$; $|x - a|$ = distância de $x$ a $a$.` },
      { nome: 'Máximo inteiro e parte fracionária', md: String.raw`$\lfloor x \rfloor$ = maior inteiro $\le x$; $\{x\} = x - \lfloor x \rfloor \in [0, 1)$.` },
      { nome: 'Função periódica', md: String.raw`Existe $T > 0$ com $f(x + T) = f(x)$ para todo $x$; o menor tal $T$ (se existir) é o período fundamental.` },
      { nome: 'Função definida por partes', md: String.raw`Regras diferentes em intervalos disjuntos do domínio; para avaliar, identifique a faixa primeiro.` },
    ],
    resultados: [
      { tipo: 'Propriedade', nome: 'Translações', md: String.raw`$f(x) + d$: sobe $d$. $f(x - c)$: anda $c$ para a direita ($c > 0$); $f(x + c)$: para a esquerda.` },
      { tipo: 'Propriedade', nome: 'Reflexões', md: String.raw`$-f(x)$: reflexão no eixo $x$. $f(-x)$: reflexão no eixo $y$.` },
      { tipo: 'Propriedade', nome: 'Dilatações', md: String.raw`$a f(x)$: ordenadas $\times a$. $f(bx)$: abscissas $\div b$ ($a, b > 0$).` },
      { tipo: 'Fórmula', nome: 'Forma geral', md: String.raw`$a f(bx + c) + d = a f\!\left(b\left(x + \frac{c}{b}\right)\right) + d$: dilata $x$ por $\frac1{|b|}$, translada $-\frac{c}{b}$, dilata $y$ por $|a|$, translada $d$.` },
      { tipo: 'Teorema', nome: 'Decomposição par + ímpar', md: String.raw`$f(x) = \underbrace{\tfrac{f(x) + f(-x)}{2}}_{\text{par}} + \underbrace{\tfrac{f(x) - f(-x)}{2}}_{\text{ímpar}}$, de modo único.` },
      { tipo: 'Propriedade', nome: 'Álgebra da paridade', md: String.raw`par·par = par, ímpar·ímpar = par, par·ímpar = ímpar; $f \circ g$ é par sempre que $g$ é par; ímpar∘ímpar = ímpar; par∘ímpar = par.` },
      { tipo: 'Propriedade', nome: 'Inequações modulares', md: String.raw`$|u| < r \iff -r < u < r$; $|u| > r \iff u < -r$ ou $u > r$ ($r > 0$); $|u| = |v| \iff u = \pm v$.` },
      { tipo: 'Propriedade', nome: 'Gráficos com módulo', md: String.raw`$|f(x)|$: reflete para cima a parte negativa. $f(|x|)$: mantém $x \ge 0$ e espelha no eixo $y$ (resultado par).` },
      { tipo: 'Teorema', nome: 'Período de f(bx+c)', md: String.raw`Se $f$ tem período fundamental $T$, então $a f(bx + c) + d$ tem período fundamental $\frac{T}{|b|}$.` },
      { tipo: 'Propriedade', nome: 'Máximo inteiro', md: String.raw`$\lfloor x + n \rfloor = \lfloor x \rfloor + n$ ($n \in \mathbb{Z}$); $\lfloor x \rfloor \le x < \lfloor x \rfloor + 1$; $\{x\}$ tem período $1$.` },
      { tipo: 'Propriedade', nome: 'Soma de periódicas', md: String.raw`Somas de senos/cossenos de períodos $T_1, T_2$ são periódicas se e só se $T_1/T_2 \in \mathbb{Q}$; o período é o "mmc".` },
    ],
    dicas: [
      String.raw`Sempre fatore o coeficiente de $x$ antes de ler a translação horizontal: $f(2x - 6) = f(2(x - 3))$.`,
      String.raw`Em $a\,\mathrm{sen}(bx) + d$: $d$ = média entre máximo e mínimo, $|a|$ = metade da diferença, $|b| = 2\pi/\text{período}$.`,
      String.raw`Equações com vários módulos: marque os pontos críticos, resolva em cada faixa e confira se a solução pertence à faixa.`,
      String.raw`Soma de módulos $|x - p| + |x - q|$ = soma de distâncias; mínimo $|p - q|$, atingido em todo o segmento entre $p$ e $q$.`,
      String.raw`Para provar que algo NÃO é periódico, procure uma característica (zero, máximo, crescimento) que se repetiria a cada período e mostre que não se repete.`,
    ],
    erros: [
      String.raw`Ler $f(x - 2)$ como "deslocar para a esquerda" — é para a direita.`,
      String.raw`Em $\mathrm{sen}(2x - \frac{\pi}{2})$, achar que o deslocamento é $\frac{\pi}{2}$; é $\frac{\pi}{4}$.`,
      String.raw`Confundir $|f(x)|$ com $f(|x|)$.`,
      String.raw`$\lfloor -2{,}5 \rfloor = -3$, não $-2$; e $\sqrt{x^2} = |x|$, não $x$.`,
      String.raw`Achar que a soma de periódicas é sempre periódica.`,
    ],
  },
};
