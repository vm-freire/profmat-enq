// Módulo 7 — Círculo: ângulos, tangência, quadriláteros inscritíveis e potência de ponto.

const FIG_ELEMENTOS = `<svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg">
  <circle cx="170" cy="130" r="95" fill="none" stroke="currentColor" stroke-width="2"/>
  <path d="M 122.5 212.3 A 95 95 0 0 0 217.5 212.3" fill="none" stroke="var(--accent)" stroke-width="5" stroke-linecap="round"/>
  <line x1="75" y1="130" x2="265" y2="130" stroke="var(--accent-2)" stroke-width="2"/>
  <line x1="170" y1="130" x2="170" y2="35" stroke="currentColor" stroke-width="2" stroke-dasharray="6 4"/>
  <line x1="122.5" y1="212.3" x2="217.5" y2="212.3" stroke="currentColor" stroke-width="2"/>
  <line x1="182.2" y1="7.8" x2="292.2" y2="117.8" stroke="var(--accent)" stroke-width="2"/>
  <line x1="75.5" y1="192" x2="102.4" y2="39.4" stroke="currentColor" stroke-width="2"/>
  <line x1="335" y1="25" x2="335" y2="235" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3 4"/>
  <circle cx="170" cy="130" r="3.5" fill="currentColor"/>
  <circle cx="237.2" cy="62.8" r="3.5" fill="var(--accent)"/>
  <circle cx="80.7" cy="162.5" r="3" fill="currentColor"/><circle cx="97.2" cy="68.9" r="3" fill="currentColor"/>
  <text x="176" y="146" fill="currentColor" font-size="14">O</text>
  <text x="176" y="85" fill="currentColor" font-size="13">raio</text>
  <text x="58" y="126" fill="currentColor" font-size="14">A</text><text x="270" y="126" fill="currentColor" font-size="14">B</text>
  <text x="200" y="124" fill="var(--accent-2)" font-size="12">diâmetro AB</text>
  <text x="140" y="205" fill="currentColor" font-size="12">corda CD</text>
  <text x="106" y="230" fill="currentColor" font-size="14">C</text><text x="222" y="230" fill="currentColor" font-size="14">D</text>
  <text x="150" y="246" fill="var(--accent)" font-size="12">arco CD</text>
  <text x="244" y="58" fill="var(--accent)" font-size="14">T</text>
  <text x="262" y="78" fill="var(--accent)" font-size="12">tangente</text>
  <text x="22" y="210" fill="currentColor" font-size="12">secante</text>
  <text x="300" y="20" fill="currentColor" font-size="12">exterior</text>
</svg>`;

const FIG_TANGENTES = `<svg viewBox="0 0 380 260" xmlns="http://www.w3.org/2000/svg">
  <circle cx="130" cy="130" r="70" fill="none" stroke="currentColor" stroke-width="2"/>
  <line x1="330" y1="130" x2="154.5" y2="64.4" stroke="var(--accent)" stroke-width="2.5"/>
  <line x1="330" y1="130" x2="154.5" y2="195.6" stroke="var(--accent)" stroke-width="2.5"/>
  <line x1="130" y1="130" x2="154.5" y2="64.4" stroke="currentColor" stroke-width="2"/>
  <line x1="130" y1="130" x2="154.5" y2="195.6" stroke="currentColor" stroke-width="2"/>
  <line x1="130" y1="130" x2="330" y2="130" stroke="var(--accent-2)" stroke-width="1.8" stroke-dasharray="6 4"/>
  <path d="M 150.8 74.2 L 160.6 77.9 L 164.3 68.1" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <path d="M 150.8 185.8 L 160.6 182.1 L 164.3 191.9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <circle cx="130" cy="130" r="3.5" fill="currentColor"/><circle cx="330" cy="130" r="3.5" fill="currentColor"/>
  <text x="112" y="126" fill="currentColor" font-size="14">O</text>
  <text x="338" y="135" fill="currentColor" font-size="14">P</text>
  <text x="148" y="55" fill="currentColor" font-size="14">T</text>
  <text x="148" y="214" fill="currentColor" font-size="14">T'</text>
  <text x="128" y="96" fill="currentColor" font-size="13">r</text>
  <text x="128" y="172" fill="currentColor" font-size="13">r</text>
  <text x="240" y="88" fill="var(--accent)" font-size="13">PT</text>
  <text x="240" y="184" fill="var(--accent)" font-size="13">PT'</text>
</svg>`;

const FIG_INSCRITO = `<svg viewBox="0 0 320 250" xmlns="http://www.w3.org/2000/svg">
  <circle cx="150" cy="130" r="100" fill="none" stroke="currentColor" stroke-width="2"/>
  <path d="M 73.4 194.3 A 100 100 0 0 0 226.6 194.3" fill="none" stroke="var(--accent)" stroke-width="5" stroke-linecap="round"/>
  <line x1="150" y1="130" x2="73.4" y2="194.3" stroke="var(--accent-2)" stroke-width="2"/>
  <line x1="150" y1="130" x2="226.6" y2="194.3" stroke="var(--accent-2)" stroke-width="2"/>
  <line x1="115.8" y1="36" x2="73.4" y2="194.3" stroke="currentColor" stroke-width="2"/>
  <line x1="115.8" y1="36" x2="226.6" y2="194.3" stroke="currentColor" stroke-width="2"/>
  <path d="M 134.1 145.3 A 20 20 0 0 0 165.3 142.9" fill="none" stroke="var(--accent-2)" stroke-width="2"/>
  <path d="M 112.7 54.3 A 18 18 0 0 0 126.1 50.7" fill="none" stroke="currentColor" stroke-width="2"/>
  <circle cx="150" cy="130" r="3.5" fill="currentColor"/>
  <text x="144" y="122" fill="currentColor" font-size="14">O</text>
  <text x="105" y="28" fill="currentColor" font-size="14">P</text>
  <text x="56" y="206" fill="currentColor" font-size="14">A</text>
  <text x="232" y="206" fill="currentColor" font-size="14">B</text>
  <text x="138" y="170" fill="var(--accent-2)" font-size="13">2α</text>
  <text x="114" y="74" fill="currentColor" font-size="13">α</text>
  <text x="170" y="244" fill="var(--accent)" font-size="13">arco AB</text>
</svg>`;

const FIG_EXCENTRICOS = `<svg viewBox="0 0 460 240" xmlns="http://www.w3.org/2000/svg">
  <circle cx="110" cy="120" r="80" fill="none" stroke="currentColor" stroke-width="2"/>
  <line x1="34.8" y1="92.6" x2="185.2" y2="147.4" stroke="currentColor" stroke-width="2"/>
  <line x1="150" y1="50.7" x2="82.6" y2="195.2" stroke="currentColor" stroke-width="2"/>
  <path d="M 34.8 92.6 A 80 80 0 0 1 150 50.7" fill="none" stroke="var(--accent)" stroke-width="5" stroke-linecap="round"/>
  <path d="M 185.2 147.4 A 80 80 0 0 1 82.6 195.2" fill="none" stroke="var(--accent-2)" stroke-width="5" stroke-linecap="round"/>
  <circle cx="116.6" cy="122.4" r="3.5" fill="currentColor"/>
  <text x="96" y="118" fill="currentColor" font-size="14">P</text>
  <text x="18" y="90" fill="currentColor" font-size="14">A</text><text x="154" y="44" fill="currentColor" font-size="14">B</text>
  <text x="190" y="156" fill="currentColor" font-size="14">C</text><text x="70" y="214" fill="currentColor" font-size="14">D</text>
  <text x="40" y="232" fill="currentColor" font-size="12">vértice interior</text>
  <circle cx="370" cy="120" r="70" fill="none" stroke="currentColor" stroke-width="2"/>
  <line x1="230" y1="120" x2="418.5" y2="69.5" stroke="currentColor" stroke-width="2"/>
  <line x1="230" y1="120" x2="418.5" y2="170.5" stroke="currentColor" stroke-width="2"/>
  <path d="M 302.8 100.5 A 70 70 0 0 0 302.8 139.5" fill="none" stroke="var(--accent-2)" stroke-width="5" stroke-linecap="round"/>
  <path d="M 418.5 69.5 A 70 70 0 0 1 418.5 170.5" fill="none" stroke="var(--accent)" stroke-width="5" stroke-linecap="round"/>
  <circle cx="230" cy="120" r="3.5" fill="currentColor"/>
  <text x="212" y="125" fill="currentColor" font-size="14">P</text>
  <text x="296" y="94" fill="currentColor" font-size="14">A</text><text x="420" y="62" fill="currentColor" font-size="14">B</text>
  <text x="296" y="158" fill="currentColor" font-size="14">C</text><text x="420" y="188" fill="currentColor" font-size="14">D</text>
  <text x="300" y="232" fill="currentColor" font-size="12">vértice exterior</text>
</svg>`;

const FIG_INSCRITIVEL = `<svg viewBox="0 0 300 240" xmlns="http://www.w3.org/2000/svg">
  <circle cx="150" cy="125" r="95" fill="none" stroke="currentColor" stroke-width="2"/>
  <polygon points="60.7,92.5 182.5,35.7 243.6,108.5 102.5,207.3" fill="color-mix(in srgb, var(--accent) 12%, transparent)" stroke="var(--accent)" stroke-width="2.5"/>
  <line x1="60.7" y1="92.5" x2="243.6" y2="108.5" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 4"/>
  <text x="42" y="90" fill="currentColor" font-size="14">A</text>
  <text x="184" y="28" fill="currentColor" font-size="14">B</text>
  <text x="250" y="112" fill="currentColor" font-size="14">C</text>
  <text x="92" y="226" fill="currentColor" font-size="14">D</text>
  <text x="74" y="104" fill="var(--accent)" font-size="13">α</text>
  <text x="196" y="128" fill="var(--accent)" font-size="13">180° − α</text>
</svg>`;

const FIG_POTENCIA = `<svg viewBox="0 0 440 250" xmlns="http://www.w3.org/2000/svg">
  <circle cx="110" cy="130" r="80" fill="none" stroke="currentColor" stroke-width="2"/>
  <line x1="33.5" y1="106.7" x2="183.6" y2="161.3" stroke="var(--accent)" stroke-width="2.5"/>
  <line x1="159.1" y1="66.8" x2="93.2" y2="208.2" stroke="var(--accent-2)" stroke-width="2.5"/>
  <circle cx="125" cy="140" r="3.5" fill="currentColor"/>
  <text x="106" y="134" fill="currentColor" font-size="14">P</text>
  <text x="16" y="104" fill="currentColor" font-size="14">A</text><text x="188" y="170" fill="currentColor" font-size="14">B</text>
  <text x="162" y="60" fill="currentColor" font-size="14">C</text><text x="80" y="226" fill="currentColor" font-size="14">D</text>
  <text x="30" y="242" fill="currentColor" font-size="12">PA · PB = PC · PD</text>
  <circle cx="350" cy="130" r="65" fill="none" stroke="currentColor" stroke-width="2"/>
  <line x1="220" y1="130" x2="317.5" y2="73.7" stroke="var(--accent-2)" stroke-width="2.5"/>
  <line x1="220" y1="130" x2="402.2" y2="168.7" stroke="var(--accent)" stroke-width="2.5"/>
  <line x1="350" y1="130" x2="317.5" y2="73.7" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 3"/>
  <circle cx="220" cy="130" r="3.5" fill="currentColor"/><circle cx="350" cy="130" r="3" fill="currentColor"/>
  <text x="202" y="135" fill="currentColor" font-size="14">P</text>
  <text x="310" y="64" fill="currentColor" font-size="14">T</text>
  <text x="280" y="162" fill="currentColor" font-size="14">A</text><text x="404" y="186" fill="currentColor" font-size="14">B</text>
  <text x="354" y="126" fill="currentColor" font-size="13">O</text>
  <text x="270" y="242" fill="currentColor" font-size="12">PT² = PA · PB</text>
</svg>`;

const FIG_Q_CORDAS = `<svg viewBox="0 0 240 220" xmlns="http://www.w3.org/2000/svg">
  <circle cx="110" cy="110" r="80" fill="none" stroke="currentColor" stroke-width="2"/>
  <line x1="33.5" y1="86.7" x2="183.6" y2="141.3" stroke="var(--accent)" stroke-width="2.5"/>
  <line x1="159.1" y1="46.8" x2="93.2" y2="188.2" stroke="var(--accent-2)" stroke-width="2.5"/>
  <circle cx="125" cy="120" r="3.5" fill="currentColor"/>
  <text x="106" y="114" fill="currentColor" font-size="14">P</text>
  <text x="16" y="84" fill="currentColor" font-size="14">A</text><text x="188" y="150" fill="currentColor" font-size="14">B</text>
  <text x="162" y="40" fill="currentColor" font-size="14">C</text><text x="80" y="206" fill="currentColor" font-size="14">D</text>
</svg>`;

export default {
  id: 'circulo',
  titulo: 'Círculo: ângulos, tangência e potência de ponto',
  nivel: 3,
  duracao: 60,
  resumo: 'Elementos do círculo, tangentes, ângulos central, inscrito e excêntricos, quadriláteros inscritíveis e circunscritíveis, potência de ponto e comprimento da circunferência.',
  objetivos: [
    'Reconhecer corda, diâmetro, arco, reta secante e tangente.',
    'Demonstrar que a tangente é perpendicular ao raio e que os segmentos tangentes por um ponto são iguais.',
    'Relacionar ângulo inscrito e ângulo central (com a prova nos três casos).',
    'Calcular ângulos com vértice dentro, fora ou sobre a circunferência.',
    'Caracterizar quadriláteros inscritíveis e circunscritíveis (Pitot).',
    'Usar a potência de ponto em cordas, secantes e tangentes.',
  ],
  secoes: [
    { tipo: 'texto', titulo: 'Por onde começar', md: String.raw`Pegue um barbante, prenda uma ponta num prego e gire a outra com um lápis. O desenho que aparece é uma **circunferência**: todos os pontos que estão à **mesma distância** do prego.

Esse é o segredo de tudo neste módulo: *distâncias iguais ao centro*. Quase toda propriedade do círculo sai de um triângulo isósceles escondido, formado por dois raios. Guarde essa frase, porque ela vai voltar muitas vezes:

> **Dois raios formam um triângulo isósceles.**

Uma palavrinha de vocabulário: **circunferência** é a "linha" (o contorno); **círculo** é a região inteira, contorno mais o miolo. Na prática, muita gente (e muitas provas) usa "círculo" para os dois — o contexto resolve.` },
    { tipo: 'definicao', titulo: 'Circunferência e seus elementos', md: String.raw`Dados um ponto $O$ e um número $r > 0$, a **circunferência** de centro $O$ e raio $r$ é o conjunto dos pontos $P$ do plano com $OP = r$.

- **Raio**: qualquer segmento $OP$ com $P$ na circunferência (e também o número $r$).
- **Corda**: segmento cujas duas extremidades estão na circunferência.
- **Diâmetro**: corda que passa pelo centro; mede $2r$ e é a **maior** corda.
- **Arco**: cada uma das duas partes em que dois pontos $A$ e $B$ dividem a circunferência; escrevemos $\overset{\frown}{AB}$.
- **Reta secante**: corta a circunferência em dois pontos.
- **Reta tangente**: toca a circunferência em **um único** ponto (o ponto de tangência).
- **Reta exterior**: não toca a circunferência.

Se $d$ é a distância do centro à reta: $d < r$ (secante), $d = r$ (tangente), $d > r$ (exterior).` },
    { tipo: 'figura', svg: FIG_ELEMENTOS, legenda: 'Raio, diâmetro, corda, arco, reta tangente (em T), reta secante e reta exterior.' },
    { tipo: 'exemplo', titulo: 'Exemplo 1 — distância do centro a uma corda', md: String.raw`Numa circunferência de raio $10$, uma corda mede $16$. Qual a distância do centro até essa corda?`, solucao: String.raw`**Passo 1.** Seja $AB$ a corda e $M$ o pé da perpendicular baixada do centro $O$ sobre $AB$. O triângulo $OAB$ é isósceles ($OA = OB = 10$, são raios!), então a altura $OM$ também é mediana: $M$ é o ponto médio de $AB$, logo $AM = 8$.

**Passo 2.** O triângulo $OMA$ é retângulo em $M$. Por Pitágoras:
$$OM^2 = OA^2 - AM^2 = 100 - 64 = 36 \Rightarrow OM = 6.$$

**Resposta:** a distância é $6$. Moral: *a perpendicular do centro a uma corda divide a corda ao meio* — e isso vem do triângulo isósceles de dois raios.` },
    { tipo: 'teorema', titulo: 'A tangente é perpendicular ao raio', md: String.raw`Uma reta $t$ é tangente à circunferência de centro $O$ no ponto $T$ **se, e somente se**, $t$ é perpendicular ao raio $OT$.`, prova: String.raw`**(⇐) Perpendicular implica tangente.** Suponha $t \perp OT$ em $T$. Para qualquer outro ponto $X \neq T$ de $t$, o triângulo $OTX$ é retângulo em $T$, e $OX$ é a hipotenusa. A hipotenusa é maior que qualquer cateto, então $OX > OT = r$. Logo $X$ está **fora** da circunferência. Assim, $T$ é o único ponto comum: $t$ é tangente.

**(⇒) Tangente implica perpendicular.** Suponha, por absurdo, que $t$ é tangente em $T$ mas **não** é perpendicular a $OT$. Seja $H$ o pé da perpendicular de $O$ sobre $t$; então $H \neq T$. Marque em $t$ o ponto $T'$ simétrico de $T$ em relação a $H$ (isto é, $HT' = HT$, do outro lado). Os triângulos $OHT$ e $OHT'$ têm: $OH$ comum, ângulos retos em $H$, e $HT = HT'$. Pelo caso LAL eles são congruentes, logo $OT' = OT = r$. Então $T'$ também está na circunferência, e $t$ teria **dois** pontos comuns com ela — contradição com "tangente". Portanto $t \perp OT$. $\blacksquare$

*Comentário:* a ideia do absurdo é "se a reta estivesse torta, ela entraria na circunferência e sairia do outro lado".` },
    { tipo: 'teorema', titulo: 'Segmentos tangentes são iguais', md: String.raw`Se de um ponto $P$ exterior traçamos as duas tangentes $PT$ e $PT'$ à circunferência, então $PT = PT'$. Além disso, $PO$ é bissetriz do ângulo $T\hat{P}T'$.`, prova: String.raw`Pelo teorema anterior, $OT \perp PT$ e $OT' \perp PT'$. Os triângulos $OTP$ e $OT'P$ são retângulos, têm a **mesma hipotenusa** $OP$ e um cateto igual: $OT = OT' = r$. Pelo caso especial de congruência de triângulos retângulos (hipotenusa–cateto), eles são congruentes. Logo $PT = PT'$ e $O\hat{P}T = O\hat{P}T'$. $\blacksquare$

*Numericamente:* $PT = \sqrt{OP^2 - r^2}$, por Pitágoras.` },
    { tipo: 'figura', svg: FIG_TANGENTES, legenda: "De um ponto P exterior saem duas tangentes de mesmo comprimento; os raios OT e OT' são perpendiculares a elas." },
    { tipo: 'quiz', pergunta: String.raw`Um ponto $P$ está a $13$ cm do centro de uma circunferência de raio $5$ cm. Quanto mede o segmento tangente de $P$ até a circunferência?`, opcoes: ['$8$ cm', '$12$ cm', '$\\sqrt{194}$ cm', '$18$ cm'], correta: 1, explicacao: String.raw`O raio é perpendicular à tangente, então $PT^2 = 13^2 - 5^2 = 169 - 25 = 144$, e $PT = 12$.` },
    { tipo: 'definicao', titulo: 'Ângulo central e ângulo inscrito', md: String.raw`- **Ângulo central**: vértice no **centro** $O$. A **medida angular do arco** $\overset{\frown}{AB}$ é, por definição, a medida do ângulo central $A\hat{O}B$ que o enxerga. Uma volta completa tem $360^\circ$.
- **Ângulo inscrito**: vértice **sobre a circunferência** e lados que são cordas. O ângulo $A\hat{P}B$ com $P$ na circunferência "enxerga" (subtende) o arco $\overset{\frown}{AB}$ que não contém $P$.

Atenção: a medida **angular** de um arco (em graus) é diferente do seu **comprimento** (em cm). Um arco de $60^\circ$ pode ser pequenino ou enorme, dependendo do raio.` },
    { tipo: 'figura', svg: FIG_INSCRITO, legenda: 'O ângulo inscrito APB e o ângulo central AOB enxergam o mesmo arco AB: o central mede o dobro.' },
    { tipo: 'teorema', titulo: 'Teorema do ângulo inscrito', md: String.raw`Um ângulo inscrito mede **metade** do ângulo central que subtende o mesmo arco:
$$A\hat{P}B = \frac{A\hat{O}B}{2} = \frac{\overset{\frown}{AB}}{2}.$$`, prova: String.raw`Dividimos em três casos, conforme a posição do centro $O$ em relação ao ângulo $A\hat{P}B$.

**Caso 1: $O$ está sobre um dos lados** (digamos, $PA$ é diâmetro). O triângulo $OPB$ é isósceles, pois $OP = OB = r$ (dois raios!). Então $O\hat{P}B = O\hat{B}P = x$. O ângulo $A\hat{O}B$ é **externo** ao triângulo $OPB$ no vértice $O$, e o ângulo externo é a soma dos dois internos não adjacentes: $A\hat{O}B = x + x = 2x$. Logo $A\hat{P}B = x = \tfrac{1}{2}A\hat{O}B$.

**Caso 2: $O$ está no interior do ângulo.** Trace o diâmetro $PQ$. Ele divide $A\hat{P}B$ em $A\hat{P}Q$ e $Q\hat{P}B$, e divide $A\hat{O}B$ em $A\hat{O}Q$ e $Q\hat{O}B$. Cada par cai no Caso 1:
$A\hat{P}Q = \tfrac12 A\hat{O}Q$ e $Q\hat{P}B = \tfrac12 Q\hat{O}B$. Somando: $A\hat{P}B = \tfrac12 A\hat{O}B$.

**Caso 3: $O$ está no exterior do ângulo.** Trace novamente o diâmetro $PQ$; agora (digamos) $A\hat{P}B = Q\hat{P}B - Q\hat{P}A$. Pelo Caso 1, $Q\hat{P}B = \tfrac12 Q\hat{O}B$ e $Q\hat{P}A = \tfrac12 Q\hat{O}A$. Subtraindo: $A\hat{P}B = \tfrac12 (Q\hat{O}B - Q\hat{O}A) = \tfrac12 A\hat{O}B$. $\blacksquare$

*Comentário:* o caso 1 é o coração da prova (triângulo isósceles + ângulo externo); os outros dois são somas e diferenças dele. Em prova discursiva, **não esqueça dos três casos**.` },
    { tipo: 'widget', widget: 'AnguloInscrito' },
    { tipo: 'teorema', titulo: 'Consequências imediatas', md: String.raw`1. **Ângulos inscritos que subtendem o mesmo arco são iguais.** (Todos valem metade do mesmo central.)
2. **Ângulo inscrito num semicírculo é reto** (Teorema de Tales do círculo): se $AB$ é diâmetro e $P$ está na circunferência, $P \neq A, B$, então $A\hat{P}B = 90^\circ$.
3. **Recíproca:** se $A\hat{P}B = 90^\circ$, então $P$ está na circunferência de diâmetro $AB$.`, prova: String.raw`(1) Se $P$ e $P'$ estão no mesmo arco, ambos enxergam $\overset{\frown}{AB}$: $A\hat{P}B = A\hat{P'}B = \tfrac12\overset{\frown}{AB}$.

(2) O arco determinado pelo diâmetro mede $180^\circ$, logo $A\hat{P}B = 180^\circ/2 = 90^\circ$.

(3) Seja $M$ o ponto médio de $AB$. No triângulo retângulo $APB$, a mediana relativa à hipotenusa mede metade da hipotenusa: $MP = MA = MB$ (complete o retângulo $APBQ$: as diagonais de um retângulo são iguais e se cortam ao meio). Logo $P$ está na circunferência de centro $M$ e raio $AB/2$. $\blacksquare$` },
    { tipo: 'exemplo', titulo: 'Exemplo 2 — caçando ângulos', md: String.raw`Os pontos $A, B, C, D$ estão, nessa ordem, numa circunferência de centro $O$. Sabe-se que $A\hat{O}B = 110^\circ$ e que $B\hat{D}C = 25^\circ$. Calcule $A\hat{C}B$ e $A\hat{D}C$.`, solucao: String.raw`**Passo 1.** $A\hat{C}B$ é inscrito e enxerga o arco $\overset{\frown}{AB}$ (que não contém $C$), cujo central é $110^\circ$. Logo $A\hat{C}B = 110^\circ/2 = 55^\circ$.

**Passo 2.** $A\hat{D}C$ enxerga o arco $\overset{\frown}{ABC}$, que é a soma dos arcos $\overset{\frown}{AB}$ e $\overset{\frown}{BC}$.
- $\overset{\frown}{AB} = 110^\circ$.
- $B\hat{D}C = 25^\circ$ é inscrito sobre $\overset{\frown}{BC}$, então $\overset{\frown}{BC} = 50^\circ$.

**Passo 3.** $A\hat{D}C = \tfrac12(110^\circ + 50^\circ) = 80^\circ$.

**Respostas:** $A\hat{C}B = 55^\circ$ e $A\hat{D}C = 80^\circ$.` },
    { tipo: 'quiz', pergunta: String.raw`Num triângulo $ABC$ inscrito numa circunferência, o lado $BC$ é um diâmetro e $\hat{B} = 34^\circ$. Quanto mede $\hat{C}$?`, opcoes: ['$34^\\circ$', '$56^\\circ$', '$68^\\circ$', '$146^\\circ$'], correta: 1, explicacao: String.raw`Como $BC$ é diâmetro, o ângulo em $A$ é reto. Então $\hat{C} = 180^\circ - 90^\circ - 34^\circ = 56^\circ$.` },
    { tipo: 'teorema', titulo: 'Ângulo de segmento (tangente e corda)', md: String.raw`O ângulo formado por uma **tangente** em $A$ e uma **corda** $AB$ mede metade do arco $\overset{\frown}{AB}$ compreendido entre elas. Em particular, ele é igual a qualquer ângulo inscrito $A\hat{C}B$ com $C$ no arco oposto.`, prova: String.raw`Trace o diâmetro $AD$. Como a tangente é perpendicular ao raio, o ângulo entre a tangente $t$ e $AD$ é $90^\circ$. Suponha que a corda $AB$ esteja entre a tangente e o diâmetro. Então
$$\angle(t, AB) = 90^\circ - B\hat{A}D = 90^\circ - \tfrac12 \overset{\frown}{BD} = \tfrac12\left(180^\circ - \overset{\frown}{BD}\right) = \tfrac12 \overset{\frown}{AB},$$
pois $\overset{\frown}{AB} + \overset{\frown}{BD} = \overset{\frown}{AD} = 180^\circ$ (semicircunferência). Os outros casos (diâmetro entre a tangente e a corda, ou $AB$ diâmetro) são análogos, trocando a subtração por soma. $\blacksquare$

*Intuição:* pense na tangente como uma corda $AC$ em que $C$ "escorregou" até coincidir com $A$ — o ângulo inscrito vira ângulo de segmento.` },
    { tipo: 'teorema', titulo: 'Ângulos excêntricos (vértice dentro ou fora)', md: String.raw`- **Vértice interior.** Se as cordas $AC$ e $BD$ se cortam em $P$ dentro do círculo, então
$$A\hat{P}B = \frac{\overset{\frown}{AB} + \overset{\frown}{CD}}{2} \quad \text{(semissoma dos arcos).}$$
- **Vértice exterior.** Se duas secantes por $P$ cortam a circunferência em $A, B$ e em $C, D$ ($A$ e $C$ mais próximos de $P$), então
$$A\hat{P}C = \frac{\overset{\frown}{BD} - \overset{\frown}{AC}}{2} \quad \text{(semidiferença dos arcos).}$$
O mesmo vale se uma ou as duas retas forem tangentes.`, prova: String.raw`**Interior.** No triângulo $PBC$, o ângulo $A\hat{P}B$ é **externo** no vértice $P$ (pois $A, P, C$ são colineares). Logo
$$A\hat{P}B = P\hat{C}B + P\hat{B}C = A\hat{C}B + D\hat{B}C = \tfrac12\overset{\frown}{AB} + \tfrac12\overset{\frown}{CD}.$$

**Exterior.** No triângulo $PAD$, o ângulo $B\hat{A}D$ é externo no vértice $A$ (pois $P, A, B$ são colineares). Então $B\hat{A}D = A\hat{P}D + A\hat{D}P$, isto é,
$$A\hat{P}C = B\hat{A}D - A\hat{D}C = \tfrac12\overset{\frown}{BD} - \tfrac12\overset{\frown}{AC}. \qquad \blacksquare$$

*Macete de memória:* dentro **soma**, fora **subtrai**; sempre metade. E o ângulo inscrito é o caso de fronteira: um dos arcos vira zero.` },
    { tipo: 'figura', svg: FIG_EXCENTRICOS, legenda: 'À esquerda, vértice interior: o ângulo APB é a semissoma dos arcos AB e CD. À direita, vértice exterior: semidiferença dos arcos BD e AC.' },
    { tipo: 'exemplo', titulo: 'Exemplo 3 — semissoma e semidiferença', md: String.raw`(a) Duas cordas se cortam dentro de um círculo; os arcos opostos pelo vértice medem $100^\circ$ e $40^\circ$. Quanto mede o ângulo entre as cordas?

(b) De um ponto exterior saem duas secantes que determinam arcos de $130^\circ$ (o afastado) e $50^\circ$ (o próximo). Quanto mede o ângulo entre elas?`, solucao: String.raw`(a) Vértice interior: semissoma. $\dfrac{100^\circ + 40^\circ}{2} = 70^\circ$. (O ângulo adjacente, suplementar, mede $110^\circ$ e corresponde à semissoma dos outros dois arcos: $(360^\circ - 140^\circ)/2 = 110^\circ$. Confere!)

(b) Vértice exterior: semidiferença. $\dfrac{130^\circ - 50^\circ}{2} = 40^\circ$.` },
    { tipo: 'teorema', titulo: 'Quadrilátero inscritível', md: String.raw`Um quadrilátero convexo $ABCD$ é **inscritível** (seus quatro vértices estão numa mesma circunferência) **se, e somente se**, seus ângulos opostos são suplementares:
$$\hat{A} + \hat{C} = 180^\circ \quad (\text{e então também } \hat{B} + \hat{D} = 180^\circ).$$`, prova: String.raw`**(⇒)** Se $ABCD$ está inscrito, $\hat{A} = B\hat{A}D$ enxerga o arco $\overset{\frown}{BCD}$ e $\hat{C} = B\hat{C}D$ enxerga o arco $\overset{\frown}{BAD}$. Esses dois arcos juntos formam a circunferência inteira. Logo
$$\hat{A} + \hat{C} = \tfrac12\left(\overset{\frown}{BCD} + \overset{\frown}{BAD}\right) = \tfrac12 \cdot 360^\circ = 180^\circ.$$

**(⇐)** Suponha $\hat{A} + \hat{C} = 180^\circ$. Três pontos não colineares sempre determinam uma circunferência: seja $\Gamma$ a que passa por $A, B, D$. Tome $C'$ qualquer ponto de $\Gamma$ no arco $BD$ que não contém $A$; pela ida, $B\hat{C'}D = 180^\circ - \hat{A} = \hat{C}$.
- Se $C$ estivesse **fora** de $\Gamma$, o ângulo $B\hat{C}D$ teria vértice exterior e mediria $\tfrac12(\overset{\frown}{BD} - \text{outro arco}) < \tfrac12\overset{\frown}{BD} = B\hat{C'}D$. Contradição.
- Se $C$ estivesse **dentro** de $\Gamma$, mediria $\tfrac12(\overset{\frown}{BD} + \text{outro arco}) > B\hat{C'}D$. Contradição.

Logo $C \in \Gamma$. $\blacksquare$

*Outro critério útil (equivalente):* $ABCD$ é inscritível se, e só se, $A\hat{C}B = A\hat{D}B$ (dois vértices "enxergam" um lado sob o mesmo ângulo).` },
    { tipo: 'figura', svg: FIG_INSCRITIVEL, legenda: 'Num quadrilátero inscrito, os ângulos opostos somam 180°.' },
    { tipo: 'teorema', titulo: 'Quadrilátero circunscritível (Teorema de Pitot)', md: String.raw`Se um quadrilátero convexo $ABCD$ tem uma circunferência inscrita (tangente aos quatro lados), então as somas dos lados opostos são iguais:
$$AB + CD = BC + DA.$$
(A recíproca também é verdadeira para quadriláteros convexos.)`, prova: String.raw`Cada vértice é um ponto exterior de onde saem **duas tangentes iguais** (teorema dos segmentos tangentes). Chame de $a, b, c, d$ os comprimentos dos segmentos tangentes a partir de $A, B, C, D$. Cada lado é formado por dois desses segmentos:
$$AB = a + b,\quad BC = b + c,\quad CD = c + d,\quad DA = d + a.$$
Então $AB + CD = a + b + c + d = BC + DA$. $\blacksquare$

*Comentário:* a mesma ideia (tangentes iguais) resolve muitos problemas de triângulos com circunferência inscrita — veremos isso no módulo de pontos notáveis.` },
    { tipo: 'quiz', pergunta: String.raw`Qual dos quadriláteros abaixo é **sempre** inscritível?`, opcoes: ['Paralelogramo', 'Losango', 'Trapézio isósceles', 'Trapézio retângulo'], correta: 2, explicacao: String.raw`No trapézio isósceles os ângulos de cada base são iguais, e ângulos adjacentes a um lado oblíquo são suplementares (paralelas!). Assim $\hat{A} + \hat{C} = \hat{A} + \hat{D} = 180^\circ$. Losangos e paralelogramos em geral não são inscritíveis (só os retângulos/quadrados).` },
    { tipo: 'teorema', titulo: 'Potência de um ponto', md: String.raw`Seja $P$ um ponto e uma circunferência de centro $O$ e raio $r$. Se uma reta por $P$ corta a circunferência em $A$ e $B$, o produto $PA \cdot PB$ **não depende da reta escolhida**. Esse valor comum é a **potência** de $P$:
$$\text{Pot}(P) = PA\cdot PB = |OP^2 - r^2|.$$
Casos clássicos:
1. **Cordas que se cortam** em $P$ interior: $PA\cdot PB = PC \cdot PD$.
2. **Duas secantes** por $P$ exterior: $PA\cdot PB = PC\cdot PD$.
3. **Tangente e secante** por $P$ exterior: $PT^2 = PA \cdot PB$.`, prova: String.raw`**1. Cordas.** Os triângulos $PAC$ e $PDB$ são semelhantes: $A\hat{P}C = D\hat{P}B$ (opostos pelo vértice) e $C\hat{A}B = C\hat{D}B$ (inscritos no mesmo arco $\overset{\frown}{CB}$). Logo $\dfrac{PA}{PD} = \dfrac{PC}{PB}$, isto é, $PA \cdot PB = PC \cdot PD$.

**2. Secantes.** Os triângulos $PAD$ e $PCB$ são semelhantes: o ângulo $\hat{P}$ é comum e $P\hat{D}A = C\hat{D}A = C\hat{B}A = P\hat{B}C$ (inscritos no arco $\overset{\frown}{AC}$). Logo $\dfrac{PA}{PC} = \dfrac{PD}{PB}$, ou seja, $PA\cdot PB = PC\cdot PD$.

**3. Tangente.** Os triângulos $PTA$ e $PBT$ são semelhantes: $\hat{P}$ comum e $P\hat{T}A = T\hat{B}A$ (ângulo de segmento = ângulo inscrito no mesmo arco $\overset{\frown}{TA}$). Logo $\dfrac{PT}{PB} = \dfrac{PA}{PT}$, isto é, $PT^2 = PA\cdot PB$.

**Valor $|OP^2 - r^2|$.** Use a reta que passa pelo centro: com $d = OP$, os pontos de corte distam $d - r$ e $d + r$ de $P$ (se $P$ é exterior), e $PA\cdot PB = (d - r)(d + r) = d^2 - r^2$. Se $P$ é interior, ficam $r - d$ e $r + d$, com produto $r^2 - d^2$. $\blacksquare$` },
    { tipo: 'figura', svg: FIG_POTENCIA, legenda: 'Potência de ponto: cordas que se cruzam (esquerda) e tangente com secante (direita).' },
    { tipo: 'widget', widget: 'PotenciaPonto' },
    { tipo: 'exemplo', titulo: 'Exemplo 4 — potência em ação', md: String.raw`(a) Duas cordas $AB$ e $CD$ se cortam em $P$, com $PA = 4$, $PB = 6$ e $PC = 3$. Calcule $PD$.

(b) De um ponto $P$ exterior traça-se uma tangente $PT$ e uma secante que corta a circunferência em $A$ e $B$, com $PA = 4$ e $AB = 5$. Calcule $PT$.

(c) Um ponto $P$ está a distância $3$ do centro de um círculo de raio $5$. Uma corda passa por $P$ e $PA = 2$. Quanto mede a corda?`, solucao: String.raw`(a) $PA\cdot PB = PC\cdot PD \Rightarrow 4\cdot 6 = 3\cdot PD \Rightarrow PD = 8$.

(b) Cuidado: $PB = PA + AB = 9$, não $5$. Então $PT^2 = 4 \cdot 9 = 36$ e $PT = 6$.

(c) $P$ é interior, com potência $r^2 - d^2 = 25 - 9 = 16$. Então $PA \cdot PB = 16 \Rightarrow PB = 8$, e a corda mede $PA + PB = 10$. (Faz sentido: $10 = 2r$, a corda é um diâmetro! De fato, a corda por $P$ com $PA = r - d = 2$ é a que passa pelo centro.)` },
    { tipo: 'atencao', md: String.raw`**Pegadinha clássica da potência:** os segmentos são sempre medidos **a partir de $P$**. Na secante, use $PA$ e $PB$ (o segmento inteiro até o ponto mais distante), **não** $PA$ e $AB$. Muita gente escreve $PT^2 = PA \cdot AB$ — errado!` },
    { tipo: 'texto', titulo: 'O comprimento da circunferência e o número π', md: String.raw`Todas as circunferências são **semelhantes** entre si (uma é ampliação da outra). Por isso, a razão entre o comprimento $C$ e o diâmetro $2r$ é a mesma para todas. Esse número constante é o famoso $\pi \approx 3{,}14159$:
$$C = 2\pi r.$$

Como se "mede" uma curva? Inscrevemos polígonos regulares com cada vez mais lados; seus perímetros crescem e se aproximam de um valor limite — esse limite é, por definição, o comprimento da circunferência. Arquimedes fez isso com polígonos de 96 lados e obteve $3\tfrac{10}{71} < \pi < 3\tfrac{1}{7}$.

**Comprimento de arco.** Um arco de $\alpha$ graus é a fração $\tfrac{\alpha}{360}$ da circunferência:
$$\ell = \frac{\alpha}{360^\circ}\cdot 2\pi r.$$
Em **radianos** fica ainda mais limpo: $\ell = \theta\, r$. Aliás, é exatamente assim que o radiano é definido — o ângulo central cujo arco tem comprimento igual ao raio.` },
    { tipo: 'exemplo', titulo: 'Exemplo 5 — nível ENQ: cordas perpendiculares', md: String.raw`Duas cordas $AB$ e $CD$ de uma circunferência de raio $R$ são perpendiculares e se cortam em $P$. Mostre que
$$PA^2 + PB^2 + PC^2 + PD^2 = 4R^2.$$
Depois, calcule $R$ quando $PA = 2$, $PB = 6$ e $PC = 3$.`, solucao: String.raw`**Passo 1 (coordenadas).** Coloque $P$ na origem, $AB$ no eixo $x$ e $CD$ no eixo $y$: $A = (-a, 0)$, $B = (b, 0)$, $C = (0, c)$, $D = (0, -d)$, com $a = PA$, $b = PB$, $c = PC$, $d = PD$.

**Passo 2 (centro).** O centro $O = (x_0, y_0)$ está na mediatriz de $AB$, logo $x_0 = \tfrac{b - a}{2}$; e na mediatriz de $CD$, logo $y_0 = \tfrac{c - d}{2}$.

**Passo 3 (raio).**
$$R^2 = OA^2 = \left(\tfrac{b-a}{2} + a\right)^2 + \left(\tfrac{c-d}{2}\right)^2 = \frac{(a+b)^2 + (c-d)^2}{4}.$$

**Passo 4 (potência).** Pela potência de ponto, $ab = cd$. Então $(a+b)^2 + (c-d)^2 = a^2 + b^2 + c^2 + d^2 + 2ab - 2cd = a^2 + b^2 + c^2 + d^2$. Portanto $4R^2 = a^2 + b^2 + c^2 + d^2$. $\blacksquare$

**Passo 5 (números).** Pela potência, $PD = \tfrac{2 \cdot 6}{3} = 4$. Então $4R^2 = 4 + 36 + 9 + 16 = 65$, e $R = \dfrac{\sqrt{65}}{2}$.` },
    { tipo: 'dica', md: String.raw`**Roteiro para problemas de círculo no ENQ:**
1. Ligue o centro aos pontos importantes — raios criam triângulos **isósceles**.
2. Viu tangente? Desenhe o raio até o ponto de tangência: **ângulo reto**.
3. Viu diâmetro? Procure o **ângulo reto** inscrito.
4. Muitos ângulos? Converta tudo em **arcos** (inscrito = metade, dentro = semissoma, fora = semidiferença).
5. Muitos segmentos cruzando? Pense em **potência de ponto** (ou nos triângulos semelhantes que a provam).` },
    { tipo: 'quiz', pergunta: String.raw`De um ponto $P$ exterior, uma secante corta a circunferência em $A$ e $B$ com $PA = 3$ e $PB = 12$. Quanto mede a tangente $PT$?`, opcoes: ['$6$', '$\\sqrt{27}$', '$7{,}5$', '$9$'], correta: 0, explicacao: String.raw`$PT^2 = PA\cdot PB = 3\cdot 12 = 36$, logo $PT = 6$.` },
  ],
  pontosChave: [
    { ideia: 'A tangente é perpendicular ao raio no ponto de tangência', termos: ['tangente', 'perpendicular', 'raio'] },
    { ideia: 'Segmentos tangentes traçados de um ponto exterior são iguais', termos: ['segmentos tangentes', 'tangentes iguais', 'mesmo comprimento', 'congruentes'] },
    { ideia: 'O ângulo inscrito mede metade do ângulo central (ou do arco) correspondente', termos: ['inscrito', 'metade', 'central', 'arco'] },
    { ideia: 'Ângulo inscrito num semicírculo é reto', termos: ['semicirculo', 'diametro', 'reto', '90'] },
    { ideia: 'Ângulo com vértice interior é a semissoma dos arcos; com vértice exterior, a semidiferença', termos: ['semissoma', 'semidiferenca', 'vertice interior', 'vertice exterior', 'excentrico'] },
    { ideia: 'Quadrilátero inscritível ⇔ ângulos opostos suplementares', termos: ['inscritivel', 'opostos', 'suplementares', '180'] },
    { ideia: 'Potência de ponto: PA·PB constante; PT² = PA·PB; vale |d² − r²|', termos: ['potencia', 'pa·pb', 'pa.pb', 'pt²', 'produto', 'd² - r²'] },
    { ideia: 'Pitot: num quadrilátero circunscritível, somas de lados opostos são iguais', termos: ['pitot', 'circunscritivel', 'lados opostos'] },
  ],
  questoes: [
    { id: 'ge-circ-q01', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Um ângulo inscrito numa circunferência subtende um arco de $80^\circ$. Sua medida é:`,
      opcoes: ['$20^\\circ$', '$40^\\circ$', '$80^\\circ$', '$160^\\circ$', '$100^\\circ$'], correta: 1,
      solucao: String.raw`O ângulo inscrito vale metade do arco: $80^\circ/2 = 40^\circ$.` },
    { id: 'ge-circ-q02', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Um ângulo inscrito mede $35^\circ$. Quanto mede, em graus, o ângulo central que subtende o mesmo arco?`,
      resposta: 70, solucao: String.raw`O central é o dobro do inscrito: $2\cdot 35^\circ = 70^\circ$.` },
    { id: 'ge-circ-q03', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Um triângulo de lados $6$, $8$ e $10$ está inscrito numa circunferência. O raio dessa circunferência é:`,
      opcoes: ['$4$', '$5$', '$6$', '$8$', '$10$'], correta: 1,
      solucao: String.raw`$6^2 + 8^2 = 10^2$, então o triângulo é retângulo, e o ângulo reto é inscrito: ele enxerga um semicírculo. Logo a hipotenusa $10$ é diâmetro e o raio é $5$.` },
    { id: 'ge-circ-q04', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Na figura, as cordas $AB$ e $CD$ se cortam em $P$, com $PA = 4$, $PB = 6$ e $PC = 3$. Calcule $PD$.`,
      figura: FIG_Q_CORDAS,
      resposta: 8, solucao: String.raw`Potência de ponto: $PA\cdot PB = PC\cdot PD \Rightarrow 24 = 3\,PD \Rightarrow PD = 8$.` },
    { id: 'ge-circ-q05', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`De um ponto $P$ exterior a uma circunferência traçam-se uma tangente $PT$ e uma secante que corta a circunferência em $A$ e $B$ ($A$ entre $P$ e $B$). Se $PA = 4$ e $AB = 12$, calcule $PT$.`,
      resposta: 8, solucao: String.raw`$PB = PA + AB = 16$. Então $PT^2 = PA\cdot PB = 4 \cdot 16 = 64$, e $PT = 8$.` },
    { id: 'ge-circ-q06', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`O quadrilátero $ABCD$ está inscrito numa circunferência e $\hat{A} = 72^\circ$. Então $\hat{C}$ mede:`,
      opcoes: ['$72^\\circ$', '$108^\\circ$', '$144^\\circ$', '$36^\\circ$', '$18^\\circ$'], correta: 1,
      solucao: String.raw`Ângulos opostos de um quadrilátero inscrito são suplementares: $\hat{C} = 180^\circ - 72^\circ = 108^\circ$.` },
    { id: 'ge-circ-q07', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Duas cordas se cortam no interior de uma circunferência, e os arcos compreendidos pelo ângulo formado e pelo seu oposto pelo vértice medem $100^\circ$ e $40^\circ$. Quanto mede esse ângulo, em graus?`,
      resposta: 70, solucao: String.raw`Vértice interior: semissoma dos arcos, $(100^\circ + 40^\circ)/2 = 70^\circ$.` },
    { id: 'ge-circ-q08', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`De um ponto $P$ exterior saem duas secantes. Os arcos compreendidos entre elas medem $130^\circ$ e $50^\circ$. Quanto mede, em graus, o ângulo com vértice em $P$?`,
      resposta: 40, solucao: String.raw`Vértice exterior: semidiferença, $(130^\circ - 50^\circ)/2 = 40^\circ$.` },
    { id: 'ge-circ-q09', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Um quadrilátero $ABCD$ possui uma circunferência inscrita. Se $AB = 7$, $BC = 9$ e $CD = 11$, então $DA$ mede:`,
      opcoes: ['$7$', '$9$', '$11$', '$13$', '$5$'], correta: 1,
      solucao: String.raw`Pelo Teorema de Pitot, $AB + CD = BC + DA$: $18 = 9 + DA$, logo $DA = 9$.` },
    { id: 'ge-circ-q10', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Numa circunferência de raio $10$, uma corda tem comprimento $16$. Qual a distância do centro à corda?`,
      resposta: 6, solucao: String.raw`A perpendicular do centro passa pelo ponto médio da corda: $d^2 = 10^2 - 8^2 = 36$, $d = 6$.` },
    { id: 'ge-circ-q11', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Uma reta $t$ é tangente à circunferência em $A$, e $AB$ é uma corda que determina, do lado do ângulo considerado, um arco $\overset{\frown}{AB}$ de $110^\circ$. O ângulo entre $t$ e $AB$ mede:`,
      opcoes: ['$110^\\circ$', '$70^\\circ$', '$55^\\circ$', '$35^\\circ$', '$125^\\circ$'], correta: 2,
      solucao: String.raw`Ângulo de segmento: metade do arco compreendido, $110^\circ/2 = 55^\circ$.` },
    { id: 'ge-circ-q12', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`O comprimento de um arco de $60^\circ$ numa circunferência de raio $6$ é $k\pi$. Determine $k$.`,
      resposta: 2, solucao: String.raw`$\ell = \frac{60}{360}\cdot 2\pi\cdot 6 = \frac{1}{6}\cdot 12\pi = 2\pi$. Logo $k = 2$.` },
    { id: 'ge-circ-q13', tipo: 'mc', categoria: 'calculo', dificuldade: 3,
      enunciado: String.raw`Duas cordas perpendiculares $AB$ e $CD$ de uma circunferência se cortam em $P$, com $PA = 2$, $PB = 6$ e $PC = 3$. O raio da circunferência é:`,
      opcoes: ['$\\dfrac{\\sqrt{65}}{2}$', '$4$', '$\\sqrt{65}$', '$\\dfrac{9}{2}$', '$\\dfrac{\\sqrt{61}}{2}$'], correta: 0,
      solucao: String.raw`Potência: $PD = \frac{2\cdot 6}{3} = 4$. Para cordas perpendiculares, $4R^2 = PA^2 + PB^2 + PC^2 + PD^2 = 4 + 36 + 9 + 16 = 65$, logo $R = \frac{\sqrt{65}}{2}$. (Conferência por coordenadas: com $P$ na origem, o centro é $(2, -\tfrac12)$ e $R^2 = 4^2 + (\tfrac12)^2 = \tfrac{65}{4}$.)` },
    { id: 'ge-circ-q14', tipo: 'mc', categoria: 'conceito', dificuldade: 2,
      enunciado: String.raw`Um ponto $P$ está a distância $d$ do centro de uma circunferência de raio $r$, com $d < r$. A potência de $P$ (produto $PA\cdot PB$ para qualquer corda $AB$ por $P$) vale:`,
      opcoes: ['$r^2 - d^2$', '$d^2 - r^2$', '$r - d$', '$(r-d)^2$', '$r^2 + d^2$'], correta: 0,
      solucao: String.raw`Pela corda que passa pelo centro: os segmentos medem $r - d$ e $r + d$, cujo produto é $r^2 - d^2$.` },
    { id: 'ge-circ-q15', tipo: 'mc', categoria: 'conceito', dificuldade: 3,
      enunciado: String.raw`Num quadrilátero convexo $ABCD$, sabe-se que $B\hat{A}C = 40^\circ$, $B\hat{D}C = 40^\circ$ e $A\hat{C}D = 60^\circ$. Então $A\hat{B}D$ mede:`,
      opcoes: ['$40^\\circ$', '$50^\\circ$', '$60^\\circ$', '$80^\\circ$', '$100^\\circ$'], correta: 2,
      solucao: String.raw`Como $A$ e $D$ "enxergam" o lado $BC$ sob o mesmo ângulo ($40^\circ$) e estão do mesmo lado de $BC$, o quadrilátero $ABCD$ é inscritível. Então $A\hat{B}D$ e $A\hat{C}D$ são inscritos no mesmo arco $\overset{\frown}{AD}$: $A\hat{B}D = A\hat{C}D = 60^\circ$.` },
    { id: 'ge-circ-q16', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
      enunciado: String.raw`Demonstre o Teorema do Ângulo Inscrito: se $A$, $B$ e $P$ são pontos distintos de uma circunferência de centro $O$, então $A\hat{P}B = \tfrac12 A\hat{O}B$, onde $A\hat{O}B$ é o ângulo central que subtende o arco $\overset{\frown}{AB}$ que não contém $P$. Considere todos os casos.`,
      solucao: String.raw`**Caso 1 ($O$ sobre um lado, digamos $O \in PA$).** $OP = OB$ (raios), então $OPB$ é isósceles e $O\hat{P}B = O\hat{B}P = x$. O ângulo $A\hat{O}B$ é externo ao triângulo $OPB$, logo $A\hat{O}B = 2x$, isto é, $A\hat{P}B = \tfrac12 A\hat{O}B$.

**Caso 2 ($O$ interior ao ângulo).** Seja $Q$ a outra extremidade do diâmetro por $P$. Pelo caso 1, $A\hat{P}Q = \tfrac12 A\hat{O}Q$ e $Q\hat{P}B = \tfrac12 Q\hat{O}B$. Como $Q$ está no interior do ângulo, somamos: $A\hat{P}B = \tfrac12(A\hat{O}Q + Q\hat{O}B) = \tfrac12 A\hat{O}B$.

**Caso 3 ($O$ exterior ao ângulo).** Com o mesmo diâmetro $PQ$, digamos que a semirreta $PA$ fica entre $PQ$ e $PB$. Então $A\hat{P}B = Q\hat{P}B - Q\hat{P}A = \tfrac12 Q\hat{O}B - \tfrac12 Q\hat{O}A = \tfrac12 A\hat{O}B$. $\blacksquare$`,
      rubrica: ['0,25: identifica o triângulo isósceles formado por dois raios', '0,25: usa o ângulo externo para concluir o caso 1', '0,35: caso 2 via diâmetro auxiliar e soma', '0,4: caso 3 via diâmetro auxiliar e diferença'] },
    { id: 'ge-circ-q17', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
      enunciado: String.raw`Seja $ABCD$ um quadrilátero convexo.`,
      itens: [
        { enunciado: String.raw`(a) Prove que, se $ABCD$ está inscrito numa circunferência, então $\hat{A} + \hat{C} = 180^\circ$.`, valor: 0.5,
          solucao: String.raw`$\hat{A}$ é inscrito e enxerga o arco $\overset{\frown}{BCD}$; $\hat{C}$ enxerga o arco $\overset{\frown}{BAD}$. Os dois arcos completam a circunferência ($360^\circ$). Logo $\hat{A} + \hat{C} = \tfrac12\cdot 360^\circ = 180^\circ$.` },
        { enunciado: String.raw`(b) Prove a recíproca: se $\hat{A} + \hat{C} = 180^\circ$, então $ABCD$ é inscritível.`, valor: 0.75,
          solucao: String.raw`Seja $\Gamma$ a circunferência por $A, B, D$ e $C'$ um ponto de $\Gamma$ no arco $BD$ oposto a $A$. Por (a), $B\hat{C'}D = 180^\circ - \hat{A} = B\hat{C}D$. Se $C$ fosse exterior a $\Gamma$, então $B\hat{C}D = \tfrac12(\overset{\frown}{BD} - \alpha) < \tfrac12\overset{\frown}{BD} = B\hat{C'}D$, com $\alpha > 0$ o arco interceptado mais próximo; se fosse interior, $B\hat{C}D = \tfrac12(\overset{\frown}{BD} + \beta) > B\hat{C'}D$. Ambos contradizem a igualdade. Logo $C \in \Gamma$.` },
      ],
      solucao: String.raw`A ida usa o ângulo inscrito; a volta usa as fórmulas de ângulo com vértice interior/exterior (ou um argumento equivalente com o ponto de interseção da reta $DC$ com $\Gamma$).`,
      rubrica: ['(a) 0,25: escreve os ângulos como metade dos arcos', '(a) 0,25: conclui usando arcos que completam 360°', '(b) 0,25: constrói a circunferência por três vértices', '(b) 0,5: descarta corretamente os casos C exterior e C interior'] },
    { id: 'ge-circ-q18', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.25,
      enunciado: String.raw`Por um ponto $P$ exterior a uma circunferência traçam-se uma reta tangente em $T$ e uma secante que corta a circunferência em $A$ e $B$ ($A$ entre $P$ e $B$).`,
      itens: [
        { enunciado: String.raw`(a) Prove que $PT^2 = PA\cdot PB$.`, valor: 0.75,
          solucao: String.raw`Os triângulos $PTA$ e $PBT$ têm o ângulo $\hat{P}$ em comum. Além disso, $P\hat{T}A$ (ângulo entre tangente e corda $TA$) mede metade do arco $\overset{\frown}{TA}$, assim como o inscrito $T\hat{B}A$. Logo são semelhantes (AA) e $\frac{PT}{PB} = \frac{PA}{PT}$, ou seja, $PT^2 = PA\cdot PB$.` },
        { enunciado: String.raw`(b) Se $PT = 6$ e $AB = 5$, calcule $PA$.`, valor: 0.5,
          solucao: String.raw`Com $PA = x$: $36 = x(x + 5)$, $x^2 + 5x - 36 = 0$, $(x + 9)(x - 4) = 0$, logo $PA = 4$.` },
      ],
      solucao: String.raw`Semelhança pelo ângulo comum e pelo ângulo de segmento; depois equação do 2º grau.`,
      rubrica: ['(a) 0,25: ângulo comum', '(a) 0,25: justifica a igualdade ângulo de segmento = ângulo inscrito', '(a) 0,25: proporção e conclusão', '(b) 0,25: monta a equação x(x+5)=36', '(b) 0,25: resolve e descarta a raiz negativa'] },
    { id: 'ge-circ-q19', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.0,
      enunciado: String.raw`Prove que, se de um ponto $P$ exterior a uma circunferência de centro $O$ traçamos as tangentes $PT$ e $PT'$, então $PT = PT'$. Em seguida, prove o Teorema de Pitot: num quadrilátero convexo com circunferência inscrita, $AB + CD = BC + DA$.`,
      solucao: String.raw`**Tangentes iguais.** $OT \perp PT$ e $OT' \perp PT'$ (tangente ⟂ raio). Os triângulos retângulos $OTP$ e $OT'P$ têm hipotenusa comum $OP$ e catetos $OT = OT' = r$. Logo são congruentes (caso hipotenusa-cateto, ou por Pitágoras: $PT^2 = OP^2 - r^2 = PT'^2$) e $PT = PT'$.

**Pitot.** Sejam $a, b, c, d$ os comprimentos das tangentes a partir de $A, B, C, D$ (iguais dois a dois em cada vértice, pelo item anterior). Os pontos de tangência dividem os lados: $AB = a + b$, $BC = b + c$, $CD = c + d$, $DA = d + a$. Logo $AB + CD = a + b + c + d = BC + DA$. $\blacksquare$`,
      rubrica: ['0,25: usa tangente perpendicular ao raio', "0,25: conclui PT = PT' por congruência ou Pitágoras", '0,25: decompõe cada lado em dois segmentos tangentes', '0,25: soma e conclui'] },
    { id: 'ge-circ-q20', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
      enunciado: String.raw`Duas cordas $AB$ e $CD$ de uma circunferência de raio $R$ são perpendiculares e se cortam no ponto $P$.`,
      itens: [
        { enunciado: String.raw`(a) Prove que $PA\cdot PB = PC \cdot PD$.`, valor: 0.5,
          solucao: String.raw`Os triângulos $PAC$ e $PDB$ têm ângulos opostos pelo vértice em $P$ e $C\hat{A}B = C\hat{D}B$ (inscritos no arco $\overset{\frown}{CB}$). Logo são semelhantes e $\frac{PA}{PD} = \frac{PC}{PB}$.` },
        { enunciado: String.raw`(b) Prove que $PA^2 + PB^2 + PC^2 + PD^2 = 4R^2$.`, valor: 0.75,
          solucao: String.raw`Coordenadas com $P = (0,0)$, $A = (-a, 0)$, $B = (b, 0)$, $C = (0, c)$, $D = (0, -d)$. O centro está na mediatriz de $AB$ ($x = \frac{b-a}{2}$) e na de $CD$ ($y = \frac{c-d}{2}$). Então $R^2 = \left(\frac{a+b}{2}\right)^2 + \left(\frac{c-d}{2}\right)^2$, e $4R^2 = a^2 + b^2 + c^2 + d^2 + 2ab - 2cd = a^2 + b^2 + c^2 + d^2$, pois $ab = cd$ por (a).` },
      ],
      solucao: String.raw`Semelhança para (a); para (b), mediatrizes das cordas localizam o centro, e o item (a) elimina os termos cruzados.`,
      rubrica: ['(a) 0,25: semelhança justificada', '(a) 0,25: proporção correta', '(b) 0,25: localiza o centro pelas mediatrizes', '(b) 0,25: expressa R²', '(b) 0,25: usa ab = cd para concluir'] },
  ],
  ficha: {
    definicoes: [
      { nome: 'Circunferência', md: String.raw`Conjunto dos pontos $P$ com $OP = r$ (centro $O$, raio $r$).` },
      { nome: 'Corda, diâmetro, arco', md: String.raw`Corda: segmento com extremos na circunferência; diâmetro: corda pelo centro ($2r$, a maior); arco $\overset{\frown}{AB}$: parte da circunferência entre $A$ e $B$.` },
      { nome: 'Posição reta × circunferência', md: String.raw`$d$ = distância do centro à reta: $d < r$ secante, $d = r$ tangente, $d > r$ exterior.` },
      { nome: 'Ângulo central e medida do arco', md: String.raw`Vértice no centro; a medida angular de $\overset{\frown}{AB}$ é $A\hat{O}B$.` },
      { nome: 'Ângulo inscrito', md: String.raw`Vértice na circunferência e lados cordas; subtende o arco oposto ao vértice.` },
      { nome: 'Ângulo de segmento', md: String.raw`Formado por uma tangente e uma corda com extremo no ponto de tangência.` },
      { nome: 'Potência de ponto', md: String.raw`$\text{Pot}(P) = PA\cdot PB$ (qualquer reta por $P$ cortando em $A, B$) $= |OP^2 - r^2|$.` },
      { nome: 'Inscritível / circunscritível', md: String.raw`Inscritível: vértices numa circunferência. Circunscritível: possui circunferência tangente a todos os lados.` },
    ],
    resultados: [
      { tipo: 'Teorema', nome: 'Tangente ⟂ raio', md: String.raw`$t$ tangente em $T$ $\iff$ $t \perp OT$.` },
      { tipo: 'Teorema', nome: 'Segmentos tangentes', md: String.raw`De $P$ exterior: $PT = PT' = \sqrt{OP^2 - r^2}$, e $PO$ é bissetriz de $T\hat{P}T'$.` },
      { tipo: 'Propriedade', nome: 'Perpendicular do centro à corda', md: String.raw`Passa pelo ponto médio da corda: $d^2 + (\ell/2)^2 = r^2$.` },
      { tipo: 'Teorema', nome: 'Ângulo inscrito', md: String.raw`$A\hat{P}B = \tfrac12 A\hat{O}B = \tfrac12\overset{\frown}{AB}$; inscritos no mesmo arco são iguais.` },
      { tipo: 'Corolário', nome: 'Semicírculo', md: String.raw`$AB$ diâmetro $\iff$ $A\hat{P}B = 90^\circ$ para $P$ na circunferência.` },
      { tipo: 'Fórmula', nome: 'Ângulo de segmento', md: String.raw`Tangente-corda $= \tfrac12$ do arco compreendido.` },
      { tipo: 'Fórmula', nome: 'Vértice interior', md: String.raw`$\theta = \dfrac{\overset{\frown}{AB} + \overset{\frown}{CD}}{2}$.` },
      { tipo: 'Fórmula', nome: 'Vértice exterior', md: String.raw`$\theta = \dfrac{\text{arco maior} - \text{arco menor}}{2}$ (secantes ou tangentes).` },
      { tipo: 'Teorema', nome: 'Quadrilátero inscritível', md: String.raw`$ABCD$ convexo é inscritível $\iff \hat{A} + \hat{C} = 180^\circ$ $\iff A\hat{C}B = A\hat{D}B$.` },
      { tipo: 'Teorema', nome: 'Pitot', md: String.raw`$ABCD$ convexo circunscritível $\iff AB + CD = BC + DA$.` },
      { tipo: 'Teorema', nome: 'Potência de ponto', md: String.raw`Cordas: $PA\cdot PB = PC\cdot PD$; secantes: idem; tangente: $PT^2 = PA\cdot PB$.` },
      { tipo: 'Fórmula', nome: 'Comprimentos', md: String.raw`$C = 2\pi r$; arco de $\alpha^\circ$: $\ell = \frac{\alpha}{360}\,2\pi r$; em radianos, $\ell = \theta r$.` },
      { tipo: 'Proposição', nome: 'Cordas perpendiculares', md: String.raw`Se $AB \perp CD$ em $P$: $PA^2 + PB^2 + PC^2 + PD^2 = 4R^2$.` },
    ],
    dicas: [
      String.raw`Ligue o centro aos pontos: dois raios formam um triângulo isósceles.`,
      String.raw`Tangente apareceu? Trace o raio até o ponto de tangência (ângulo reto).`,
      String.raw`Diâmetro apareceu? Procure o ângulo inscrito reto.`,
      String.raw`Converta ângulos em arcos: inscrito = metade; dentro = semissoma; fora = semidiferença.`,
      String.raw`Segmentos se cruzando no círculo ⇒ potência de ponto (ou triângulos semelhantes).`,
    ],
    erros: [
      String.raw`Na secante, usar $PA\cdot AB$ em vez de $PA\cdot PB$.`,
      String.raw`Esquecer os três casos (centro sobre o lado, dentro, fora) na prova do ângulo inscrito.`,
      String.raw`Confundir medida angular do arco (graus) com comprimento do arco.`,
      String.raw`Achar que todo paralelogramo ou losango é inscritível (só retângulos; entre trapézios, só os isósceles).`,
    ],
  },
};
