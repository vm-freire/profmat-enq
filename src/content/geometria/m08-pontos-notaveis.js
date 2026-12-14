// Módulo 8 — Pontos notáveis do triângulo.

const FIG_CIRCUNCENTRO = `<svg viewBox="0 0 380 340" xmlns="http://www.w3.org/2000/svg">
  <circle cx="185" cy="169.2" r="153.6" fill="none" stroke="var(--accent)" stroke-width="1.8" stroke-dasharray="7 5"/>
  <polygon points="120,30 40,220 330,220" fill="none" stroke="currentColor" stroke-width="2.2"/>
  <line x1="185" y1="236" x2="185" y2="150" stroke="var(--accent-2)" stroke-width="1.8"/>
  <line x1="241" y1="107.3" x2="173" y2="182.5" stroke="var(--accent-2)" stroke-width="1.8"/>
  <line x1="64.3" y1="118.4" x2="200.8" y2="175.8" stroke="var(--accent-2)" stroke-width="1.8"/>
  <line x1="185" y1="169.2" x2="120" y2="30" stroke="var(--accent)" stroke-width="1.5"/>
  <line x1="185" y1="169.2" x2="40" y2="220" stroke="var(--accent)" stroke-width="1.5"/>
  <line x1="185" y1="169.2" x2="330" y2="220" stroke="var(--accent)" stroke-width="1.5"/>
  <path d="M 185 212 L 193 212 L 193 220" fill="none" stroke="currentColor" stroke-width="1.3"/>
  <circle cx="185" cy="169.2" r="4" fill="var(--accent)"/>
  <circle cx="185" cy="220" r="3" fill="currentColor"/><circle cx="225" cy="125" r="3" fill="currentColor"/><circle cx="80" cy="125" r="3" fill="currentColor"/>
  <text x="192" y="166" fill="var(--accent)" font-size="15">O</text>
  <text x="180" y="238" fill="currentColor" font-size="12">M</text>
  <text x="112" y="22" fill="currentColor" font-size="14">A</text>
  <text x="22" y="232" fill="currentColor" font-size="14">B</text>
  <text x="338" y="232" fill="currentColor" font-size="14">C</text>
  <text x="140" y="110" fill="var(--accent)" font-size="13">R</text>
  <text x="250" y="190" fill="var(--accent)" font-size="13">R</text>
  <text x="100" y="185" fill="var(--accent)" font-size="13">R</text>
</svg>`;

const FIG_INCENTRO = `<svg viewBox="0 0 370 240" xmlns="http://www.w3.org/2000/svg">
  <circle cx="146.5" cy="149.3" r="70.7" fill="none" stroke="var(--accent)" stroke-width="2"/>
  <polygon points="120,30 40,220 330,220" fill="none" stroke="currentColor" stroke-width="2.2"/>
  <line x1="120" y1="30" x2="146.5" y2="149.3" stroke="var(--accent-2)" stroke-width="1.6" stroke-dasharray="5 4"/>
  <line x1="40" y1="220" x2="146.5" y2="149.3" stroke="var(--accent-2)" stroke-width="1.6" stroke-dasharray="5 4"/>
  <line x1="330" y1="220" x2="146.5" y2="149.3" stroke="var(--accent-2)" stroke-width="1.6" stroke-dasharray="5 4"/>
  <line x1="146.5" y1="149.3" x2="146.5" y2="220" stroke="var(--accent)" stroke-width="1.6"/>
  <line x1="146.5" y1="149.3" x2="193.9" y2="96.9" stroke="var(--accent)" stroke-width="1.6"/>
  <line x1="146.5" y1="149.3" x2="81.3" y2="121.9" stroke="var(--accent)" stroke-width="1.6"/>
  <circle cx="146.5" cy="149.3" r="4" fill="var(--accent)"/>
  <circle cx="146.5" cy="220" r="3" fill="currentColor"/><circle cx="193.9" cy="96.9" r="3" fill="currentColor"/><circle cx="81.3" cy="121.9" r="3" fill="currentColor"/>
  <text x="153" y="146" fill="var(--accent)" font-size="15">I</text>
  <text x="150" y="186" fill="var(--accent)" font-size="13">r</text>
  <text x="112" y="22" fill="currentColor" font-size="14">A</text>
  <text x="22" y="232" fill="currentColor" font-size="14">B</text>
  <text x="336" y="232" fill="currentColor" font-size="14">C</text>
  <text x="140" y="236" fill="currentColor" font-size="12">T₁</text>
  <text x="200" y="92" fill="currentColor" font-size="12">T₂</text>
  <text x="60" y="118" fill="currentColor" font-size="12">T₃</text>
  <text x="70" y="80" fill="currentColor" font-size="12">p − a</text>
  <text x="80" y="214" fill="currentColor" font-size="12">p − b</text>
  <text x="240" y="214" fill="currentColor" font-size="12">p − c</text>
</svg>`;

const FIG_BARICENTRO = `<svg viewBox="0 0 370 240" xmlns="http://www.w3.org/2000/svg">
  <polygon points="120,30 40,220 330,220" fill="none" stroke="currentColor" stroke-width="2.2"/>
  <line x1="120" y1="30" x2="185" y2="220" stroke="var(--accent)" stroke-width="2"/>
  <line x1="40" y1="220" x2="225" y2="125" stroke="var(--accent-2)" stroke-width="2"/>
  <line x1="330" y1="220" x2="80" y2="125" stroke="var(--accent-2)" stroke-width="2"/>
  <circle cx="163.3" cy="156.7" r="4.5" fill="var(--accent)"/>
  <circle cx="185" cy="220" r="3" fill="currentColor"/><circle cx="225" cy="125" r="3" fill="currentColor"/><circle cx="80" cy="125" r="3" fill="currentColor"/>
  <text x="170" y="152" fill="var(--accent)" font-size="15">G</text>
  <text x="112" y="22" fill="currentColor" font-size="14">A</text>
  <text x="22" y="232" fill="currentColor" font-size="14">B</text>
  <text x="336" y="232" fill="currentColor" font-size="14">C</text>
  <text x="180" y="236" fill="currentColor" font-size="12">Mₐ</text>
  <text x="230" y="120" fill="currentColor" font-size="12">M_b</text>
  <text x="58" y="122" fill="currentColor" font-size="12">M_c</text>
  <text x="122" y="100" fill="var(--accent)" font-size="13">2k</text>
  <text x="178" y="195" fill="var(--accent)" font-size="13">k</text>
</svg>`;

const FIG_ANTICOMPLEMENTAR = `<svg viewBox="0 0 300 270" xmlns="http://www.w3.org/2000/svg">
  <polygon points="190,255 270,95 30,95" fill="none" stroke="var(--accent-2)" stroke-width="1.8" stroke-dasharray="6 4"/>
  <polygon points="150,95 110,175 230,175" fill="color-mix(in srgb, var(--accent) 10%, transparent)" stroke="currentColor" stroke-width="2.2"/>
  <line x1="150" y1="95" x2="150" y2="175" stroke="var(--accent)" stroke-width="1.8"/>
  <line x1="110" y1="175" x2="170" y2="115" stroke="var(--accent)" stroke-width="1.8"/>
  <line x1="230" y1="175" x2="134" y2="127" stroke="var(--accent)" stroke-width="1.8"/>
  <circle cx="150" cy="135" r="4" fill="var(--accent)"/>
  <text x="155" y="146" fill="var(--accent)" font-size="14">H</text>
  <text x="144" y="88" fill="currentColor" font-size="14">A</text>
  <text x="94" y="182" fill="currentColor" font-size="14">B</text>
  <text x="236" y="182" fill="currentColor" font-size="14">C</text>
  <text x="194" y="266" fill="var(--accent-2)" font-size="14">A'</text>
  <text x="272" y="90" fill="var(--accent-2)" font-size="14">B'</text>
  <text x="14" y="90" fill="var(--accent-2)" font-size="14">C'</text>
</svg>`;

const FIG_EULER = `<svg viewBox="0 0 370 240" xmlns="http://www.w3.org/2000/svg">
  <polygon points="120,30 40,220 330,220" fill="none" stroke="currentColor" stroke-width="2.2"/>
  <line x1="78" y1="107.3" x2="230.5" y2="195.5" stroke="var(--accent)" stroke-width="2.2"/>
  <line x1="120" y1="30" x2="120" y2="220" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="40" y1="220" x2="170.5" y2="75.7" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3"/>
  <circle cx="185" cy="169.2" r="4.5" fill="var(--accent-2)"/>
  <circle cx="163.3" cy="156.7" r="4.5" fill="var(--accent)"/>
  <circle cx="120" cy="131.6" r="4.5" fill="var(--accent-2)"/>
  <text x="188" y="186" fill="var(--accent-2)" font-size="14">O</text>
  <text x="162" y="146" fill="var(--accent)" font-size="14">G</text>
  <text x="100" y="128" fill="var(--accent-2)" font-size="14">H</text>
  <text x="112" y="22" fill="currentColor" font-size="14">A</text>
  <text x="22" y="232" fill="currentColor" font-size="14">B</text>
  <text x="336" y="232" fill="currentColor" font-size="14">C</text>
  <text x="236" y="200" fill="var(--accent)" font-size="12">reta de Euler</text>
</svg>`;

const FIG_BISSETRIZ = `<svg viewBox="0 0 370 250" xmlns="http://www.w3.org/2000/svg">
  <polygon points="120,30 40,220 330,220" fill="none" stroke="currentColor" stroke-width="2.2"/>
  <line x1="120" y1="30" x2="162.2" y2="220" stroke="var(--accent)" stroke-width="2.2"/>
  <path d="M 112.2 48.4 A 20 20 0 0 0 124.3 49.5" fill="none" stroke="var(--accent)" stroke-width="1.6"/>
  <path d="M 126.9 52.5 A 24 24 0 0 0 139.6 43.7" fill="none" stroke="var(--accent)" stroke-width="1.6"/>
  <circle cx="162.2" cy="220" r="3.5" fill="var(--accent)"/>
  <text x="112" y="22" fill="currentColor" font-size="14">A</text>
  <text x="22" y="232" fill="currentColor" font-size="14">B</text>
  <text x="336" y="232" fill="currentColor" font-size="14">C</text>
  <text x="157" y="238" fill="var(--accent)" font-size="14">D</text>
  <text x="58" y="120" fill="currentColor" font-size="14">c</text>
  <text x="236" y="118" fill="currentColor" font-size="14">b</text>
  <text x="92" y="214" fill="currentColor" font-size="13">m</text>
  <text x="240" y="214" fill="currentColor" font-size="13">n</text>
  <text x="96" y="70" fill="var(--accent)" font-size="12">α</text>
  <text x="138" y="70" fill="var(--accent)" font-size="12">α</text>
  <text x="120" y="248" fill="var(--accent)" font-size="13">m / n = c / b</text>
</svg>`;

export default {
  id: 'pontos-notaveis',
  titulo: 'Pontos notáveis do triângulo',
  nivel: 3,
  duracao: 55,
  resumo: 'Mediatrizes, bissetrizes, medianas e alturas: circuncentro, incentro, baricentro e ortocentro, reta de Euler e os teoremas das bissetrizes.',
  objetivos: [
    'Reconhecer cevianas: mediana, bissetriz e altura; e a mediatriz de um lado.',
    'Provar a concorrência das mediatrizes, bissetrizes, medianas e alturas.',
    'Calcular R, r, comprimentos tangentes e medianas.',
    'Demonstrar que o baricentro divide cada mediana na razão 2:1.',
    'Usar os teoremas da bissetriz interna e externa.',
    'Conhecer a reta de Euler e a relação OG : GH = 1 : 2.',
  ],
  secoes: [
    { tipo: 'texto', titulo: 'Quatro pontos famosos', md: String.raw`Todo triângulo, por mais "torto" que seja, esconde quatro pontos especiais. Cada um nasce de uma família de três retas que, por um pequeno milagre, **passam pelo mesmo ponto** (são *concorrentes*):

| Família de retas | Ponto de encontro | Propriedade |
|---|---|---|
| mediatrizes dos lados | **circuncentro** $O$ | equidista dos **vértices** |
| bissetrizes internas | **incentro** $I$ | equidista dos **lados** |
| medianas | **baricentro** $G$ | centro de massa; divide medianas em $2:1$ |
| alturas | **ortocentro** $H$ | — (mas tem uma linda relação com $O$ e $G$) |

O "milagre" da concorrência não é milagre: cada um tem uma prova curta e bonita. Vamos ver todas, começando pelo vocabulário.` },
    { tipo: 'definicao', titulo: 'Cevianas e mediatriz', md: String.raw`Uma **ceviana** é um segmento que liga um vértice a um ponto da reta do lado oposto. As três cevianas clássicas a partir do vértice $A$ do triângulo $ABC$:

- **Mediana**: liga $A$ ao **ponto médio** $M_a$ de $BC$.
- **Bissetriz interna**: divide o ângulo $\hat{A}$ em dois ângulos iguais e vai até $BC$.
- **Altura**: segmento de $A$ **perpendicular** à reta $BC$ (o pé pode cair fora do lado, se o triângulo for obtusângulo).

A **mediatriz** de $BC$ é a reta perpendicular a $BC$ pelo seu ponto médio. Ela **não** é ceviana (em geral não passa por $A$).

*Notação usual:* $a = BC$, $b = CA$, $c = AB$; $p = \frac{a+b+c}{2}$ é o semiperímetro e $S$ a área.` },
    { tipo: 'teorema', titulo: 'Mediatriz como lugar geométrico', md: String.raw`Um ponto $P$ está na mediatriz de $AB$ **se, e somente se**, $PA = PB$.`, prova: String.raw`Seja $M$ o ponto médio de $AB$.

**(⇒)** Se $P$ está na mediatriz, os triângulos $PMA$ e $PMB$ têm $PM$ comum, $MA = MB$ e ângulos retos em $M$. Por LAL são congruentes, logo $PA = PB$.

**(⇐)** Se $PA = PB$, o triângulo $PAB$ é isósceles e a mediana $PM$ é também altura (os triângulos $PMA$ e $PMB$ são congruentes por LLL, então os ângulos em $M$ são iguais e somam $180^\circ$: são retos). Logo $P$ está na perpendicular a $AB$ por $M$. (Se $P = M$, nada a provar.) $\blacksquare$` },
    { tipo: 'teorema', titulo: 'Circuncentro', md: String.raw`As três mediatrizes de um triângulo são concorrentes num ponto $O$, o **circuncentro**, que é o centro da única circunferência que passa pelos três vértices (circunferência **circunscrita**), de raio $R = OA = OB = OC$.

**Posição de $O$:**
- triângulo **acutângulo**: $O$ é interior;
- triângulo **retângulo**: $O$ é o **ponto médio da hipotenusa** ($R$ = metade da hipotenusa);
- triângulo **obtusângulo**: $O$ é exterior (do lado oposto ao ângulo obtuso).`, prova: String.raw`As mediatrizes de $AB$ e $BC$ não são paralelas (são perpendiculares a retas concorrentes), então se cortam num ponto $O$. Pelo lugar geométrico:
- $O$ na mediatriz de $AB$ ⇒ $OA = OB$;
- $O$ na mediatriz de $BC$ ⇒ $OB = OC$.

Logo $OA = OC$, e pela recíproca $O$ está também na mediatriz de $AC$. As três passam por $O$, e a circunferência de centro $O$ e raio $OA$ contém $A$, $B$ e $C$. $\blacksquare$

*Posição:* o ângulo $\hat{A}$ é inscrito e vê o arco $BC$; ele é reto exatamente quando $BC$ é diâmetro (então $O$ é o ponto médio de $BC$), agudo quando $O$ e $A$ estão do mesmo lado de $BC$ e obtuso quando estão em lados opostos.` },
    { tipo: 'figura', svg: FIG_CIRCUNCENTRO, legenda: 'As mediatrizes concorrem no circuncentro O, que equidista dos vértices: OA = OB = OC = R.' },
    { tipo: 'quiz', pergunta: String.raw`Um triângulo retângulo tem catetos $6$ e $8$. Quanto mede o raio da circunferência circunscrita?`, opcoes: ['$4$', '$5$', '$7$', '$10$'], correta: 1, explicacao: String.raw`A hipotenusa mede $10$ e, no triângulo retângulo, o circuncentro é o ponto médio da hipotenusa: $R = 5$.` },
    { tipo: 'teorema', titulo: 'Bissetriz como lugar geométrico', md: String.raw`Um ponto $P$ no interior do ângulo $X\hat{V}Y$ está na bissetriz desse ângulo **se, e somente se**, $P$ equidista dos lados $VX$ e $VY$.`, prova: String.raw`Sejam $E$ e $F$ os pés das perpendiculares de $P$ sobre $VX$ e $VY$.

**(⇒)** Se $P$ está na bissetriz, os triângulos retângulos $PEV$ e $PFV$ têm a hipotenusa $VP$ comum e $P\hat{V}E = P\hat{V}F$. Pelo caso LAA$_o$, são congruentes, logo $PE = PF$.

**(⇐)** Se $PE = PF$, os triângulos retângulos $PEV$ e $PFV$ têm hipotenusa comum e um cateto igual; pelo caso hipotenusa-cateto, são congruentes e $P\hat{V}E = P\hat{V}F$. $\blacksquare$` },
    { tipo: 'teorema', titulo: 'Incentro e raio inscrito', md: String.raw`As três bissetrizes internas concorrem num ponto $I$, o **incentro**, centro da circunferência **inscrita** (tangente aos três lados). Seu raio é
$$r = \frac{S}{p}.$$
Além disso, se a circunferência inscrita toca $BC$, $CA$, $AB$ em $T_1, T_2, T_3$, os **segmentos tangentes** valem
$$AT_2 = AT_3 = p - a,\qquad BT_1 = BT_3 = p - b,\qquad CT_1 = CT_2 = p - c.$$`, prova: String.raw`**Concorrência.** As bissetrizes de $\hat{B}$ e $\hat{C}$ se cortam num ponto $I$ interior. Pelo lugar geométrico, $I$ equidista de $AB$ e $BC$ (está na bissetriz de $\hat{B}$) e de $BC$ e $CA$ (bissetriz de $\hat{C}$). Logo equidista de $AB$ e $CA$, e pela recíproca está na bissetriz de $\hat{A}$. Essa distância comum $r$ é o raio de uma circunferência tangente aos três lados.

**$r = S/p$.** Divida o triângulo em três a partir de $I$: $S = S_{IBC} + S_{ICA} + S_{IAB} = \frac{a r}{2} + \frac{b r}{2} + \frac{c r}{2} = p\, r$.

**Tangentes.** De cada vértice saem duas tangentes iguais: chame-as $x$ (de $A$), $y$ (de $B$), $z$ (de $C$). Então $x + y = c$, $y + z = a$, $z + x = b$. Somando, $x + y + z = p$; logo $x = p - a$, $y = p - b$, $z = p - c$. $\blacksquare$` },
    { tipo: 'figura', svg: FIG_INCENTRO, legenda: 'As bissetrizes concorrem no incentro I; os raios até os pontos de tangência são perpendiculares aos lados, e os segmentos tangentes medem p − a, p − b, p − c.' },
    { tipo: 'exemplo', titulo: 'Exemplo 1 — o triângulo 13, 14, 15', md: String.raw`Num triângulo de lados $AB = 13$, $BC = 14$ e $CA = 15$, calcule a área $S$, o inraio $r$, os segmentos tangentes e o circunraio $R$.`, solucao: String.raw`**Passo 1 (área por Heron).** $p = \frac{13 + 14 + 15}{2} = 21$, e
$$S = \sqrt{21\cdot(21-14)(21-15)(21-13)} = \sqrt{21\cdot 7\cdot 6\cdot 8} = \sqrt{7056} = 84.$$

**Passo 2 (inraio).** $r = S/p = 84/21 = 4$.

**Passo 3 (tangentes).** Com $a = 14$, $b = 15$, $c = 13$: de $A$, $p - a = 7$; de $B$, $p - b = 6$; de $C$, $p - c = 8$. Conferindo: $AB = 7 + 6 = 13$ ✓, $BC = 6 + 8 = 14$ ✓, $CA = 7 + 8 = 15$ ✓.

**Passo 4 (circunraio).** Usando $R = \frac{abc}{4S}$ (que vem de $a = 2R\,\text{sen}\,\hat{A}$ e $S = \tfrac12 bc\,\text{sen}\,\hat{A}$):
$$R = \frac{13\cdot 14\cdot 15}{4 \cdot 84} = \frac{2730}{336} = \frac{65}{8}.$$` },
    { tipo: 'quiz', pergunta: String.raw`O incentro de um triângulo é o ponto que…`, opcoes: ['equidista dos três vértices', 'equidista das retas suporte dos três lados e está no interior do triângulo', 'divide as medianas na razão 2:1', 'é o encontro das alturas'], correta: 1, explicacao: String.raw`O incentro está nas três bissetrizes internas e, portanto, equidista dos três lados (a distância é o inraio $r$). Quem equidista dos vértices é o circuncentro.` },
    { tipo: 'teorema', titulo: 'Baricentro: a razão 2 : 1', md: String.raw`As três medianas de um triângulo concorrem num ponto $G$, o **baricentro**, que divide cada mediana na razão $2:1$ a partir do vértice:
$$AG = 2\,GM_a,\qquad BG = 2\,GM_b,\qquad CG = 2\,GM_c.$$
Em coordenadas, $G = \left(\frac{x_A + x_B + x_C}{3}, \frac{y_A + y_B + y_C}{3}\right)$.`, prova: String.raw`Sejam $BM_b$ e $CM_c$ duas medianas, que se cortam em $G$.

**Passo 1 (base média).** No triângulo $ABC$, o segmento $M_cM_b$ liga pontos médios de dois lados; pelo teorema da base média, $M_cM_b \parallel BC$ e $M_cM_b = \tfrac12 BC$.

**Passo 2 (outra base média).** Sejam $X$ e $Y$ os pontos médios de $GB$ e $GC$. No triângulo $GBC$, $XY \parallel BC$ e $XY = \tfrac12 BC$.

**Passo 3 (paralelogramo).** Então $M_cM_b$ e $XY$ são paralelos e iguais, logo $M_cM_bYX$ é um paralelogramo. Suas diagonais $M_bX$ e $M_cY$ se cortam ao meio — e elas se cortam em $G$. Daí $GM_b = GX = XB$, isto é, $BG = 2\,GM_b$. Do mesmo modo, $CG = 2\,GM_c$.

**Passo 4 (concorrência).** Repetindo com as medianas $AM_a$ e $BM_b$, o ponto de encontro também divide $BM_b$ na razão $2:1$ a partir de $B$. Mas só existe **um** ponto de $BM_b$ com essa propriedade: o próprio $G$. Logo a terceira mediana também passa por $G$. $\blacksquare$` },
    { tipo: 'figura', svg: FIG_BARICENTRO, legenda: 'As medianas concorrem no baricentro G, que fica a 2/3 de cada mediana a partir do vértice.' },
    { tipo: 'teorema', titulo: 'Comprimento da mediana', md: String.raw`A mediana relativa ao lado $a$ mede
$$m_a = \frac{1}{2}\sqrt{2b^2 + 2c^2 - a^2}.$$`, prova: String.raw`Seja $M$ o ponto médio de $BC$ e $\theta = A\hat{M}B$; então $A\hat{M}C = 180^\circ - \theta$ e $\cos(180^\circ - \theta) = -\cos\theta$. Lei dos cossenos nos triângulos $AMB$ e $AMC$ (com $BM = MC = a/2$):
$$c^2 = m_a^2 + \tfrac{a^2}{4} - a\,m_a\cos\theta,\qquad b^2 = m_a^2 + \tfrac{a^2}{4} + a\,m_a\cos\theta.$$
Somando, os cossenos se cancelam: $b^2 + c^2 = 2m_a^2 + \tfrac{a^2}{2}$, isto é, $4m_a^2 = 2b^2 + 2c^2 - a^2$. $\blacksquare$ (É o Teorema de Apolônio.)` },
    { tipo: 'exemplo', titulo: 'Exemplo 2 — mediana e baricentro', md: String.raw`Num triângulo de lados $a = 8$, $b = 7$ e $c = 9$, calcule a mediana $m_a$ e a distância $AG$.`, solucao: String.raw`**Passo 1.** $4m_a^2 = 2\cdot 49 + 2\cdot 81 - 64 = 98 + 162 - 64 = 196$, então $m_a^2 = 49$ e $m_a = 7$.

**Passo 2.** O baricentro está a $\tfrac23$ da mediana a partir do vértice: $AG = \tfrac23\cdot 7 = \tfrac{14}{3}$.` },
    { tipo: 'widget', widget: 'PontosNotaveis' },
    { tipo: 'teorema', titulo: 'Ortocentro (via triângulo anticomplementar)', md: String.raw`As três alturas de um triângulo (ou suas retas suporte) concorrem num ponto $H$, o **ortocentro**.
- acutângulo: $H$ é interior;
- retângulo: $H$ é o **vértice do ângulo reto**;
- obtusângulo: $H$ é exterior.`, prova: String.raw`**Ideia genial:** transformar alturas em mediatrizes de um triângulo maior.

Por cada vértice de $ABC$, trace a paralela ao lado oposto. Essas três retas formam um triângulo $A'B'C'$ (o **anticomplementar**), com $A'$ oposto a $A$ etc.

**Passo 1.** $ABCB'$ é paralelogramo ($AB' \parallel BC$ e $CB' \parallel AB$), logo $AB' = BC$. Também $AC'BC$ é paralelogramo ($AC' \parallel BC$ e $BC' \parallel AC$), logo $AC' = BC$. Assim $A$ é o **ponto médio** de $B'C'$.

**Passo 2.** A altura por $A$ é perpendicular a $BC$, logo também a $B'C'$ (que é paralela a $BC$). Ela passa pelo ponto médio $A$ de $B'C'$: é a **mediatriz** de $B'C'$.

**Passo 3.** Do mesmo modo, as alturas por $B$ e $C$ são as mediatrizes de $C'A'$ e $A'B'$. As mediatrizes de um triângulo concorrem (circuncentro de $A'B'C'$). Logo as alturas de $ABC$ concorrem. $\blacksquare$` },
    { tipo: 'figura', svg: FIG_ANTICOMPLEMENTAR, legenda: "As alturas de ABC são as mediatrizes do triângulo anticomplementar A'B'C'; por isso concorrem em H." },
    { tipo: 'atencao', md: String.raw`**Cuidado com a posição dos pontos:** $G$ e $I$ estão **sempre** dentro do triângulo. Já $O$ e $H$ podem estar fora (triângulo obtusângulo) ou sobre um lado/vértice (triângulo retângulo: $O$ no ponto médio da hipotenusa e $H$ no vértice do ângulo reto). Não confunda "incentro" (bissetrizes) com "circuncentro" (mediatrizes)!` },
    { tipo: 'teorema', titulo: 'Reta de Euler', md: String.raw`Em todo triângulo, o circuncentro $O$, o baricentro $G$ e o ortocentro $H$ são **colineares**, e
$$OG : GH = 1 : 2, \qquad \text{ou seja,}\quad \vec{OH} = 3\,\vec{OG} = \vec{OA} + \vec{OB} + \vec{OC}.$$
(Se o triângulo é equilátero, os três coincidem.) Também vale $AH = 2\cdot OM_a$, onde $M_a$ é o ponto médio de $BC$.`, prova: String.raw`Use vetores com origem no circuncentro: $\vec{a} = \vec{OA}$, $\vec{b} = \vec{OB}$, $\vec{c} = \vec{OC}$, com $|\vec a| = |\vec b| = |\vec c| = R$. Defina o ponto $H$ por $\vec{OH} = \vec a + \vec b + \vec c$.

**$H$ é o ortocentro.** $\vec{AH} = \vec{OH} - \vec a = \vec b + \vec c$ e $\vec{CB} = \vec b - \vec c$. Então
$$\vec{AH}\cdot\vec{CB} = (\vec b + \vec c)\cdot(\vec b - \vec c) = |\vec b|^2 - |\vec c|^2 = R^2 - R^2 = 0,$$
logo $AH \perp BC$: $H$ está na altura por $A$. Por simetria, também nas outras duas.

**Colinearidade.** O baricentro é $\vec{OG} = \frac{\vec a + \vec b + \vec c}{3} = \frac13\vec{OH}$. Logo $O$, $G$, $H$ estão alinhados e $OG = \tfrac13 OH$, $GH = \tfrac23 OH$: razão $1:2$.

**Bônus.** $\vec{AH} = \vec b + \vec c = 2\cdot\frac{\vec b + \vec c}{2} = 2\,\vec{OM_a}$, logo $AH = 2\,OM_a$. $\blacksquare$` },
    { tipo: 'figura', svg: FIG_EULER, legenda: 'O, G e H alinhados na reta de Euler, com GH = 2·OG.' },
    { tipo: 'quiz', pergunta: String.raw`Num triângulo não equilátero, a distância do circuncentro ao baricentro é $OG = 3$. Quanto mede $OH$?`, opcoes: ['$3$', '$6$', '$9$', '$4{,}5$'], correta: 2, explicacao: String.raw`$GH = 2\cdot OG = 6$, e como $G$ está entre $O$ e $H$, $OH = OG + GH = 9$ (ou: $OH = 3\,OG$).` },
    { tipo: 'teorema', titulo: 'Teorema da bissetriz interna', md: String.raw`Se $AD$ é a bissetriz interna do ângulo $\hat{A}$ do triângulo $ABC$, com $D \in BC$, então
$$\frac{BD}{DC} = \frac{AB}{AC} = \frac{c}{b}.$$
Consequência: $BD = \dfrac{ac}{b + c}$ e $DC = \dfrac{ab}{b + c}$.`, prova: String.raw`**Prova por paralela.** Pelo vértice $C$, trace a paralela a $AD$; ela corta o prolongamento de $BA$ (além de $A$) num ponto $E$.

**Passo 1 (ângulos).** Seja $\alpha = B\hat{A}D = D\hat{A}C$. Como $CE \parallel AD$:
- $A\hat{E}C = B\hat{A}D = \alpha$ (correspondentes);
- $A\hat{C}E = D\hat{A}C = \alpha$ (alternos internos).

**Passo 2 (isósceles).** O triângulo $ACE$ tem dois ângulos iguais a $\alpha$, logo $AE = AC = b$.

**Passo 3 (Tales).** No triângulo $BCE$, $AD \parallel EC$; pelo Teorema de Tales,
$$\frac{BD}{DC} = \frac{BA}{AE} = \frac{c}{b}. \qquad \blacksquare$$

**Prova alternativa por áreas.** $D$ equidista de $AB$ e $AC$ (está na bissetriz), digamos à distância $h'$. Então $\frac{S_{ABD}}{S_{ADC}} = \frac{c\,h'/2}{b\,h'/2} = \frac{c}{b}$. Por outro lado, os dois triângulos têm a mesma altura relativa a $BC$ (baixada de $A$), logo a razão das áreas também é $\frac{BD}{DC}$.` },
    { tipo: 'figura', svg: FIG_BISSETRIZ, legenda: 'A bissetriz interna divide o lado oposto na razão dos lados adjacentes: BD/DC = AB/AC.' },
    { tipo: 'widget', widget: 'BissetrizInterna' },
    { tipo: 'exemplo', titulo: 'Exemplo 3 — bissetriz interna e externa', md: String.raw`No triângulo $ABC$, $AB = 6$, $AC = 4$ e $BC = 5$.

(a) A bissetriz interna de $\hat{A}$ corta $BC$ em $D$. Calcule $BD$ e $DC$.

(b) A bissetriz externa de $\hat{A}$ corta a reta $BC$ em $E$. Calcule $EC$.`, solucao: String.raw`(a) $\frac{BD}{DC} = \frac{6}{4} = \frac32$ e $BD + DC = 5$. Então $BD = 5\cdot\frac{3}{5} = 3$ e $DC = 2$.

(b) **Teorema da bissetriz externa:** $\frac{EB}{EC} = \frac{AB}{AC} = \frac32$, com $E$ fora do segmento $BC$, do lado do **menor** lado adjacente ($AC < AB$, então $E$ fica além de $C$). Assim $EB = EC + 5$:
$$\frac{EC + 5}{EC} = \frac32 \Rightarrow 2EC + 10 = 3EC \Rightarrow EC = 10.$$
Curiosidade: $D$ e $E$ dividem $BC$ "harmonicamente" ($DB/DC = EB/EC$), e $D\hat{A}E = 90^\circ$ (bissetrizes interna e externa são perpendiculares).` },
    { tipo: 'teorema', titulo: 'Teorema da bissetriz externa', md: String.raw`Se $AB \neq AC$, a bissetriz do ângulo **externo** em $A$ corta a reta $BC$ num ponto $E$ (fora do segmento $BC$) tal que
$$\frac{EB}{EC} = \frac{AB}{AC}.$$`, prova: String.raw`Suponha $AB > AC$ (então $E$ fica além de $C$). Pelo vértice $C$ trace a paralela à bissetriz externa $AE$; ela corta o lado $AB$ num ponto $F$. Seja $\beta$ a metade do ângulo externo em $A$; a bissetriz externa forma ângulo $\beta$ com $AC$ e com o prolongamento de $BA$.
- $A\hat{F}C = \beta$ (correspondente ao ângulo entre $AE$ e o prolongamento de $BA$);
- $A\hat{C}F = \beta$ (alterno com o ângulo entre $AE$ e $AC$).

Logo o triângulo $AFC$ é isósceles: $AF = AC$. No triângulo $BAE$, como $FC \parallel AE$, Tales dá
$$\frac{EB}{EC} = \frac{AB}{AF} = \frac{AB}{AC}. \qquad \blacksquare$$` },
    { tipo: 'texto', titulo: 'Exincentros e o caso equilátero', md: String.raw`**Exincentros.** As bissetrizes **externas** de $\hat{B}$ e $\hat{C}$ e a bissetriz **interna** de $\hat{A}$ também são concorrentes (mesmo argumento de equidistância!). O ponto de encontro $I_a$ é o **exincentro** relativo a $A$: centro de uma circunferência tangente ao lado $BC$ e aos prolongamentos de $AB$ e $AC$. Seu raio é
$$r_a = \frac{S}{p - a}.$$
(Prova: $S = S_{I_aAB} + S_{I_aAC} - S_{I_aBC} = \tfrac{r_a}{2}(c + b - a) = r_a(p - a)$.) No triângulo $13, 14, 15$: $r_a = \frac{84}{21 - 14} = 12$.

**Caso equilátero.** No triângulo equilátero, cada mediana é também bissetriz, altura e (contida na) mediatriz — logo $O = G = I = H$. E vale a recíproca: se **dois** desses pontos coincidem, o triângulo é equilátero. Por exemplo, se $G = I$, a mediana $AM_a$ é bissetriz; pelo teorema da bissetriz, $\frac{BM_a}{M_aC} = \frac{c}{b}$, mas $BM_a = M_aC$, logo $b = c$. Repetindo para outro vértice, $a = b = c$.

**Para os curiosos:** a distância entre o circuncentro e o incentro satisfaz a **fórmula de Euler** $OI^2 = R^2 - 2Rr$. No triângulo $13, 14, 15$: $OI^2 = \frac{4225}{64} - 65 = \frac{65}{64}$. Uma consequência imediata é a **desigualdade de Euler** $R \geq 2r$.` },
    { tipo: 'exemplo', titulo: 'Exemplo 4 — nível ENQ: tudo no 13, 14, 15', md: String.raw`Considere $B = (0, 0)$, $C = (14, 0)$ e $A = (5, 12)$ (lados $13$, $14$, $15$). Determine $G$, $I$, $O$ e $H$ e verifique que $\vec{OH} = 3\,\vec{OG}$ e $AH = 2\,OM_a$.`, solucao: String.raw`**Baricentro:** $G = \left(\frac{5 + 0 + 14}{3}, \frac{12}{3}\right) = \left(\frac{19}{3}, 4\right)$.

**Incentro:** média ponderada pelos lados opostos, $I = \frac{a A + b B + c C}{a + b + c}$ com $a = 14$, $b = 15$, $c = 13$:
$I = \frac{14(5,12) + 15(0,0) + 13(14,0)}{42} = \frac{(252, 168)}{42} = (6, 4)$. A ordenada é $4 = r$ ✓.

**Circuncentro:** está na mediatriz $x = 7$ de $BC$. Impondo $OB = OA$: $49 + y^2 = 4 + (12 - y)^2 \Rightarrow 24y = 99 \Rightarrow y = \frac{33}{8}$. Então $O = \left(7, \frac{33}{8}\right)$ e $R^2 = 49 + \frac{1089}{64} = \frac{4225}{64}$, $R = \frac{65}{8}$ ✓.

**Ortocentro:** $H = A + B + C - 2O = (19 - 14,\ 12 - \tfrac{33}{4}) = \left(5, \frac{15}{4}\right)$. De fato, está na altura $x = 5$ por $A$.

**Verificações:** $\vec{OG} = \left(-\frac{2}{3}, -\frac{1}{8}\right)$ e $\vec{OH} = \left(-2, -\frac{3}{8}\right) = 3\,\vec{OG}$ ✓. $AH = 12 - \frac{15}{4} = \frac{33}{4}$ e $OM_a = \frac{33}{8}$ (distância de $O$ a $BC$), logo $AH = 2\,OM_a$ ✓.` },
    { tipo: 'dica', md: String.raw`**Qual ponto usar?**
- Falou em "equidistante dos vértices" ou circunferência **circunscrita** → mediatrizes, circuncentro, $R = \frac{abc}{4S}$.
- Falou em "equidistante dos lados" ou circunferência **inscrita** → bissetrizes, incentro, $r = \frac{S}{p}$, tangentes $p - a$.
- Falou em "medianas" ou "centro de massa" → baricentro, razão $2:1$, média das coordenadas.
- Falou em "alturas" → ortocentro; lembre do anticomplementar e da reta de Euler.
- Uma bissetriz cortando o lado oposto → **teorema da bissetriz**: $\frac{BD}{DC} = \frac{c}{b}$.` },
    { tipo: 'quiz', pergunta: String.raw`No triângulo $ABC$, $AB = 6$, $AC = 9$ e $BC = 10$. A bissetriz interna de $\hat{A}$ corta $BC$ em $D$. Quanto mede $BD$?`, opcoes: ['$4$', '$5$', '$6$', '$\\dfrac{20}{3}$'], correta: 0, explicacao: String.raw`$\frac{BD}{DC} = \frac{6}{9} = \frac23$ e $BD + DC = 10$; logo $BD = 10\cdot\frac{2}{5} = 4$.` },
  ],
  pontosChave: [
    { ideia: 'Mediatrizes concorrem no circuncentro, que equidista dos vértices (centro da circunscrita)', termos: ['mediatriz', 'circuncentro', 'vertices', 'circunscrita'] },
    { ideia: 'Bissetrizes concorrem no incentro, que equidista dos lados; r = S/p', termos: ['bissetriz', 'incentro', 'lados', 'inscrita', 's/p'] },
    { ideia: 'Medianas concorrem no baricentro, que divide cada mediana na razão 2:1', termos: ['mediana', 'baricentro', '2:1', 'dois tercos', '2/3'] },
    { ideia: 'Alturas concorrem no ortocentro (alturas = mediatrizes do triângulo anticomplementar)', termos: ['altura', 'ortocentro', 'anticomplementar'] },
    { ideia: 'Reta de Euler: O, G, H colineares com OG:GH = 1:2', termos: ['euler', 'colineares', 'og', 'gh', '1:2'] },
    { ideia: 'Teorema da bissetriz interna: BD/DC = AB/AC', termos: ['teorema da bissetriz', 'bd/dc', 'ab/ac', 'razao dos lados'] },
    { ideia: 'Segmentos tangentes à inscrita medem p − a, p − b, p − c', termos: ['p - a', 'semiperimetro', 'tangentes'] },
    { ideia: 'Posição de O e H depende do tipo (acutângulo, retângulo, obtusângulo); no retângulo O é o ponto médio da hipotenusa', termos: ['acutangulo', 'obtusangulo', 'ponto medio da hipotenusa', 'exterior'] },
  ],
  questoes: [
    { id: 'ge-pn-q01', tipo: 'mc', categoria: 'conceito', dificuldade: 1,
      enunciado: String.raw`O ponto de um triângulo que equidista dos três **vértices** é o:`,
      opcoes: ['baricentro', 'incentro', 'circuncentro', 'ortocentro', 'exincentro'], correta: 2,
      solucao: String.raw`Equidistar de $A$ e $B$ significa estar na mediatriz de $AB$; o ponto comum às três mediatrizes é o circuncentro.` },
    { id: 'ge-pn-q02', tipo: 'mc', categoria: 'conceito', dificuldade: 1,
      enunciado: String.raw`O centro da circunferência inscrita num triângulo é o encontro das:`,
      opcoes: ['medianas', 'alturas', 'mediatrizes', 'bissetrizes internas', 'bissetrizes externas'], correta: 3,
      solucao: String.raw`O centro da inscrita equidista dos lados, logo está nas bissetrizes internas: é o incentro.` },
    { id: 'ge-pn-q03', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`A mediana $AM$ de um triângulo mede $12$ cm. Qual a distância, em cm, do vértice $A$ ao baricentro $G$?`,
      resposta: 8, solucao: String.raw`$AG = \tfrac23 AM = \tfrac23\cdot 12 = 8$.` },
    { id: 'ge-pn-q04', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Calcule o raio da circunferência inscrita no triângulo retângulo de lados $3$, $4$ e $5$.`,
      resposta: 1, solucao: String.raw`$S = \frac{3\cdot 4}{2} = 6$ e $p = 6$, logo $r = S/p = 1$. (No triângulo retângulo também vale $r = \frac{b + c - a}{2} = \frac{3 + 4 - 5}{2} = 1$.)` },
    { id: 'ge-pn-q05', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Um triângulo retângulo tem catetos $9$ e $12$. Qual o raio da circunferência circunscrita?`,
      resposta: '15/2', solucao: String.raw`A hipotenusa mede $\sqrt{81 + 144} = 15$, e o circuncentro é seu ponto médio: $R = \frac{15}{2}$.` },
    { id: 'ge-pn-q06', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`No triângulo $ABC$, $AB = 6$, $AC = 9$ e $BC = 10$. A bissetriz interna de $\hat{A}$ corta $BC$ em $D$. Calcule $DC$.`,
      resposta: 6, solucao: String.raw`$\frac{BD}{DC} = \frac{6}{9}$, $BD + DC = 10$; logo $DC = 10\cdot\frac{9}{15} = 6$.` },
    { id: 'ge-pn-q07', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`O raio da circunferência inscrita no triângulo de lados $13$, $14$ e $15$ é:`,
      opcoes: ['$3$', '$4$', '$5$', '$\\dfrac{65}{8}$', '$6$'], correta: 1,
      solucao: String.raw`$p = 21$, $S = \sqrt{21\cdot 8\cdot 7\cdot 6} = 84$, $r = 84/21 = 4$.` },
    { id: 'ge-pn-q08', tipo: 'num', categoria: 'calculo', dificuldade: 3,
      enunciado: String.raw`Calcule o raio $R$ da circunferência circunscrita ao triângulo de lados $13$, $14$ e $15$ (responda como fração).`,
      resposta: '65/8', solucao: String.raw`$R = \frac{abc}{4S} = \frac{13\cdot 14\cdot 15}{4\cdot 84} = \frac{2730}{336} = \frac{65}{8}$.` },
    { id: 'ge-pn-q09', tipo: 'mc', categoria: 'conceito', dificuldade: 2,
      enunciado: String.raw`Num triângulo **obtusângulo**, quais pontos notáveis estão necessariamente **fora** do triângulo?`,
      opcoes: ['baricentro e incentro', 'circuncentro e ortocentro', 'apenas o baricentro', 'incentro e circuncentro', 'nenhum deles'], correta: 1,
      solucao: String.raw`$G$ e $I$ estão sempre no interior. No obtusângulo, $O$ fica do lado oposto ao ângulo obtuso (exterior) e as alturas relativas aos lados do ângulo obtuso caem fora, levando $H$ para fora também.` },
    { id: 'ge-pn-q10', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Num triângulo $ABC$ com $BC = 7$, $CA = 8$ e $AB = 9$, a circunferência inscrita toca $AB$ em $T$. Calcule $AT$.`,
      resposta: 5, solucao: String.raw`$p = 12$ e o segmento tangente a partir de $A$ mede $p - a = 12 - 7 = 5$.` },
    { id: 'ge-pn-q11', tipo: 'mc', categoria: 'calculo', dificuldade: 3,
      enunciado: String.raw`Num triângulo de lados $BC = 8$, $CA = 7$ e $AB = 9$, a mediana relativa ao lado $BC$ mede:`,
      opcoes: ['$6$', '$7$', '$8$', '$\\sqrt{57}$', '$\\sqrt{65}$'], correta: 1,
      solucao: String.raw`$4m_a^2 = 2b^2 + 2c^2 - a^2 = 98 + 162 - 64 = 196$, logo $m_a = 7$.` },
    { id: 'ge-pn-q12', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Num triângulo, a distância entre o circuncentro $O$ e o baricentro $G$ é $2$. Qual a distância entre $O$ e o ortocentro $H$?`,
      resposta: 6, solucao: String.raw`Reta de Euler: $OH = 3\,OG = 6$.` },
    { id: 'ge-pn-q13', tipo: 'mc', categoria: 'conceito', dificuldade: 1,
      enunciado: String.raw`Num triângulo retângulo em $A$, o ortocentro é:`,
      opcoes: ['o ponto médio da hipotenusa', 'o vértice $A$', 'o baricentro', 'exterior ao triângulo', 'o incentro'], correta: 1,
      solucao: String.raw`Os catetos $AB$ e $AC$ são alturas (cada um é perpendicular ao outro), e se encontram em $A$. Logo $H = A$.` },
    { id: 'ge-pn-q14', tipo: 'num', categoria: 'calculo', dificuldade: 3,
      enunciado: String.raw`No triângulo $ABC$, $AB = 6$, $AC = 4$ e $BC = 5$. A bissetriz do ângulo externo em $A$ corta a reta $BC$ no ponto $E$. Calcule $EC$.`,
      resposta: 10, solucao: String.raw`Bissetriz externa: $\frac{EB}{EC} = \frac{AB}{AC} = \frac32$, com $E$ além de $C$. Então $\frac{EC + 5}{EC} = \frac32 \Rightarrow EC = 10$.` },
    { id: 'ge-pn-q15', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Os vértices de um triângulo são $A = (1, 2)$, $B = (5, -1)$ e $C = (3, 8)$. O baricentro é:`,
      opcoes: ['$(3, 3)$', '$(4, 4{,}5)$', '$(3, 4{,}5)$', '$(9, 9)$', '$(2, 3)$'], correta: 0,
      solucao: String.raw`$G = \left(\frac{1 + 5 + 3}{3}, \frac{2 - 1 + 8}{3}\right) = (3, 3)$.` },
    { id: 'ge-pn-q16', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.25,
      enunciado: String.raw`Prove que as três medianas de um triângulo são concorrentes e que o ponto comum $G$ divide cada uma delas na razão $2:1$ a partir do vértice.`,
      solucao: String.raw`Sejam $M_b$ e $M_c$ os pontos médios de $AC$ e $AB$, e $G = BM_b \cap CM_c$. Pela base média em $ABC$, $M_cM_b \parallel BC$ e $M_cM_b = \frac{BC}{2}$. Sejam $X$, $Y$ os pontos médios de $GB$ e $GC$; pela base média em $GBC$, $XY \parallel BC$ e $XY = \frac{BC}{2}$. Logo $M_cM_bYX$ é paralelogramo, cujas diagonais $XM_b$ e $YM_c$ se cortam ao meio em $G$: $GM_b = GX = XB$ e $GM_c = GY = YC$. Portanto $BG = 2GM_b$ e $CG = 2GM_c$.

Aplicando o mesmo argumento às medianas $AM_a$ e $BM_b$, o ponto de encontro divide $BM_b$ na razão $2:1$ a partir de $B$. Como há um único ponto em $BM_b$ com essa propriedade, ele é $G$; logo $AM_a$ passa por $G$ e $AG = 2GM_a$. $\blacksquare$`,
      rubrica: ['0,25: usa a base média em ABC', '0,25: usa a base média em GBC', '0,25: identifica o paralelogramo e a bissecção das diagonais', '0,25: conclui a razão 2:1', '0,25: argumenta a concorrência da terceira mediana pela unicidade'] },
    { id: 'ge-pn-q17', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
      enunciado: String.raw`Prove que as retas suporte das três alturas de um triângulo $ABC$ são concorrentes. (Sugestão: considere o triângulo formado pelas paralelas aos lados traçadas pelos vértices opostos.)`,
      solucao: String.raw`Pelas retas paralelas a $BC$ por $A$, a $CA$ por $B$ e a $AB$ por $C$ obtemos o triângulo $A'B'C'$. Como $ABCB'$ é paralelogramo, $AB' = BC$; como $AC'BC$ é paralelogramo, $AC' = BC$. Logo $A$ é ponto médio de $B'C'$. A altura por $A$ é perpendicular a $BC \parallel B'C'$ e passa por $A$: é a mediatriz de $B'C'$. Analogamente, as alturas por $B$ e $C$ são as mediatrizes de $C'A'$ e $A'B'$. Como as mediatrizes de um triângulo concorrem (no seu circuncentro, ponto equidistante dos três vértices), as alturas de $ABC$ concorrem. $\blacksquare$`,
      rubrica: ['0,25: constrói o triângulo anticomplementar', '0,35: prova que A é ponto médio de B\'C\' (paralelogramos)', '0,3: identifica a altura como mediatriz', '0,35: usa a concorrência das mediatrizes (com justificativa)'] },
    { id: 'ge-pn-q18', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.25,
      enunciado: String.raw`Seja $AD$ a bissetriz interna do ângulo $\hat{A}$ de um triângulo $ABC$, com $D$ em $BC$.`,
      itens: [
        { enunciado: String.raw`(a) Prove que $\frac{BD}{DC} = \frac{AB}{AC}$.`, valor: 0.75,
          solucao: String.raw`Trace por $C$ a paralela a $AD$, cortando o prolongamento de $BA$ em $E$. Então $A\hat{E}C = B\hat{A}D$ (correspondentes) e $A\hat{C}E = D\hat{A}C$ (alternos). Como $B\hat{A}D = D\hat{A}C$, o triângulo $ACE$ é isósceles com $AE = AC$. Por Tales no triângulo $BCE$ (com $AD \parallel EC$): $\frac{BD}{DC} = \frac{BA}{AE} = \frac{AB}{AC}$.` },
        { enunciado: String.raw`(b) Se $AB = 12$, $AC = 8$ e $BC = 15$, calcule $BD$.`, valor: 0.5,
          solucao: String.raw`$\frac{BD}{DC} = \frac{12}{8} = \frac32$ e $BD + DC = 15$, logo $BD = 15\cdot\frac35 = 9$.` },
      ],
      solucao: String.raw`Paralela auxiliar gera um triângulo isósceles; Tales fecha a prova.`,
      rubrica: ['(a) 0,25: constrói a paralela auxiliar', '(a) 0,25: prova AE = AC (isósceles)', '(a) 0,25: aplica Tales corretamente', '(b) 0,5: BD = 9'] },
    { id: 'ge-pn-q19', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.25,
      enunciado: String.raw`Seja $ABC$ um triângulo de lados $a$, $b$, $c$, semiperímetro $p$, área $S$, e seja $r$ o raio da circunferência inscrita.`,
      itens: [
        { enunciado: String.raw`(a) Prove que $S = p\,r$.`, valor: 0.4,
          solucao: String.raw`O incentro $I$ dista $r$ de cada lado. Decompondo, $S = S_{IBC} + S_{ICA} + S_{IAB} = \frac{ar}{2} + \frac{br}{2} + \frac{cr}{2} = pr$.` },
        { enunciado: String.raw`(b) Prove que o segmento tangente à circunferência inscrita a partir de $A$ mede $p - a$.`, valor: 0.45,
          solucao: String.raw`Tangentes de um ponto exterior são iguais: sejam $x, y, z$ as tangentes a partir de $A, B, C$. Então $x + y = c$, $y + z = a$, $z + x = b$; somando, $x + y + z = p$, e $x = p - (y + z) = p - a$.` },
        { enunciado: String.raw`(c) Para o triângulo de lados $13$, $14$, $15$, calcule $r$.`, valor: 0.4,
          solucao: String.raw`$p = 21$, $S = \sqrt{21\cdot 7\cdot 6\cdot 8} = 84$, $r = 4$.` },
      ],
      solucao: String.raw`Decomposição de áreas pelo incentro e igualdade dos segmentos tangentes.`,
      rubrica: ['(a) 0,4: decomposição em três triângulos com altura r', '(b) 0,2: usa tangentes iguais', '(b) 0,25: resolve o sistema', '(c) 0,2: área 84 por Heron', '(c) 0,2: r = 4'] },
    { id: 'ge-pn-q20', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
      enunciado: String.raw`Seja $O$ o circuncentro do triângulo $ABC$ e defina o ponto $H$ por $\vec{OH} = \vec{OA} + \vec{OB} + \vec{OC}$.`,
      itens: [
        { enunciado: String.raw`(a) Prove que $H$ é o ortocentro de $ABC$.`, valor: 0.75,
          solucao: String.raw`Com $\vec a = \vec{OA}$ etc., $|\vec a| = |\vec b| = |\vec c| = R$. Então $\vec{AH} = \vec b + \vec c$ e $\vec{AH}\cdot\vec{CB} = (\vec b + \vec c)\cdot(\vec b - \vec c) = |\vec b|^2 - |\vec c|^2 = 0$. Logo $AH \perp BC$, ou seja, $H$ pertence à altura por $A$ (se $H = A$, vale trivialmente). Analogamente para $B$ e $C$, então $H$ é o ortocentro.` },
        { enunciado: String.raw`(b) Prove que $O$, $G$ e $H$ são colineares, com $OG : GH = 1 : 2$.`, valor: 0.5,
          solucao: String.raw`$\vec{OG} = \frac{\vec a + \vec b + \vec c}{3} = \frac13\vec{OH}$. Logo $G$ está no segmento $OH$ com $OG = \frac13 OH$ e $GH = \frac23 OH$.` },
      ],
      solucao: String.raw`O ponto-chave é que $|\vec b|^2 - |\vec c|^2 = 0$ por serem raios da circunscrita.`,
      rubrica: ['(a) 0,25: escreve AH = b + c', '(a) 0,3: produto escalar nulo usando |b| = |c|', '(a) 0,2: conclui para os três vértices', '(b) 0,25: escreve OG = (a+b+c)/3', '(b) 0,25: conclui a colinearidade e a razão'] },
    { id: 'ge-pn-q21', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.0,
      enunciado: String.raw`Prove que, se o baricentro e o incentro de um triângulo coincidem, então o triângulo é equilátero.`,
      solucao: String.raw`Se $G = I$, a reta $AG$ é ao mesmo tempo mediana e bissetriz por $A$; portanto ela corta $BC$ no ponto médio $M_a$. Pelo teorema da bissetriz interna, $\frac{BM_a}{M_aC} = \frac{AB}{AC}$. Como $BM_a = M_aC$, segue $AB = AC$. O mesmo raciocínio no vértice $B$ dá $BA = BC$. Logo $AB = BC = CA$. $\blacksquare$`,
      rubrica: ['0,3: observa que a mediana por A é bissetriz', '0,4: aplica o teorema da bissetriz e conclui AB = AC', '0,3: repete para outro vértice e conclui'] },
  ],
  ficha: {
    definicoes: [
      { nome: 'Ceviana', md: String.raw`Segmento de um vértice a um ponto da reta do lado oposto (mediana, bissetriz, altura).` },
      { nome: 'Mediatriz', md: String.raw`Perpendicular a um lado pelo seu ponto médio; lugar dos pontos equidistantes dos extremos.` },
      { nome: 'Circuncentro $O$', md: String.raw`Encontro das mediatrizes; $OA = OB = OC = R$.` },
      { nome: 'Incentro $I$', md: String.raw`Encontro das bissetrizes internas; equidista dos lados (distância $r$).` },
      { nome: 'Baricentro $G$', md: String.raw`Encontro das medianas; $G = \frac{A + B + C}{3}$.` },
      { nome: 'Ortocentro $H$', md: String.raw`Encontro das (retas suporte das) alturas.` },
      { nome: 'Exincentro $I_a$', md: String.raw`Encontro da bissetriz interna de $\hat A$ com as externas de $\hat B$, $\hat C$; raio $r_a = \frac{S}{p-a}$.` },
    ],
    resultados: [
      { tipo: 'Propriedade', nome: 'Lugares geométricos', md: String.raw`Mediatriz: $PA = PB$. Bissetriz: $P$ equidista dos lados do ângulo.` },
      { tipo: 'Teorema', nome: 'Posição de O', md: String.raw`Interior (acutângulo), ponto médio da hipotenusa (retângulo), exterior (obtusângulo).` },
      { tipo: 'Fórmula', nome: 'Raios', md: String.raw`$r = \dfrac{S}{p}$, $\quad R = \dfrac{abc}{4S}$, $\quad r_a = \dfrac{S}{p - a}$.` },
      { tipo: 'Propriedade', nome: 'Segmentos tangentes', md: String.raw`A partir de $A$, $B$, $C$: $p - a$, $p - b$, $p - c$.` },
      { tipo: 'Teorema', nome: 'Baricentro', md: String.raw`$AG = 2\,GM_a = \tfrac23 m_a$ (idem para as outras medianas).` },
      { tipo: 'Fórmula', nome: 'Mediana (Apolônio)', md: String.raw`$m_a^2 = \dfrac{2b^2 + 2c^2 - a^2}{4}$.` },
      { tipo: 'Teorema', nome: 'Ortocentro', md: String.raw`Alturas de $ABC$ = mediatrizes do anticomplementar; no triângulo retângulo, $H$ é o vértice do ângulo reto.` },
      { tipo: 'Teorema', nome: 'Reta de Euler', md: String.raw`$O, G, H$ colineares; $\vec{OH} = \vec{OA} + \vec{OB} + \vec{OC} = 3\vec{OG}$; $AH = 2\,OM_a$.` },
      { tipo: 'Teorema', nome: 'Bissetriz interna', md: String.raw`$\dfrac{BD}{DC} = \dfrac{c}{b}$, $\ BD = \dfrac{ac}{b + c}$.` },
      { tipo: 'Teorema', nome: 'Bissetriz externa', md: String.raw`$\dfrac{EB}{EC} = \dfrac{c}{b}$, com $E$ fora de $BC$ (do lado do menor lado adjacente).` },
      { tipo: 'Proposição', nome: 'Equilátero', md: String.raw`$O = G = I = H$; se dois deles coincidem, o triângulo é equilátero.` },
      { tipo: 'Fórmula', nome: 'Euler (distância OI)', md: String.raw`$OI^2 = R^2 - 2Rr$, logo $R \ge 2r$.` },
    ],
    dicas: [
      String.raw`Inscrita ⇒ $r = S/p$ e tangentes $p - a$; circunscrita ⇒ $R = abc/(4S)$ ou lei dos senos $a = 2R\,\text{sen}\,\hat A$.`,
      String.raw`Triângulo retângulo: $R$ = metade da hipotenusa; $r = \frac{b + c - a}{2}$.`,
      String.raw`Baricentro em coordenadas: média dos vértices.`,
      String.raw`Para provar concorrência, use lugares geométricos (equidistância) ou transforme em outra concorrência já conhecida.`,
      String.raw`Bissetriz cortando o lado oposto: escreva logo $BD/DC = c/b$.`,
    ],
    erros: [
      String.raw`Confundir incentro (bissetrizes, equidista dos lados) com circuncentro (mediatrizes, equidista dos vértices).`,
      String.raw`Achar que $O$ e $H$ estão sempre dentro do triângulo.`,
      String.raw`Inverter a razão do baricentro: é $AG = 2GM$, não $GM = 2AG$.`,
      String.raw`Na bissetriz, trocar a razão: $BD/DC = AB/AC$ (cada segmento com o lado **adjacente** a ele).`,
    ],
  },
};
