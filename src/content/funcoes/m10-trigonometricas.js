// Módulo 10 — Funções trigonométricas
export default {
  id: 'trigonometricas',
  titulo: 'Funções trigonométricas',
  nivel: 4,
  duracao: 60,
  resumo: 'Do radiano ao círculo trigonométrico: seno, cosseno e tangente como funções reais, identidades, periodicidade, gráficos, equações e inequações.',
  objetivos: [
    'Medir ângulos em radianos e converter de/para graus com segurança.',
    'Entender a função de Euler $E:\\mathbb{R}\\to C$ e definir seno e cosseno de qualquer número real.',
    'Usar valores notáveis, simetrias e redução ao 1º quadrante.',
    'Demonstrar a relação fundamental e as fórmulas de adição de arcos e arco duplo.',
    'Reconhecer período, imagem e gráfico de $a\\,\\mathrm{sen}(bx+c)+d$.',
    'Resolver equações e inequações trigonométricas sem perder soluções.',
  ],
  secoes: [
    {
      tipo: 'texto',
      titulo: 'Por que mais uma unidade de ângulo?',
      md: String.raw`Na escola aprendemos ângulos em **graus**: a volta inteira tem $360°$. Esse número é herança dos babilônios — é prático (tem muitos divisores), mas é **arbitrário**.

Quando queremos tratar seno e cosseno como **funções de uma variável real** (para desenhar gráficos, somar, compor, modelar fenômenos periódicos), precisamos de uma medida que seja um **número puro**, sem "unidade inventada". Essa medida é o **radiano**.

A ideia é simples: num círculo de raio $r$, um ângulo central "abre" um arco de comprimento $\ell$. Se dobrarmos o raio, o arco dobra junto. Então a razão $\ell / r$ **não depende do tamanho do círculo** — só do ângulo. Essa razão é a medida do ângulo em radianos.`,
    },
    {
      tipo: 'definicao',
      titulo: 'Radiano',
      md: String.raw`Um ângulo central mede $\theta$ **radianos** quando
$$\theta = \frac{\ell}{r},$$
em que $\ell$ é o comprimento do arco que ele determina num círculo de raio $r$.

Como a circunferência inteira mede $2\pi r$, a volta completa tem $\frac{2\pi r}{r} = 2\pi$ radianos. Daí a regra de conversão:
$$360° = 2\pi \text{ rad} \quad\Longleftrightarrow\quad 180° = \pi \text{ rad}.$$
Em particular, $1 \text{ rad} = \frac{180°}{\pi} \approx 57{,}3°$.`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 1 — Conversões',
      md: String.raw`Converta: (a) $135°$ para radianos; (b) $\frac{7\pi}{6}$ rad para graus; (c) um arco de $12$ cm num círculo de raio $4$ cm.`,
      solucao: String.raw`Use a "regra de três" $180° \leftrightarrow \pi$.

**(a)** $135° = 135 \cdot \frac{\pi}{180} = \frac{135}{180}\pi = \frac{3\pi}{4}$ rad.

**(b)** $\frac{7\pi}{6} \cdot \frac{180°}{\pi} = \frac{7 \cdot 180°}{6} = 7 \cdot 30° = 210°$.

**(c)** Pela definição, $\theta = \frac{\ell}{r} = \frac{12}{4} = 3$ rad (pouco menos de $172°$).`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Quanto mede, em radianos, o ângulo de $240°$?`,
      opcoes: [String.raw`$\frac{2\pi}{3}$`, String.raw`$\frac{4\pi}{3}$`, String.raw`$\frac{5\pi}{3}$`, String.raw`$\frac{3\pi}{2}$`],
      correta: 1,
      explicacao: String.raw`$240 \cdot \frac{\pi}{180} = \frac{240}{180}\pi = \frac{4}{3}\pi$.`,
    },
    {
      tipo: 'definicao',
      titulo: 'Círculo trigonométrico e função de Euler',
      md: String.raw`O **círculo trigonométrico** $C$ é a circunferência de centro na origem e raio $1$: $C = \{(x,y) : x^2 + y^2 = 1\}$.

A **função de Euler** $E : \mathbb{R} \to C$ "enrola" a reta real sobre $C$: partindo do ponto $A = (1,0)$, para $t > 0$ percorremos sobre $C$ um arco de comprimento $t$ no sentido **anti-horário**; para $t < 0$, um arco de comprimento $|t|$ no sentido **horário**. O ponto de chegada é $E(t)$.

Por definição, as coordenadas de $E(t)$ são o **cosseno** e o **seno** de $t$:
$$E(t) = (\cos t,\ \mathrm{sen}\, t).$$
E, quando $\cos t \neq 0$, a **tangente** é $\mathrm{tg}\, t = \dfrac{\mathrm{sen}\, t}{\cos t}$.

Repare: agora $t$ é **qualquer número real** — negativo, maior que $2\pi$, irracional... Seno e cosseno deixaram de ser "razões no triângulo retângulo" (que só fazem sentido para ângulos agudos) e viraram **funções** $\mathbb{R} \to \mathbb{R}$.`,
    },
    {
      tipo: 'figura',
      svg: `<svg viewBox="0 0 320 300" xmlns="http://www.w3.org/2000/svg">
  <line x1="20" y1="150" x2="300" y2="150" stroke="currentColor" stroke-width="1.2" opacity="0.6"/>
  <line x1="150" y1="20" x2="150" y2="285" stroke="currentColor" stroke-width="1.2" opacity="0.6"/>
  <circle cx="150" cy="150" r="110" fill="none" stroke="currentColor" stroke-width="2"/>
  <line x1="260" y1="10" x2="260" y2="285" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="5 4"/>
  <path d="M175 150 A25 25 0 0 0 166 131" fill="none" stroke="var(--accent-2)" stroke-width="2"/>
  <path d="M260 150 A110 110 0 0 0 220.7 65.7" fill="none" stroke="var(--accent)" stroke-width="6" opacity="0.4"/>
  <line x1="150" y1="150" x2="260" y2="18.9" stroke="var(--ink-2)" stroke-width="1.5" stroke-dasharray="4 3"/>
  <line x1="150" y1="150" x2="220.7" y2="65.7" stroke="var(--accent)" stroke-width="2.5"/>
  <line x1="220.7" y1="65.7" x2="220.7" y2="150" stroke="var(--accent-2)" stroke-width="3"/>
  <line x1="150" y1="150" x2="220.7" y2="150" stroke="var(--accent)" stroke-width="3"/>
  <line x1="260" y1="150" x2="260" y2="18.9" stroke="var(--ink)" stroke-width="3"/>
  <circle cx="220.7" cy="65.7" r="5" fill="var(--accent)"/>
  <circle cx="260" cy="150" r="4" fill="currentColor"/>
  <text x="120" y="50" fill="currentColor" font-size="13">E(t) = (cos t, sen t)</text>
  <text x="180" y="140" fill="currentColor" font-size="12">t</text>
  <text x="166" y="168" fill="var(--accent)" font-size="12">cos t</text>
  <text x="225" y="118" fill="var(--accent-2)" font-size="12">sen t</text>
  <text x="266" y="90" fill="currentColor" font-size="12">tg t</text>
  <text x="264" y="166" fill="currentColor" font-size="12">A=(1,0)</text>
  <text x="135" y="296" fill="var(--ink-2)" font-size="11">raio 1</text>
</svg>`,
      legenda: 'O arco de comprimento t (em destaque) leva A=(1,0) até E(t). A abscissa é cos t, a ordenada é sen t, e tg t é a altura em que a reta OE(t) corta a reta tangente x = 1.',
    },
    {
      tipo: 'texto',
      titulo: 'Valores notáveis',
      md: String.raw`Os ângulos de $30°$, $45°$ e $60°$ vêm de dois triângulos famosos: a metade de um triângulo equilátero e a metade de um quadrado. Vale a pena saber de cor:

| $t$ | $0$ | $\frac{\pi}{6}$ | $\frac{\pi}{4}$ | $\frac{\pi}{3}$ | $\frac{\pi}{2}$ |
|---|---|---|---|---|---|
| $\mathrm{sen}\,t$ | $0$ | $\frac{1}{2}$ | $\frac{\sqrt{2}}{2}$ | $\frac{\sqrt{3}}{2}$ | $1$ |
| $\cos t$ | $1$ | $\frac{\sqrt{3}}{2}$ | $\frac{\sqrt{2}}{2}$ | $\frac{1}{2}$ | $0$ |
| $\mathrm{tg}\,t$ | $0$ | $\frac{\sqrt{3}}{3}$ | $1$ | $\sqrt{3}$ | não existe |

Truque de memória: o seno "sobe" $\frac{\sqrt0}{2}, \frac{\sqrt1}{2}, \frac{\sqrt2}{2}, \frac{\sqrt3}{2}, \frac{\sqrt4}{2}$ e o cosseno faz o mesmo ao contrário.

Também é imediato dos pontos $(1,0)$, $(0,1)$, $(-1,0)$, $(0,-1)$: $\cos \pi = -1$, $\mathrm{sen}\,\pi = 0$, $\mathrm{sen}\,\frac{3\pi}{2} = -1$ etc.`,
    },
    {
      tipo: 'texto',
      md: String.raw`**Experimente:** no widget abaixo, gire o ponto sobre o círculo. Observe como a altura do ponto (seno) e a sombra horizontal (cosseno) vão desenhando, ao mesmo tempo, as ondas $y = \mathrm{sen}\,t$ e $y = \cos t$. Pare em $t = \frac{\pi}{6}$, $\frac{\pi}{4}$, $\frac{\pi}{3}$ e confira a tabela. Depois passe de $2\pi$ e veja o desenho se repetir.`,
    },
    { tipo: 'widget', widget: 'CirculoTrigonometrico' },
    {
      tipo: 'quiz',
      pergunta: String.raw`Em qual quadrante o seno é negativo e o cosseno é positivo?`,
      opcoes: ['1º quadrante', '2º quadrante', '3º quadrante', '4º quadrante'],
      correta: 3,
      explicacao: String.raw`Cosseno é a abscissa (positiva à direita) e seno a ordenada (negativa embaixo): direita e embaixo é o 4º quadrante, $\frac{3\pi}{2} < t < 2\pi$.`,
    },
    {
      tipo: 'teorema',
      titulo: 'Simetrias e redução ao 1º quadrante',
      md: String.raw`Para todo $t \in \mathbb{R}$:
- (paridade) $\cos(-t) = \cos t$ e $\mathrm{sen}(-t) = -\mathrm{sen}\,t$;
- (suplementar) $\mathrm{sen}(\pi - t) = \mathrm{sen}\,t$ e $\cos(\pi - t) = -\cos t$;
- (meia-volta) $\mathrm{sen}(\pi + t) = -\mathrm{sen}\,t$ e $\cos(\pi + t) = -\cos t$;
- (complementar) $\mathrm{sen}(\frac{\pi}{2} - t) = \cos t$ e $\cos(\frac{\pi}{2} - t) = \mathrm{sen}\,t$.`,
      prova: String.raw`A ideia é geométrica: compare os pontos no círculo.

- $E(-t)$ é obtido percorrendo o mesmo comprimento no sentido oposto, então é o **reflexo** de $E(t)$ em relação ao eixo $x$: mesma abscissa, ordenada trocada de sinal.
- $E(\pi - t)$ é o reflexo de $E(t)$ em relação ao eixo $y$ (os arcos de $A$ até $E(t)$ e de $E(\pi-t)$ até $(-1,0)$ têm o mesmo comprimento $t$): mesma ordenada, abscissa trocada.
- $E(\pi + t)$ é o ponto **diametralmente oposto** a $E(t)$ (andar mais meia volta): ambas as coordenadas trocam de sinal.
- $E(\frac{\pi}{2} - t)$ é o reflexo de $E(t)$ na reta $y = x$, que troca as coordenadas.

Cada afirmação sobre pontos vira uma afirmação sobre coordenadas, isto é, sobre $\cos$ e $\mathrm{sen}$. Com as fórmulas de adição (mais adiante) essas igualdades também saem por conta.`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 2 — Reduzindo ao 1º quadrante',
      md: String.raw`Calcule $\mathrm{sen}\,\frac{5\pi}{6}$, $\cos\frac{4\pi}{3}$, $\mathrm{tg}\,\frac{7\pi}{4}$ e $\cos\frac{25\pi}{3}$.`,
      solucao: String.raw`**1)** $\frac{5\pi}{6} = \pi - \frac{\pi}{6}$ (2º quadrante). Seno do suplementar é igual: $\mathrm{sen}\,\frac{5\pi}{6} = \mathrm{sen}\,\frac{\pi}{6} = \frac12$.

**2)** $\frac{4\pi}{3} = \pi + \frac{\pi}{3}$ (3º quadrante). Meia-volta troca o sinal: $\cos\frac{4\pi}{3} = -\cos\frac{\pi}{3} = -\frac12$.

**3)** $\frac{7\pi}{4} = 2\pi - \frac{\pi}{4}$, que tem o mesmo ponto que $-\frac{\pi}{4}$ (4º quadrante). Seno negativo, cosseno positivo, ambos de módulo $\frac{\sqrt2}{2}$; logo $\mathrm{tg}\,\frac{7\pi}{4} = -1$.

**4)** Tire voltas inteiras: $\frac{25\pi}{3} = 8\pi + \frac{\pi}{3}$ e $8\pi$ são $4$ voltas. Então $\cos\frac{25\pi}{3} = \cos\frac{\pi}{3} = \frac12$.`,
    },
    {
      tipo: 'teorema',
      titulo: 'Relação fundamental',
      md: String.raw`Para todo $t \in \mathbb{R}$,
$$\mathrm{sen}^2 t + \cos^2 t = 1.$$
Consequências: $-1 \le \mathrm{sen}\,t \le 1$, $-1 \le \cos t \le 1$ e, se $\cos t \ne 0$, $1 + \mathrm{tg}^2 t = \sec^2 t = \frac{1}{\cos^2 t}$.`,
      prova: String.raw`Por definição, $E(t) = (\cos t, \mathrm{sen}\,t)$ é um ponto do círculo $x^2 + y^2 = 1$. Substituindo $x = \cos t$ e $y = \mathrm{sen}\,t$ na equação do círculo, obtemos exatamente $\cos^2 t + \mathrm{sen}^2 t = 1$. (Não há triângulo nenhum aqui — por isso a relação vale para **todo** real $t$.)

Como cada parcela é $\ge 0$ e a soma é $1$, cada uma é $\le 1$, donde $|\mathrm{sen}\,t| \le 1$ e $|\cos t| \le 1$.

Para a última: se $\cos t \neq 0$, divida a relação por $\cos^2 t$: $\frac{\mathrm{sen}^2 t}{\cos^2 t} + 1 = \frac{1}{\cos^2 t}$, isto é, $\mathrm{tg}^2 t + 1 = \sec^2 t$.`,
    },
    {
      tipo: 'teorema',
      titulo: 'Fórmulas de adição de arcos',
      md: String.raw`Para quaisquer $a, b \in \mathbb{R}$:
$$\cos(a - b) = \cos a \cos b + \mathrm{sen}\,a\,\mathrm{sen}\,b, \qquad \cos(a + b) = \cos a \cos b - \mathrm{sen}\,a\,\mathrm{sen}\,b,$$
$$\mathrm{sen}(a + b) = \mathrm{sen}\,a \cos b + \mathrm{sen}\,b \cos a, \qquad \mathrm{sen}(a - b) = \mathrm{sen}\,a \cos b - \mathrm{sen}\,b \cos a.$$`,
      prova: String.raw`**Passo 1 (a fórmula-mãe, $\cos(a-b)$).** Considere $P = E(a)$ e $Q = E(b)$. Pela fórmula da distância,
$$PQ^2 = (\cos a - \cos b)^2 + (\mathrm{sen}\,a - \mathrm{sen}\,b)^2 = 2 - 2(\cos a\cos b + \mathrm{sen}\,a\,\mathrm{sen}\,b),$$
onde usamos $\cos^2 + \mathrm{sen}^2 = 1$ duas vezes.

Agora "gire tudo" por $-b$: os pontos passam a ser $E(a-b)$ e $E(0) = (1,0)$. Uma rotação em torno da origem preserva distâncias (os dois pontos continuam separados pelo mesmo arco, logo pela mesma corda). Então
$$PQ^2 = (\cos(a-b) - 1)^2 + \mathrm{sen}^2(a-b) = 2 - 2\cos(a-b).$$
Igualando as duas expressões de $PQ^2$: $\cos(a-b) = \cos a\cos b + \mathrm{sen}\,a\,\mathrm{sen}\,b$.

**Passo 2.** Troque $b$ por $-b$ e use a paridade ($\cos(-b) = \cos b$, $\mathrm{sen}(-b) = -\mathrm{sen}\,b$): sai $\cos(a+b)$.

**Passo 3.** Com $a = \frac{\pi}{2}$ no passo 1: $\cos(\frac{\pi}{2} - b) = \mathrm{sen}\,b$ (a complementar). Então
$\mathrm{sen}(a+b) = \cos((\frac{\pi}{2} - a) - b) = \cos(\frac{\pi}{2}-a)\cos b + \mathrm{sen}(\frac{\pi}{2}-a)\,\mathrm{sen}\,b = \mathrm{sen}\,a\cos b + \cos a\,\mathrm{sen}\,b.$

**Passo 4.** Troque $b$ por $-b$ no passo 3 para obter $\mathrm{sen}(a-b)$.`,
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 3 — Ângulos "não notáveis"',
      md: String.raw`Calcule $\mathrm{sen}\,75°$ e $\cos 15°$.`,
      solucao: String.raw`Escreva $75° = 45° + 30°$:
$$\mathrm{sen}\,75° = \mathrm{sen}\,45°\cos 30° + \mathrm{sen}\,30°\cos 45° = \frac{\sqrt2}{2}\cdot\frac{\sqrt3}{2} + \frac12\cdot\frac{\sqrt2}{2} = \frac{\sqrt6 + \sqrt2}{4}.$$
E $15° = 45° - 30°$:
$$\cos 15° = \cos 45°\cos 30° + \mathrm{sen}\,45°\,\mathrm{sen}\,30° = \frac{\sqrt6 + \sqrt2}{4}.$$
Deu o mesmo número — e tinha que dar, pois $15°$ e $75°$ são complementares! Conferência numérica: $\frac{\sqrt6+\sqrt2}{4} \approx 0{,}9659$.`,
    },
    {
      tipo: 'texto',
      titulo: 'Arco duplo e arco metade',
      md: String.raw`Fazendo $a = b = x$ nas fórmulas de adição:
$$\mathrm{sen}\,2x = 2\,\mathrm{sen}\,x\cos x, \qquad \cos 2x = \cos^2 x - \mathrm{sen}^2 x.$$
Usando a relação fundamental, o cosseno do arco duplo tem **três caras** — escolha a que for mais útil:
$$\cos 2x = \cos^2 x - \mathrm{sen}^2 x = 2\cos^2 x - 1 = 1 - 2\,\mathrm{sen}^2 x.$$
Isolando, obtemos as fórmulas de "abaixar o grau", muito usadas em equações e em cálculo:
$$\mathrm{sen}^2 x = \frac{1 - \cos 2x}{2}, \qquad \cos^2 x = \frac{1 + \cos 2x}{2}.$$
Para a tangente (quando definida): $\mathrm{tg}(a+b) = \dfrac{\mathrm{tg}\,a + \mathrm{tg}\,b}{1 - \mathrm{tg}\,a\,\mathrm{tg}\,b}$ e $\mathrm{tg}\,2x = \dfrac{2\,\mathrm{tg}\,x}{1 - \mathrm{tg}^2 x}$.`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Se $\mathrm{sen}\,x = \frac{3}{5}$ e $x$ está no 2º quadrante, quanto vale $\mathrm{sen}\,2x$?`,
      opcoes: [String.raw`$\frac{24}{25}$`, String.raw`$-\frac{24}{25}$`, String.raw`$\frac{7}{25}$`, String.raw`$-\frac{6}{5}$`],
      correta: 1,
      explicacao: String.raw`$\cos^2 x = 1 - \frac{9}{25} = \frac{16}{25}$ e, no 2º quadrante, $\cos x = -\frac45$. Logo $\mathrm{sen}\,2x = 2\cdot\frac35\cdot(-\frac45) = -\frac{24}{25}$.`,
    },
    {
      tipo: 'teorema',
      titulo: 'Periodicidade, imagem e gráficos',
      md: String.raw`Seno e cosseno são **periódicas de período fundamental $2\pi$**: $\mathrm{sen}(t + 2\pi) = \mathrm{sen}\,t$, $\cos(t+2\pi) = \cos t$, e nenhum $T \in (0, 2\pi)$ funciona. A imagem de ambas é $[-1, 1]$.

A tangente tem domínio $\{t : t \ne \frac{\pi}{2} + k\pi,\ k \in \mathbb{Z}\}$, imagem $\mathbb{R}$ e período fundamental $\pi$.

Mais geralmente, se $a \neq 0$ e $b \neq 0$, a função $f(x) = a\,\mathrm{sen}(bx + c) + d$ tem **período** $\frac{2\pi}{|b|}$ e **imagem** $[d - |a|,\ d + |a|]$.`,
      prova: String.raw`**Período $2\pi$.** Somar $2\pi$ a $t$ significa dar uma volta completa a mais: $E(t + 2\pi) = E(t)$, logo as coordenadas coincidem.

**Nenhum período menor.** Suponha $\mathrm{sen}(t + T) = \mathrm{sen}\,t$ para todo $t$, com $T > 0$. Em $t = \frac{\pi}{2}$: $\mathrm{sen}(\frac{\pi}{2} + T) = 1$. O seno só vale $1$ nos pontos $\frac{\pi}{2} + 2k\pi$, então $T = 2k\pi$ com $k \ge 1$, isto é, $T \ge 2\pi$. (Para o cosseno, use $t = 0$.)

**Imagem.** Pela relação fundamental, os valores estão em $[-1,1]$; e cada $y \in [-1,1]$ é atingido, pois a reta horizontal de altura $y$ corta o círculo.

**Tangente.** $\mathrm{tg}(t + \pi) = \frac{-\mathrm{sen}\,t}{-\cos t} = \mathrm{tg}\,t$.

**Caso geral.** $f(x + \frac{2\pi}{|b|}) = a\,\mathrm{sen}(bx + c \pm 2\pi) + d = f(x)$. Se $T$ fosse período de $f$ com $0 < T < \frac{2\pi}{|b|}$, então $|b|T < 2\pi$ seria período do seno (substitua $u = bx + c$), absurdo. A imagem: $\mathrm{sen}(\cdot)$ varre $[-1,1]$, então $a\,\mathrm{sen}(\cdot)$ varre $[-|a|, |a|]$ e somar $d$ desloca.`,
    },
    {
      tipo: 'figura',
      svg: `<svg viewBox="0 0 310 180" xmlns="http://www.w3.org/2000/svg">
  <line x1="20" y1="90" x2="300" y2="90" stroke="currentColor" stroke-width="1.2" opacity="0.6"/>
  <line x1="30" y1="15" x2="30" y2="165" stroke="currentColor" stroke-width="1.2" opacity="0.6"/>
  <line x1="25" y1="30" x2="285" y2="30" stroke="var(--muted)" stroke-dasharray="3 4"/>
  <line x1="25" y1="150" x2="285" y2="150" stroke="var(--muted)" stroke-dasharray="3 4"/>
  <path d="M30 90 L34 84 L38 78 L43 71 L47 66 L51 60 L55 55 L59 50 L64 45 L68 41 L72 38 L76 35 L80 33 L84 31 L89 30 L93 30 L97 30 L101 31 L105 33 L110 35 L114 38 L118 41 L122 45 L126 50 L131 55 L135 60 L139 66 L143 71 L147 78 L151 84 L156 90 L160 96 L164 102 L168 109 L172 114 L177 120 L181 125 L185 130 L189 135 L193 139 L198 142 L202 145 L206 147 L210 149 L214 150 L218 150 L223 150 L227 149 L231 147 L235 145 L239 142 L244 139 L248 135 L252 130 L256 125 L260 120 L265 114 L269 109 L273 102 L277 96 L281 90" fill="none" stroke="var(--accent)" stroke-width="2.5"/>
  <path d="M30 30 L34 30 L38 31 L43 33 L47 35 L51 38 L55 41 L59 45 L64 50 L68 55 L72 60 L76 66 L80 71 L84 78 L89 84 L93 90 L97 96 L101 102 L105 109 L110 114 L114 120 L118 125 L122 130 L126 135 L131 139 L135 142 L139 145 L143 147 L147 149 L151 150 L156 150 L160 150 L164 149 L168 147 L172 145 L177 142 L181 139 L185 135 L189 130 L193 125 L198 120 L202 114 L206 109 L210 102 L214 96 L218 90 L223 84 L227 78 L231 71 L235 66 L239 60 L244 55 L248 50 L252 45 L256 41 L260 38 L265 35 L269 33 L273 31 L277 30 L281 30" fill="none" stroke="var(--accent-2)" stroke-width="2.5" stroke-dasharray="6 4"/>
  <text x="18" y="34" fill="currentColor" font-size="11">1</text>
  <text x="8" y="154" fill="currentColor" font-size="11">−1</text>
  <text x="84" y="104" fill="currentColor" font-size="11">π/2</text>
  <text x="152" y="104" fill="currentColor" font-size="11">π</text>
  <text x="204" y="84" fill="currentColor" font-size="11">3π/2</text>
  <text x="276" y="104" fill="currentColor" font-size="11">2π</text>
  <text x="110" y="24" fill="var(--accent)" font-size="12">y = sen x</text>
  <text x="200" y="24" fill="var(--accent-2)" font-size="12">y = cos x</text>
</svg>`,
      legenda: 'Um período completo de seno (contínua) e cosseno (tracejada). O cosseno é o seno deslocado π/2 para a esquerda: cos x = sen(x + π/2).',
    },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 4 — Equações trigonométricas',
      md: String.raw`Resolva em $\mathbb{R}$: (a) $\mathrm{sen}\,x = \frac12$; (b) $2\,\mathrm{sen}^2 x - \mathrm{sen}\,x - 1 = 0$; (c) $\cos 2x = \cos x$.`,
      solucao: String.raw`**(a)** No círculo, a reta horizontal $y = \frac12$ corta $C$ em dois pontos: $E(\frac{\pi}{6})$ e $E(\frac{5\pi}{6})$ (suplementares). Somando voltas:
$$x = \frac{\pi}{6} + 2k\pi \quad\text{ou}\quad x = \frac{5\pi}{6} + 2k\pi, \quad k \in \mathbb{Z}.$$

**(b)** Substitua $y = \mathrm{sen}\,x$: $2y^2 - y - 1 = 0$, com $\Delta = 1 + 8 = 9$, $y = \frac{1 \pm 3}{4}$, isto é, $y = 1$ ou $y = -\frac12$.
- $\mathrm{sen}\,x = 1 \Rightarrow x = \frac{\pi}{2} + 2k\pi$;
- $\mathrm{sen}\,x = -\frac12 \Rightarrow x = \frac{7\pi}{6} + 2k\pi$ ou $x = \frac{11\pi}{6} + 2k\pi$.

**(c)** Use $\cos 2x = 2\cos^2 x - 1$: $2\cos^2 x - \cos x - 1 = 0$, logo $\cos x = 1$ ou $\cos x = -\frac12$.
- $\cos x = 1 \Rightarrow x = 2k\pi$;
- $\cos x = -\frac12 \Rightarrow x = \pm\frac{2\pi}{3} + 2k\pi$.

Em $[0, 2\pi)$ as soluções de (c) são $0, \frac{2\pi}{3}, \frac{4\pi}{3}$ — exatamente os múltiplos de $\frac{2\pi}{3}$, ou seja, $x = \frac{2k\pi}{3}$.`,
    },
    {
      tipo: 'texto',
      md: String.raw`**Experimente:** no widget abaixo, escolha o valor $k$ e a função (seno ou cosseno). A reta $y = k$ (ou $x = k$) corta o círculo e os pontos de corte são as soluções em $[0, 2\pi)$. Veja o que acontece quando $|k| > 1$ (nenhuma solução) e quando $k = \pm 1$ (uma só solução por volta).`,
    },
    { tipo: 'widget', widget: 'EquacaoTrigonometrica' },
    {
      tipo: 'exemplo',
      titulo: 'Exemplo 5 — Inequações',
      md: String.raw`Resolva $\cos x \ge \frac12$ em $[0, 2\pi]$ e $2\,\mathrm{sen}\,x + 1 < 0$ em $[0, 2\pi]$.`,
      solucao: String.raw`**Estratégia:** marque no círculo os pontos de "fronteira" (onde vale a igualdade) e depois veja de que lado a desigualdade é verdadeira.

**1)** $\cos x = \frac12$ em $x = \frac{\pi}{3}$ e $x = \frac{5\pi}{3}$. O cosseno é a abscissa; $\cos x \ge \frac12$ significa o ponto estar à direita da reta vertical $x = \frac12$, ou seja, no arco que passa por $A = E(0)$. Percorrendo $[0, 2\pi]$:
$$S = \left[0, \tfrac{\pi}{3}\right] \cup \left[\tfrac{5\pi}{3}, 2\pi\right].$$

**2)** $\mathrm{sen}\,x < -\frac12$. Fronteiras: $\frac{7\pi}{6}$ e $\frac{11\pi}{6}$. O ponto deve ficar **abaixo** da reta $y = -\frac12$, o arco inferior entre eles:
$$S = \left(\tfrac{7\pi}{6}, \tfrac{11\pi}{6}\right).$$`,
    },
    {
      tipo: 'atencao',
      md: String.raw`**Pegadinhas clássicas em equações trigonométricas:**
- **Dividir por $\cos x$ (ou $\mathrm{sen}\,x$) sem verificar se ele pode ser zero.** Em $\mathrm{sen}\,x\cos x = \cos x$, dividir por $\cos x$ perde as soluções $x = \frac{\pi}{2} + k\pi$. O certo é fatorar: $\cos x(\mathrm{sen}\,x - 1) = 0$.
- **Esquecer a segunda solução** de $\mathrm{sen}\,x = k$ (o suplementar $\pi - x_0$) ou de $\cos x = k$ (o simétrico $-x_0$).
- **Esquecer a periodicidade:** a resposta em $\mathbb{R}$ sempre tem "$+ 2k\pi$" (ou "$+k\pi$" para tangente).
- **Elevar ao quadrado** cria soluções estranhas: sempre teste no final.`,
    },
    {
      tipo: 'dica',
      md: String.raw`**Lei dos cossenos e dos senos (bônus de geometria):** num triângulo de lados $a, b, c$ opostos aos ângulos $\hat A, \hat B, \hat C$,
$$a^2 = b^2 + c^2 - 2bc\cos\hat A \qquad\text{e}\qquad \frac{a}{\mathrm{sen}\,\hat A} = \frac{b}{\mathrm{sen}\,\hat B} = \frac{c}{\mathrm{sen}\,\hat C} = 2R,$$
onde $R$ é o raio da circunferência circunscrita. Quando $\hat A = 90°$, a lei dos cossenos vira Pitágoras ($\cos 90° = 0$). Exemplo: lados $3, 5, 7$ dão $\cos\hat A = \frac{9 + 25 - 49}{30} = -\frac12$ para o ângulo oposto ao lado $7$, que portanto mede $120°$.`,
    },
    {
      tipo: 'quiz',
      pergunta: String.raw`Quantas soluções a equação $\mathrm{sen}\,x\cos x = \cos x$ tem no intervalo $[0, 2\pi)$?`,
      opcoes: ['1', '2', '3', '4'],
      correta: 1,
      explicacao: String.raw`Fatorando: $\cos x(\mathrm{sen}\,x - 1) = 0$. $\cos x = 0$ dá $\frac{\pi}{2}$ e $\frac{3\pi}{2}$; $\mathrm{sen}\,x = 1$ dá $\frac{\pi}{2}$ (repetido). Total: $2$ soluções. Quem divide por $\cos x$ encontra só $1$.`,
    },
  ],
  pontosChave: [
    { ideia: 'Radiano: razão arco/raio; 180° = π rad', termos: ['radiano', 'arco', 'raio', '180', 'pi'] },
    { ideia: 'Função de Euler E(t) = (cos t, sen t) enrola a reta no círculo unitário', termos: ['euler', 'circulo', 'unitario', 'e(t)', 'enrola'] },
    { ideia: 'Relação fundamental sen² + cos² = 1 vem da equação do círculo', termos: ['sen^2', 'cos^2', 'fundamental', 'x^2+y^2=1', 'relacao fundamental'] },
    { ideia: 'Fórmulas de adição: cos(a−b) = cos a cos b + sen a sen b, sen(a+b) = sen a cos b + sen b cos a', termos: ['adicao', 'soma de arcos', 'cos(a-b)', 'sen(a+b)'] },
    { ideia: 'Arco duplo: sen 2x = 2 sen x cos x, cos 2x = cos² − sen² = 2cos² − 1 = 1 − 2sen²', termos: ['arco duplo', 'sen 2x', 'cos 2x', '2 sen x cos x'] },
    { ideia: 'Seno e cosseno têm período 2π e imagem [−1, 1]; a sen(bx+c)+d tem período 2π/|b|', termos: ['periodo', '2pi', 'periodica', 'imagem', '2pi/b'] },
    { ideia: 'Equações: duas soluções por volta (suplementar para seno, simétrico para cosseno) + 2kπ; fatorar em vez de dividir', termos: ['2kpi', 'suplementar', 'fatorar', 'solucao geral', 'nao dividir'] },
  ],
  questoes: [
    {
      id: 'fn-tr-q01', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`O ângulo de $150°$ corresponde, em radianos, a`,
      opcoes: [String.raw`$\frac{3\pi}{4}$`, String.raw`$\frac{5\pi}{6}$`, String.raw`$\frac{2\pi}{3}$`, String.raw`$\frac{7\pi}{6}$`, String.raw`$\frac{5\pi}{3}$`],
      correta: 1,
      solucao: String.raw`$150 \cdot \frac{\pi}{180} = \frac{150}{180}\pi = \frac{5\pi}{6}$.`,
    },
    {
      id: 'fn-tr-q02', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Calcule $\cos\frac{2\pi}{3}$ (dê a resposta como fração).`,
      resposta: '-1/2',
      solucao: String.raw`$\frac{2\pi}{3} = \pi - \frac{\pi}{3}$ está no 2º quadrante, onde o cosseno é negativo: $\cos\frac{2\pi}{3} = -\cos\frac{\pi}{3} = -\frac12$.`,
    },
    {
      id: 'fn-tr-q03', tipo: 'mc', categoria: 'conceito', dificuldade: 1,
      enunciado: String.raw`O período fundamental de $f(x) = 3\,\mathrm{sen}(2x + 1) - 4$ é`,
      opcoes: [String.raw`$2\pi$`, String.raw`$\pi$`, String.raw`$\frac{\pi}{2}$`, String.raw`$4\pi$`, String.raw`$\frac{2\pi}{3}$`],
      correta: 1,
      solucao: String.raw`O período de $a\,\mathrm{sen}(bx + c) + d$ é $\frac{2\pi}{|b|}$. Com $b = 2$: $\frac{2\pi}{2} = \pi$. Os números $3$, $1$ e $-4$ não alteram o período.`,
    },
    {
      id: 'fn-tr-q04', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`O valor de $\mathrm{sen}\,75°$ é`,
      opcoes: [String.raw`$\frac{\sqrt6 + \sqrt2}{4}$`, String.raw`$\frac{\sqrt6 - \sqrt2}{4}$`, String.raw`$\frac{\sqrt3 + 1}{2}$`, String.raw`$\frac{\sqrt2 + \sqrt3}{4}$`, String.raw`$\frac{3}{4}$`],
      correta: 0,
      solucao: String.raw`$\mathrm{sen}(45° + 30°) = \frac{\sqrt2}{2}\cdot\frac{\sqrt3}{2} + \frac{1}{2}\cdot\frac{\sqrt2}{2} = \frac{\sqrt6 + \sqrt2}{4} \approx 0{,}966$.`,
    },
    {
      id: 'fn-tr-q05', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Sabendo que $\mathrm{sen}\,x = \frac35$ e que $\frac{\pi}{2} < x < \pi$, calcule $\cos x$ (como fração).`,
      resposta: '-4/5',
      solucao: String.raw`$\cos^2 x = 1 - \frac{9}{25} = \frac{16}{25}$, logo $\cos x = \pm\frac45$. No 2º quadrante o cosseno é negativo: $\cos x = -\frac45$.`,
    },
    {
      id: 'fn-tr-q06', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Com $\mathrm{sen}\,x = \frac35$ e $\frac{\pi}{2} < x < \pi$, calcule $\cos 2x$ (como fração).`,
      resposta: '7/25',
      solucao: String.raw`$\cos 2x = 1 - 2\,\mathrm{sen}^2 x = 1 - 2\cdot\frac{9}{25} = \frac{7}{25}$. (Não depende do sinal do cosseno.)`,
    },
    {
      id: 'fn-tr-q07', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Quantas soluções a equação $\mathrm{sen}\,x = \frac12$ possui no intervalo $[0, 4\pi]$?`,
      opcoes: ['1', '2', '3', '4', '6'],
      correta: 3,
      solucao: String.raw`Em cada volta $[0, 2\pi)$ há duas soluções ($\frac{\pi}{6}$ e $\frac{5\pi}{6}$). Em $[0,4\pi]$ temos duas voltas: $\frac{\pi}{6}, \frac{5\pi}{6}, \frac{13\pi}{6}, \frac{17\pi}{6}$. Total $4$ (e $4\pi$ não é solução, pois $\mathrm{sen}\,4\pi = 0$).`,
    },
    {
      id: 'fn-tr-q08', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`O número de soluções de $2\cos^2 x - 3\cos x + 1 = 0$ no intervalo $[0, 2\pi)$ é`,
      opcoes: ['1', '2', '3', '4', '5'],
      correta: 2,
      solucao: String.raw`Com $y = \cos x$: $2y^2 - 3y + 1 = 0 \Rightarrow y = 1$ ou $y = \frac12$. $\cos x = 1$ dá $x = 0$; $\cos x = \frac12$ dá $x = \frac{\pi}{3}$ e $x = \frac{5\pi}{3}$. Total: $3$ soluções.`,
    },
    {
      id: 'fn-tr-q09', tipo: 'mc', categoria: 'conceito', dificuldade: 1,
      enunciado: String.raw`A imagem da função $f(x) = 2 - 3\cos x$ é`,
      opcoes: [String.raw`$[-1, 5]$`, String.raw`$[-3, 3]$`, String.raw`$[2, 5]$`, String.raw`$[-1, 2]$`, String.raw`$[-5, 1]$`],
      correta: 0,
      solucao: String.raw`$-1 \le \cos x \le 1 \Rightarrow -3 \le -3\cos x \le 3 \Rightarrow -1 \le 2 - 3\cos x \le 5$. Os extremos são atingidos em $x = 0$ (valor $-1$) e $x = \pi$ (valor $5$).`,
    },
    {
      id: 'fn-tr-q10', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Calcule $\mathrm{sen}^2 10° + \mathrm{sen}^2 80°$.`,
      resposta: 1,
      solucao: String.raw`$80° = 90° - 10°$, logo $\mathrm{sen}\,80° = \cos 10°$. Então a soma é $\mathrm{sen}^2 10° + \cos^2 10° = 1$.`,
    },
    {
      id: 'fn-tr-q11', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`O conjunto solução de $\mathrm{sen}\,x > \frac12$ em $[0, 2\pi]$ é`,
      opcoes: [String.raw`$\left(\frac{\pi}{6}, \frac{5\pi}{6}\right)$`, String.raw`$\left(\frac{\pi}{3}, \frac{2\pi}{3}\right)$`, String.raw`$\left[0, \frac{\pi}{6}\right) \cup \left(\frac{5\pi}{6}, 2\pi\right]$`, String.raw`$\left(\frac{\pi}{6}, \frac{11\pi}{6}\right)$`, String.raw`$\left(\frac{7\pi}{6}, \frac{11\pi}{6}\right)$`],
      correta: 0,
      solucao: String.raw`Fronteiras: $\mathrm{sen}\,x = \frac12$ em $\frac{\pi}{6}$ e $\frac{5\pi}{6}$. O ponto deve estar acima da reta $y = \frac12$: arco superior entre eles, $\left(\frac{\pi}{6}, \frac{5\pi}{6}\right)$.`,
    },
    {
      id: 'fn-tr-q12', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Calcule $\mathrm{sen}\,15° \cdot \cos 15°$ (como fração).`,
      resposta: '1/4',
      solucao: String.raw`$\mathrm{sen}\,15°\cos 15° = \frac12\,\mathrm{sen}\,30° = \frac12\cdot\frac12 = \frac14$ (arco duplo: $\mathrm{sen}\,2x = 2\,\mathrm{sen}\,x\cos x$).`,
    },
    {
      id: 'fn-tr-q13', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Num triângulo de lados $3$, $5$ e $7$, o maior ângulo mede`,
      opcoes: [String.raw`$90°$`, String.raw`$105°$`, String.raw`$120°$`, String.raw`$135°$`, String.raw`$150°$`],
      correta: 2,
      solucao: String.raw`O maior ângulo é oposto ao maior lado ($7$). Lei dos cossenos: $49 = 9 + 25 - 2\cdot 3\cdot 5\cos\theta \Rightarrow \cos\theta = \frac{34 - 49}{30} = -\frac12$, logo $\theta = 120°$.`,
    },
    {
      id: 'fn-tr-q14', tipo: 'mc', categoria: 'conceito', dificuldade: 3,
      enunciado: String.raw`Sejam $f(x) = \mathrm{sen}\,x\cos x$ e $g(x) = \mathrm{sen}^2 x$. Considere as afirmações: (I) o período fundamental de $f$ é $\pi$; (II) a imagem de $f$ é $[-1,1]$; (III) o período fundamental de $g$ é $\pi$. Está correto o que se afirma em`,
      opcoes: ['I apenas', 'II apenas', 'I e III apenas', 'II e III apenas', 'I, II e III'],
      correta: 2,
      solucao: String.raw`$f(x) = \frac12\,\mathrm{sen}\,2x$: período $\frac{2\pi}{2} = \pi$ (I correta) e imagem $\left[-\frac12, \frac12\right]$ (II falsa). $g(x) = \frac{1 - \cos 2x}{2}$: período $\pi$ (III correta).`,
    },
    {
      id: 'fn-tr-q15', tipo: 'mc', categoria: 'calculo', dificuldade: 3,
      enunciado: String.raw`Se $\mathrm{sen}\,x + \cos x = \frac{1}{2}$, então $\mathrm{sen}\,2x$ vale`,
      opcoes: [String.raw`$-\frac34$`, String.raw`$\frac34$`, String.raw`$-\frac14$`, String.raw`$\frac14$`, String.raw`$-\frac12$`],
      correta: 0,
      solucao: String.raw`Elevando ao quadrado: $\mathrm{sen}^2 x + 2\,\mathrm{sen}\,x\cos x + \cos^2 x = \frac14$, isto é, $1 + \mathrm{sen}\,2x = \frac14$, donde $\mathrm{sen}\,2x = -\frac34$.`,
    },
    {
      id: 'fn-tr-q16', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2,
      enunciado: String.raw`Usando a definição de seno e cosseno pela função de Euler $E(t) = (\cos t, \mathrm{sen}\,t)$:`,
      itens: [
        { enunciado: String.raw`(a) Demonstre que $\mathrm{sen}^2 t + \cos^2 t = 1$ para todo $t \in \mathbb{R}$.`, valor: 0.5, solucao: String.raw`$E(t)$ pertence ao círculo $C: x^2 + y^2 = 1$. Substituindo $x = \cos t$, $y = \mathrm{sen}\,t$ obtemos $\cos^2 t + \mathrm{sen}^2 t = 1$.` },
        { enunciado: String.raw`(b) Deduza que, se $\cos t \neq 0$, então $1 + \mathrm{tg}^2 t = \frac{1}{\cos^2 t}$, e calcule $\cos t$ sabendo que $\mathrm{tg}\,t = 2$ e $\pi < t < \frac{3\pi}{2}$.`, valor: 0.75, solucao: String.raw`Dividindo (a) por $\cos^2 t \ne 0$: $\mathrm{tg}^2 t + 1 = \frac{1}{\cos^2 t}$. Com $\mathrm{tg}\,t = 2$: $\cos^2 t = \frac15$, $\cos t = \pm\frac{1}{\sqrt5}$. No 3º quadrante o cosseno é negativo: $\cos t = -\frac{\sqrt5}{5}$.` },
      ],
      valor: 1.25,
      solucao: String.raw`Ver itens. O ponto central é que a relação fundamental vem da equação do círculo, não de um triângulo, e por isso vale para todo real.`,
      rubrica: ['0,5: (a) justifica que E(t) está no círculo unitário e substitui as coordenadas.', '0,25: (b) divide corretamente por cos² t, justificando cos t ≠ 0.', '0,25: (b) obtém cos² t = 1/5.', '0,25: (b) escolhe o sinal negativo justificando pelo quadrante.'],
    },
    {
      id: 'fn-tr-q17', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3,
      enunciado: String.raw`Demonstre que $\cos(a - b) = \cos a\cos b + \mathrm{sen}\,a\,\mathrm{sen}\,b$ para quaisquer $a, b \in \mathbb{R}$, usando distância entre pontos do círculo trigonométrico. Em seguida, deduza a fórmula de $\mathrm{sen}(a + b)$.`,
      valor: 1.25,
      solucao: String.raw`Sejam $P = E(a)$, $Q = E(b)$. Então $PQ^2 = (\cos a - \cos b)^2 + (\mathrm{sen}\,a - \mathrm{sen}\,b)^2 = 2 - 2(\cos a\cos b + \mathrm{sen}\,a\,\mathrm{sen}\,b)$.
Os pontos $E(a - b)$ e $E(0) = (1,0)$ são obtidos de $P$ e $Q$ pela rotação de ângulo $-b$ em torno da origem, que preserva distâncias. Logo $PQ^2 = (\cos(a-b) - 1)^2 + \mathrm{sen}^2(a - b) = 2 - 2\cos(a - b)$. Igualando, $\cos(a-b) = \cos a\cos b + \mathrm{sen}\,a\,\mathrm{sen}\,b$.

Com $a = \frac{\pi}{2}$: $\cos(\frac{\pi}{2} - b) = \mathrm{sen}\,b$; trocando $b$ por $\frac{\pi}{2} - b$: $\mathrm{sen}(\frac{\pi}{2} - b) = \cos b$. Daí
$\mathrm{sen}(a + b) = \cos\left((\frac{\pi}{2} - a) - b\right) = \cos(\frac{\pi}{2} - a)\cos b + \mathrm{sen}(\frac{\pi}{2} - a)\,\mathrm{sen}\,b = \mathrm{sen}\,a\cos b + \cos a\,\mathrm{sen}\,b$.`,
      rubrica: ['0,25: calcula PQ² em termos de cos a, cos b, sen a, sen b e simplifica usando a relação fundamental.', '0,25: justifica que a rotação preserva distância e calcula a distância entre E(a−b) e (1,0).', '0,25: conclui a fórmula de cos(a−b).', '0,25: obtém cos(π/2 − b) = sen b e sen(π/2 − b) = cos b.', '0,25: deduz sen(a+b) corretamente.'],
    },
    {
      id: 'fn-tr-q18', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3,
      enunciado: String.raw`Considere a equação $\mathrm{sen}\,3x = \mathrm{sen}\,x$.`,
      itens: [
        { enunciado: String.raw`(a) Prove que $\mathrm{sen}\,3x = 3\,\mathrm{sen}\,x - 4\,\mathrm{sen}^3 x$ para todo $x$ real.`, valor: 0.75, solucao: String.raw`$\mathrm{sen}\,3x = \mathrm{sen}(2x + x) = \mathrm{sen}\,2x\cos x + \cos 2x\,\mathrm{sen}\,x = 2\,\mathrm{sen}\,x\cos^2 x + (1 - 2\,\mathrm{sen}^2 x)\mathrm{sen}\,x$. Usando $\cos^2 x = 1 - \mathrm{sen}^2 x$: $= 2\,\mathrm{sen}\,x - 2\,\mathrm{sen}^3 x + \mathrm{sen}\,x - 2\,\mathrm{sen}^3 x = 3\,\mathrm{sen}\,x - 4\,\mathrm{sen}^3 x$.` },
        { enunciado: String.raw`(b) Resolva a equação no intervalo $[0, \pi]$.`, valor: 0.5, solucao: String.raw`Por (a): $3\,\mathrm{sen}\,x - 4\,\mathrm{sen}^3 x = \mathrm{sen}\,x \iff 2\,\mathrm{sen}\,x(1 - 2\,\mathrm{sen}^2 x) = 0$. Então $\mathrm{sen}\,x = 0$ ($x = 0$ ou $x = \pi$) ou $\mathrm{sen}^2 x = \frac12$, isto é, $\mathrm{sen}\,x = \frac{\sqrt2}{2}$ (em $[0,\pi]$ o seno é $\ge 0$): $x = \frac{\pi}{4}$ ou $\frac{3\pi}{4}$. $S = \left\{0, \frac{\pi}{4}, \frac{3\pi}{4}, \pi\right\}$.` },
      ],
      valor: 1.25,
      solucao: String.raw`Ver itens: (a) adição de arcos + arco duplo + relação fundamental; (b) fatoração sem dividir por $\mathrm{sen}\,x$.`,
      rubrica: ['0,25: escreve 3x = 2x + x e aplica a fórmula de adição.', '0,25: aplica arco duplo para sen 2x e cos 2x.', '0,25: elimina cos² x e chega à identidade.', '0,25: (b) fatora sem dividir por sen x.', '0,25: (b) lista as quatro soluções em [0, π].'],
    },
    {
      id: 'fn-tr-q19', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3,
      enunciado: String.raw`Mostre que $2\pi$ é o **período fundamental** da função seno, isto é: (i) $\mathrm{sen}(x + 2\pi) = \mathrm{sen}\,x$ para todo $x$; (ii) se $T > 0$ satisfaz $\mathrm{sen}(x + T) = \mathrm{sen}\,x$ para todo $x$, então $T \ge 2\pi$. Conclua que o período fundamental de $f(x) = \mathrm{sen}(bx)$, $b > 0$, é $\frac{2\pi}{b}$.`,
      valor: 1.25,
      solucao: String.raw`(i) $E(x + 2\pi) = E(x)$, pois somar $2\pi$ é dar uma volta inteira no círculo de comprimento $2\pi$; logo as ordenadas coincidem.

(ii) Tome $x = \frac{\pi}{2}$: $\mathrm{sen}(\frac{\pi}{2} + T) = \mathrm{sen}\,\frac{\pi}{2} = 1$. O único ponto do círculo com ordenada $1$ é $(0,1) = E(\frac{\pi}{2})$, e $E(s) = E(\frac{\pi}{2})$ se e só se $s = \frac{\pi}{2} + 2k\pi$. Logo $T = 2k\pi$ com $k$ inteiro, e $T > 0$ força $k \ge 1$, isto é, $T \ge 2\pi$.

Para $f(x) = \mathrm{sen}(bx)$: $f(x + \frac{2\pi}{b}) = \mathrm{sen}(bx + 2\pi) = f(x)$. Se $T > 0$ é período de $f$, então para todo $u$ (tome $x = u/b$): $\mathrm{sen}(u + bT) = \mathrm{sen}\,u$, logo $bT \ge 2\pi$, isto é, $T \ge \frac{2\pi}{b}$.`,
      rubrica: ['0,25: justifica (i) pela volta completa no círculo.', '0,25: escolhe um valor conveniente de x (como π/2) em (ii).', '0,25: conclui T = 2kπ, k ≥ 1.', '0,25: verifica que 2π/b é período de sen(bx).', '0,25: prova a minimalidade de 2π/b por mudança de variável.'],
    },
  ],
  ficha: {
    definicoes: [
      { nome: 'Radiano', md: String.raw`$\theta = \frac{\ell}{r}$ (arco/raio); $180° = \pi$ rad.` },
      { nome: 'Círculo trigonométrico', md: String.raw`$C = \{(x,y): x^2 + y^2 = 1\}$, origem dos arcos em $A = (1,0)$, sentido positivo anti-horário.` },
      { nome: 'Função de Euler', md: String.raw`$E: \mathbb{R} \to C$, $E(t)$ = ponto após percorrer arco de comprimento $|t|$ a partir de $A$; $E(t) = (\cos t, \mathrm{sen}\,t)$.` },
      { nome: 'Tangente', md: String.raw`$\mathrm{tg}\,t = \frac{\mathrm{sen}\,t}{\cos t}$, para $t \neq \frac{\pi}{2} + k\pi$.` },
      { nome: 'Secante, cossecante, cotangente', md: String.raw`$\sec t = \frac{1}{\cos t}$, $\mathrm{cossec}\,t = \frac{1}{\mathrm{sen}\,t}$, $\mathrm{cotg}\,t = \frac{\cos t}{\mathrm{sen}\,t}$.` },
      { nome: 'Valores notáveis', md: String.raw`$\mathrm{sen}\,\frac{\pi}{6} = \frac12$, $\mathrm{sen}\,\frac{\pi}{4} = \frac{\sqrt2}{2}$, $\mathrm{sen}\,\frac{\pi}{3} = \frac{\sqrt3}{2}$; cossenos na ordem inversa.` },
    ],
    resultados: [
      { tipo: 'Teorema', nome: 'Relação fundamental', md: String.raw`$\mathrm{sen}^2 t + \cos^2 t = 1$; $1 + \mathrm{tg}^2 t = \sec^2 t$.` },
      { tipo: 'Propriedade', nome: 'Paridade', md: String.raw`$\cos(-t) = \cos t$ (par); $\mathrm{sen}(-t) = -\mathrm{sen}\,t$ (ímpar).` },
      { tipo: 'Propriedade', nome: 'Redução', md: String.raw`$\mathrm{sen}(\pi - t) = \mathrm{sen}\,t$, $\cos(\pi - t) = -\cos t$, $\mathrm{sen}(\pi + t) = -\mathrm{sen}\,t$, $\cos(\pi + t) = -\cos t$, $\mathrm{sen}(\frac{\pi}{2} - t) = \cos t$.` },
      { tipo: 'Fórmula', nome: 'Adição de arcos', md: String.raw`$\cos(a \pm b) = \cos a\cos b \mp \mathrm{sen}\,a\,\mathrm{sen}\,b$; $\mathrm{sen}(a \pm b) = \mathrm{sen}\,a\cos b \pm \mathrm{sen}\,b\cos a$.` },
      { tipo: 'Fórmula', nome: 'Tangente da soma', md: String.raw`$\mathrm{tg}(a + b) = \frac{\mathrm{tg}\,a + \mathrm{tg}\,b}{1 - \mathrm{tg}\,a\,\mathrm{tg}\,b}$.` },
      { tipo: 'Fórmula', nome: 'Arco duplo', md: String.raw`$\mathrm{sen}\,2x = 2\,\mathrm{sen}\,x\cos x$; $\cos 2x = \cos^2 x - \mathrm{sen}^2 x = 2\cos^2 x - 1 = 1 - 2\,\mathrm{sen}^2 x$.` },
      { tipo: 'Fórmula', nome: 'Abaixar o grau', md: String.raw`$\mathrm{sen}^2 x = \frac{1 - \cos 2x}{2}$, $\cos^2 x = \frac{1 + \cos 2x}{2}$.` },
      { tipo: 'Proposição', nome: 'Período e imagem', md: String.raw`sen e cos: período $2\pi$, imagem $[-1,1]$; tg: período $\pi$, imagem $\mathbb{R}$; $a\,\mathrm{sen}(bx + c) + d$: período $\frac{2\pi}{|b|}$, imagem $[d - |a|, d + |a|]$.` },
      { tipo: 'Proposição', nome: 'Equações fundamentais', md: String.raw`$\mathrm{sen}\,x = \mathrm{sen}\,\alpha \iff x = \alpha + 2k\pi$ ou $x = \pi - \alpha + 2k\pi$; $\cos x = \cos\alpha \iff x = \pm\alpha + 2k\pi$; $\mathrm{tg}\,x = \mathrm{tg}\,\alpha \iff x = \alpha + k\pi$.` },
      { tipo: 'Teorema', nome: 'Lei dos cossenos', md: String.raw`$a^2 = b^2 + c^2 - 2bc\cos\hat A$.` },
      { tipo: 'Teorema', nome: 'Lei dos senos', md: String.raw`$\frac{a}{\mathrm{sen}\,\hat A} = \frac{b}{\mathrm{sen}\,\hat B} = \frac{c}{\mathrm{sen}\,\hat C} = 2R$.` },
    ],
    dicas: [
      String.raw`Para reduzir ao 1º quadrante: tire voltas inteiras, identifique o quadrante (sinal) e o ângulo de referência (valor).`,
      String.raw`Equação com $\mathrm{sen}^2$ e $\cos$ (ou vice-versa): troque usando a relação fundamental e caia numa equação do 2º grau.`,
      String.raw`Inequação: marque as fronteiras no círculo e leia o arco onde vale a desigualdade (acima/abaixo para seno, direita/esquerda para cosseno).`,
      String.raw`Para provar minimalidade de período, escolha um ponto onde a função atinge um valor "único por volta" (máximo, por exemplo).`,
      String.raw`$\mathrm{sen}\,x\cos x = \frac12\,\mathrm{sen}\,2x$ transforma produtos em funções de período menor.`,
    ],
    erros: [
      String.raw`Dividir por $\cos x$ ou $\mathrm{sen}\,x$ sem analisar o caso em que ele vale zero — perde soluções.`,
      String.raw`$\mathrm{sen}(a + b) \neq \mathrm{sen}\,a + \mathrm{sen}\,b$ e $\mathrm{sen}\,2x \ne 2\,\mathrm{sen}\,x$.`,
      String.raw`Esquecer a segunda solução por volta ($\pi - \alpha$ para seno; $-\alpha$ para cosseno) ou o termo $2k\pi$.`,
      String.raw`Achar que a imagem de $a\,\mathrm{sen}\,x + d$ é $[-a + d, a + d]$ mesmo com $a < 0$: use $|a|$.`,
    ],
  },
};
