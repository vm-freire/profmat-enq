// Banco de questões INÉDITAS no estilo do ENQ (PROFMAT) — Geometria (MA13).
// Não são questões de provas reais: foram elaboradas no mesmo formato, temas e nível.

// ---------- Figuras ----------
const T = (x, y, s) => '<text x="' + x + '" y="' + y + '" fill="currentColor" stroke="none" font-size="13">' + s + '</text>';

const figParalelas = `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
<g stroke="currentColor" stroke-width="2" fill="none">
<line x1="20" y1="50" x2="380" y2="50"/><line x1="20" y1="140" x2="380" y2="140"/>
<line x1="120" y1="185" x2="285" y2="10" stroke="var(--accent)"/>
</g>` + T(360, 42, 'r') + T(360, 132, 's') + T(250, 72, '3x + 10°') + T(105, 130, '5x − 30°') + T(290, 22, 't') + `</svg>`;

const figBico = `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
<g stroke="currentColor" stroke-width="2" fill="none">
<line x1="20" y1="30" x2="380" y2="30"/><line x1="20" y1="170" x2="380" y2="170"/>
<polyline points="60,30 230,100 60,170" stroke="var(--accent)"/>
</g>
<circle cx="230" cy="100" r="3" fill="var(--accent)"/>` + T(360, 22, 'r') + T(360, 162, 's') + T(52, 22, 'A') + T(52, 190, 'B') + T(238, 104, 'P') +
  T(100, 48, '35°') + T(100, 162, '48°') + T(198, 104, 'x') + `</svg>`;

const figEstrela = `<svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg">
<polygon points="150,15 202.9,177.8 64.4,77.2 235.6,77.2 97.1,177.8" stroke="var(--accent)" stroke-width="2" fill="none"/>` +
  T(145, 11, 'A') + T(240, 77, 'B') + T(205, 193, 'C') + T(85, 193, 'D') + T(48, 77, 'E') + `</svg>`;

const figTrapezioMedios = `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
<g stroke="currentColor" stroke-width="2" fill="none">
<polygon points="40,160 360,160 300,40 100,40"/>
<line x1="40" y1="160" x2="300" y2="40" stroke-dasharray="5 4"/><line x1="360" y1="160" x2="100" y2="40" stroke-dasharray="5 4"/>
<line x1="170" y1="100" x2="230" y2="100" stroke="var(--accent)" stroke-width="3"/>
</g>
<circle cx="170" cy="100" r="3" fill="var(--accent)"/><circle cx="230" cy="100" r="3" fill="var(--accent)"/>` +
  T(28, 178, 'A') + T(362, 178, 'B') + T(302, 34, 'C') + T(88, 34, 'D') + T(160, 92, 'M') + T(234, 92, 'N') + T(190, 178, '16') + T(192, 32, '10') + `</svg>`;

const figVarignon = `<svg viewBox="0 0 380 200" xmlns="http://www.w3.org/2000/svg">
<g stroke="currentColor" stroke-width="2" fill="none">
<polygon points="40,150 200,180 330,60 120,30"/>
<line x1="40" y1="150" x2="330" y2="60" stroke-dasharray="4 4" stroke-width="1"/>
<line x1="200" y1="180" x2="120" y2="30" stroke-dasharray="4 4" stroke-width="1"/>
<polygon points="120,165 265,120 225,45 80,90" stroke="var(--accent)"/>
</g>` + T(26, 156, 'A') + T(198, 196, 'B') + T(336, 60, 'C') + T(112, 24, 'D') +
  T(114, 184, 'M') + T(272, 128, 'N') + T(226, 38, 'P') + T(62, 88, 'Q') + `</svg>`;

const figTales = `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
<g stroke="currentColor" stroke-width="2" fill="none">
<line x1="20" y1="20" x2="380" y2="20"/><line x1="20" y1="80" x2="380" y2="80"/><line x1="20" y1="170" x2="380" y2="170"/>
<line x1="80" y1="5" x2="150" y2="190" stroke="var(--accent)"/><line x1="300" y1="5" x2="230" y2="190" stroke="var(--accent)"/>
</g>` + T(370, 14, 'a') + T(370, 74, 'b') + T(370, 164, 'c') +
  T(48, 56, 'x + 1') + T(56, 132, '2x − 2') + T(286, 56, '6') + T(262, 132, '9') + `</svg>`;

const figQuadradoTriangulo = `<svg viewBox="0 0 400 230" xmlns="http://www.w3.org/2000/svg">
<g stroke="currentColor" stroke-width="2" fill="none">
<polygon points="50,210 350,210 150,10"/>
<rect x="110" y="90" width="120" height="120" stroke="var(--accent)"/>
<line x1="150" y1="10" x2="150" y2="210" stroke-dasharray="4 4" stroke-width="1"/>
</g>` + T(190, 226, '12') + T(155, 60, '8') + T(176, 155, 'ℓ') + `</svg>`;

const figAlturaHip = `<svg viewBox="0 0 330 200" xmlns="http://www.w3.org/2000/svg">
<g stroke="currentColor" stroke-width="2" fill="none">
<polygon points="40,170 290,170 130,50"/>
<line x1="130" y1="50" x2="130" y2="170" stroke="var(--accent)"/>
<polyline points="130,160 140,160 140,170" stroke-width="1"/>
</g>` + T(26, 186, 'B') + T(292, 186, 'C') + T(124, 42, 'A') + T(126, 188, 'H') +
  T(80, 164, '9') + T(205, 164, '16') + T(136, 115, 'h') + `</svg>`;

const figTangenteComum = `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg">
<g stroke="currentColor" stroke-width="2" fill="none">
<circle cx="100" cy="108" r="72"/><circle cx="196" cy="148" r="32"/>
<line x1="10" y1="180" x2="310" y2="180"/>
<line x1="100" y1="180" x2="196" y2="180" stroke="var(--accent)" stroke-width="3"/>
<line x1="100" y1="108" x2="196" y2="148" stroke-dasharray="4 4" stroke-width="1"/>
<line x1="100" y1="108" x2="100" y2="180" stroke-dasharray="4 4" stroke-width="1"/>
<line x1="196" y1="148" x2="196" y2="180" stroke-dasharray="4 4" stroke-width="1"/>
</g>
<circle cx="100" cy="108" r="3" fill="currentColor"/><circle cx="196" cy="148" r="3" fill="currentColor"/>` +
  T(86, 104, 'O') + T(202, 144, 'O′') + T(94, 196, 'T') + T(192, 196, 'T′') + `</svg>`;

const figTangentes = `<svg viewBox="0 0 300 220" xmlns="http://www.w3.org/2000/svg">
<g stroke="currentColor" stroke-width="2" fill="none">
<circle cx="150" cy="110" r="70"/>
<line x1="150" y1="110" x2="195" y2="56.4"/><line x1="150" y1="110" x2="195" y2="163.6"/>
<polyline points="195,56.4 258.9,110 195,163.6" stroke="var(--accent)"/>
</g>
<circle cx="150" cy="110" r="3" fill="currentColor"/>` +
  T(134, 114, 'O') + T(192, 48, 'A') + T(192, 180, 'B') + T(264, 114, 'P') + T(160, 114, '100°') + `</svg>`;

const figPotencia = `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg">
<g stroke="currentColor" stroke-width="2" fill="none">
<circle cx="200" cy="110" r="60"/>
<line x1="40" y1="110" x2="260" y2="110"/>
<line x1="40" y1="110" x2="177.5" y2="54.4" stroke="var(--accent)"/>
</g>
<circle cx="40" cy="110" r="3" fill="currentColor"/>` +
  T(26, 114, 'P') + T(130, 128, 'A') + T(264, 128, 'B') + T(172, 46, 'T') + `</svg>`;

const figSecantes = `<svg viewBox="0 0 320 220" xmlns="http://www.w3.org/2000/svg">
<g stroke="currentColor" stroke-width="2" fill="none">
<circle cx="220" cy="110" r="70"/>
<line x1="102.6" y1="110" x2="260.2" y2="52.7"/><line x1="102.6" y1="110" x2="260.2" y2="167.3"/>
<path d="M 260.2 52.7 A 70 70 0 0 1 260.2 167.3" stroke="var(--accent)" stroke-width="3"/>
<path d="M 152.4 91.9 A 70 70 0 0 0 152.4 128.1" stroke="var(--accent)" stroke-width="3"/>
</g>` + T(86, 114, 'P') + T(146, 84, 'A') + T(146, 146, 'C') + T(258, 44, 'B') + T(258, 184, 'D') +
  T(294, 114, '110°') + T(160, 114, '30°') + `</svg>`;

const figBissetriz = `<svg viewBox="0 0 380 200" xmlns="http://www.w3.org/2000/svg">
<g stroke="currentColor" stroke-width="2" fill="none">
<polygon points="120,30 40,180 340,180"/>
<line x1="120" y1="30" x2="160" y2="180" stroke="var(--accent)"/>
</g>` + T(114, 22, 'A') + T(26, 194, 'B') + T(342, 194, 'C') + T(156, 196, 'D') +
  T(62, 100, '6') + T(236, 100, '9') + T(240, 196, '10') + `</svg>`;

const figSegmento = `<svg viewBox="0 0 300 220" xmlns="http://www.w3.org/2000/svg">
<path d="M 190 50.7 A 80 80 0 0 0 110 50.7 Z" fill="var(--accent)" fill-opacity="0.3" stroke="none"/>
<g stroke="currentColor" stroke-width="2" fill="none">
<circle cx="150" cy="120" r="80"/>
<polygon points="150,120 190,50.7 110,50.7"/>
</g>
<circle cx="150" cy="120" r="3" fill="currentColor"/>` +
  T(144, 138, 'O') + T(194, 46, 'A') + T(96, 46, 'B') + T(140, 98, '60°') + `</svg>`;

const figQuartos = `<svg viewBox="0 0 300 230" xmlns="http://www.w3.org/2000/svg">
<path d="M150 10 A100 100 0 0 0 250 110 A100 100 0 0 0 150 210 A100 100 0 0 0 50 110 A100 100 0 0 0 150 10 Z" fill="var(--accent)" fill-opacity="0.3" stroke="var(--accent)" stroke-width="2"/>
<rect x="50" y="10" width="200" height="200" stroke="currentColor" stroke-width="2" fill="none"/>` + T(146, 226, '4') + `</svg>`;

const figCone = `<svg viewBox="0 0 260 220" xmlns="http://www.w3.org/2000/svg">
<g stroke="currentColor" stroke-width="2" fill="none">
<ellipse cx="130" cy="180" rx="75" ry="20"/>
<line x1="55" y1="180" x2="130" y2="30"/><line x1="205" y1="180" x2="130" y2="30"/>
<line x1="130" y1="30" x2="130" y2="180" stroke-dasharray="4 4" stroke="var(--accent)"/>
<line x1="130" y1="180" x2="205" y2="180" stroke="var(--accent)"/>
</g>` + T(136, 110, 'h = 4') + T(150, 174, 'r = 3') + T(176, 100, 'g') + `</svg>`;

const figMediana = `<svg viewBox="0 0 360 280" xmlns="http://www.w3.org/2000/svg">
<g stroke="currentColor" stroke-width="2" fill="none">
<polygon points="120,30 40,150 300,150"/>
<line x1="120" y1="30" x2="220" y2="270" stroke="var(--accent)"/>
<polyline points="40,150 220,270 300,150" stroke-dasharray="5 4"/>
</g>` + T(114, 22, 'A') + T(26, 160, 'B') + T(304, 160, 'C') + T(176, 146, 'M') + T(226, 274, 'D') + `</svg>`;

const figTetraedro = `<svg viewBox="0 0 260 220" xmlns="http://www.w3.org/2000/svg">
<g stroke="currentColor" stroke-width="2" fill="none">
<polygon points="40,180 200,190 130,20"/>
<line x1="40" y1="180" x2="230" y2="140" stroke-dasharray="5 4"/>
<line x1="230" y1="140" x2="200" y2="190"/><line x1="230" y1="140" x2="130" y2="20"/>
<line x1="130" y1="20" x2="157" y2="170" stroke="var(--accent)" stroke-dasharray="4 4"/>
</g>
<circle cx="157" cy="170" r="3" fill="var(--accent)"/>` +
  T(124, 14, 'V') + T(26, 190, 'A') + T(200, 206, 'B') + T(236, 140, 'C') + T(162, 168, 'G') + `</svg>`;

// ---------- Questões ----------
export default [
  // ===================== MÓDULO 1 — ÂNGULOS =====================
  {
    id: 'ge-enq-001', modulo: 'angulos', tipo: 'mc', categoria: 'calculo', dificuldade: 1, valor: 1,
    enunciado: String.raw`Na figura, as retas $r$ e $s$ são paralelas e $t$ é uma transversal. Os ângulos indicados, de medidas $3x+10^\circ$ e $5x-30^\circ$, são alternos internos. A medida do ângulo **obtuso** formado por $t$ e $r$ é:`,
    figura: figParalelas,
    opcoes: [String.raw`$70^\circ$`, String.raw`$100^\circ$`, String.raw`$110^\circ$`, String.raw`$120^\circ$`, String.raw`$140^\circ$`],
    correta: 2,
    solucao: String.raw`Ângulos alternos internos determinados por uma transversal em duas paralelas são congruentes: $3x+10 = 5x-30 \Rightarrow 2x = 40 \Rightarrow x = 20$. Logo o ângulo agudo mede $3\cdot 20+10 = 70^\circ$ e o obtuso, seu suplemento, mede $180^\circ - 70^\circ = 110^\circ$.`,
  },
  {
    id: 'ge-enq-002', modulo: 'angulos', tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: String.raw`Na figura, $r \parallel s$, o segmento $PA$ forma com $r$ um ângulo de $35^\circ$ e o segmento $PB$ forma com $s$ um ângulo de $48^\circ$ (ambos medidos do lado em que está $P$). A medida $x$ do ângulo $\angle APB$ é:`,
    figura: figBico,
    opcoes: [String.raw`$13^\circ$`, String.raw`$48^\circ$`, String.raw`$83^\circ$`, String.raw`$97^\circ$`, String.raw`$145^\circ$`],
    correta: 2,
    solucao: String.raw`Trace por $P$ a reta $u$ paralela a $r$ (e portanto a $s$). Ela divide $\angle APB$ em dois ângulos. O de cima é alterno interno ao ângulo de $35^\circ$ (transversal $PA$, paralelas $r$ e $u$), logo mede $35^\circ$; o de baixo é alterno interno ao de $48^\circ$ (transversal $PB$, paralelas $u$ e $s$), logo mede $48^\circ$. Assim $x = 35^\circ + 48^\circ = 83^\circ$.`,
  },
  {
    id: 'ge-enq-003', modulo: 'angulos', tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: String.raw`Em um triângulo $ABC$, o ângulo $\hat{A}$ mede $64^\circ$. As bissetrizes internas dos ângulos $\hat{B}$ e $\hat{C}$ encontram-se no ponto $I$. A medida do ângulo $\angle BIC$ é:`,
    opcoes: [String.raw`$116^\circ$`, String.raw`$118^\circ$`, String.raw`$122^\circ$`, String.raw`$128^\circ$`, String.raw`$132^\circ$`],
    correta: 2,
    solucao: String.raw`No triângulo $BIC$: $\angle BIC = 180^\circ - \frac{\hat{B}}{2} - \frac{\hat{C}}{2} = 180^\circ - \frac{\hat B + \hat C}{2}$. Como $\hat B + \hat C = 180^\circ - \hat A$, obtemos $\angle BIC = 180^\circ - \frac{180^\circ - \hat A}{2} = 90^\circ + \frac{\hat A}{2} = 90^\circ + 32^\circ = 122^\circ$.`,
  },
  {
    id: 'ge-enq-004', modulo: 'angulos', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.25,
    enunciado: String.raw`Use apenas o postulado das paralelas (por um ponto fora de uma reta passa uma única paralela a ela) e as propriedades dos ângulos formados por paralelas e transversais.`,
    itens: [
      {
        enunciado: String.raw`(a) Prove que a soma dos ângulos internos de qualquer triângulo é $180^\circ$.`, valor: 0.75,
        solucao: String.raw`Seja $ABC$ um triângulo e seja $r$ a (única) reta por $A$ paralela a $BC$. Sobre $r$ marque $D$ e $E$ em lados opostos de $A$, com $D$ do lado de $B$ e $E$ do lado de $C$. A reta $AB$ é transversal às paralelas $r$ e $BC$: logo $\angle DAB = \angle ABC$ (alternos internos). Analogamente, com a transversal $AC$, $\angle EAC = \angle ACB$. Os ângulos $\angle DAB$, $\angle BAC$ e $\angle CAE$ são consecutivos e juntos formam o ângulo raso $\angle DAE$, de $180^\circ$. Portanto $\hat B + \hat A + \hat C = 180^\circ$.`,
      },
      {
        enunciado: String.raw`(b) Conclua que todo ângulo externo de um triângulo é igual à soma dos dois ângulos internos não adjacentes a ele.`, valor: 0.5,
        solucao: String.raw`O ângulo externo em $C$, digamos $\hat{e}_C$, é suplementar do interno: $\hat e_C = 180^\circ - \hat C$. Pelo item (a), $180^\circ - \hat C = \hat A + \hat B$. Logo $\hat e_C = \hat A + \hat B$.`,
      },
    ],
    rubrica: ['0,25: constrói a paralela por um vértice e justifica sua existência/unicidade', '0,25: identifica corretamente os dois pares de alternos internos', '0,25: conclui usando o ângulo raso', '0,5: item (b) com a relação de suplementaridade e uso de (a)'],
    solucao: String.raw`A ideia central é transportar os ângulos $\hat B$ e $\hat C$ para o vértice $A$ usando alternos internos; a soma $180^\circ$ depende essencialmente do postulado das paralelas (em geometrias não euclidianas ela falha).`,
  },
  {
    id: 'ge-enq-005', modulo: 'angulos', tipo: 'mc', categoria: 'conceito', dificuldade: 3, valor: 1,
    enunciado: String.raw`A figura mostra uma estrela de cinco pontas $A, B, C, D, E$, formada pelos segmentos $AC$, $CE$, $EB$, $BD$ e $DA$ (o pentágono interno não precisa ser regular). A soma $\hat A + \hat B + \hat C + \hat D + \hat E$ dos ângulos das cinco pontas é:`,
    figura: figEstrela,
    opcoes: [String.raw`$180^\circ$`, String.raw`$270^\circ$`, String.raw`$360^\circ$`, String.raw`$540^\circ$`, String.raw`depende do formato da estrela`],
    correta: 0,
    solucao: String.raw`Sejam $P = AC \cap BE$ e $Q = AD \cap BE$ (dois vértices do pentágono interno). No triângulo $PCE$, o ângulo $\angle APQ$ é externo no vértice $P$, logo $\angle APQ = \hat C + \hat E$. No triângulo $QDB$, o ângulo $\angle AQP$ é externo no vértice $Q$, logo $\angle AQP = \hat D + \hat B$. Somando os ângulos do triângulo $APQ$: $\hat A + (\hat C + \hat E) + (\hat B + \hat D) = 180^\circ$. A soma é sempre $180^\circ$.`,
  },
  {
    id: 'ge-enq-006', modulo: 'angulos', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
    enunciado: String.raw`Seja $ABC$ um triângulo. A bissetriz interna do ângulo $\hat B$ e a bissetriz do ângulo externo em $C$ encontram-se em um ponto $E$.`,
    itens: [
      {
        enunciado: String.raw`(a) Prove que $\angle BEC = \dfrac{\hat A}{2}$.`, valor: 0.75,
        solucao: String.raw`Seja $\hat e_C$ o ângulo externo em $C$ (formado por $CA$ e o prolongamento de $BC$ além de $C$). Pelo teorema do ângulo externo, $\hat e_C = \hat A + \hat B$. A semirreta $CE$ divide $\hat e_C$ ao meio, de modo que o ângulo entre $CE$ e o prolongamento de $BC$ mede $\frac{\hat A + \hat B}{2}$. Esse ângulo é ângulo externo do triângulo $BCE$ no vértice $C$, logo é igual à soma dos internos não adjacentes: $\frac{\hat A+\hat B}{2} = \angle EBC + \angle BEC = \frac{\hat B}{2} + \angle BEC$. Portanto $\angle BEC = \frac{\hat A}{2}$.`,
      },
      {
        enunciado: String.raw`(b) Se $\hat A = 90^\circ$ e $\hat B = 50^\circ$, calcule $\angle BEC$ e $\angle BCE$.`, valor: 0.5,
        solucao: String.raw`Por (a), $\angle BEC = 45^\circ$. Temos $\hat C = 40^\circ$ e $\hat e_C = 140^\circ$, de modo que $\angle ACE = 70^\circ$ e $\angle BCE = \hat C + 70^\circ = 110^\circ$. Conferindo no triângulo $BCE$: $25^\circ + 110^\circ + 45^\circ = 180^\circ$.`,
      },
    ],
    rubrica: ['0,25: aplica o teorema do ângulo externo em $ABC$', '0,25: aplica o teorema do ângulo externo em $BCE$', '0,25: conclui que o ângulo $BEC$ mede metade de $\\hat A$', '0,5: cálculos corretos do item (b)'],
    solucao: String.raw`Questão típica de "perseguição de ângulos": o segredo é usar duas vezes o teorema do ângulo externo, em triângulos diferentes que compartilham o vértice $C$.`,
  },

  // ===================== MÓDULO 2 — CONGRUÊNCIA =====================
  {
    id: 'ge-enq-007', modulo: 'congruencia', tipo: 'mc', categoria: 'conceito', dificuldade: 1, valor: 1,
    enunciado: String.raw`Dois triângulos têm dois lados respectivamente congruentes e mais um par de elementos correspondentes congruentes. Qual das condições abaixo **não** garante, por si só, que os triângulos sejam congruentes?`,
    opcoes: [
      String.raw`O ângulo compreendido entre os dois lados é congruente (LAL).`,
      String.raw`O terceiro lado é congruente (LLL).`,
      String.raw`Um ângulo oposto a um dos lados dados é congruente, sem outra informação (LLA).`,
      String.raw`Os triângulos são retângulos e os lados dados são a hipotenusa e um cateto.`,
      String.raw`O ângulo oposto ao **maior** dos dois lados dados é congruente.`,
    ],
    correta: 2,
    solucao: String.raw`LAL e LLL são casos de congruência. O caso "hipotenusa–cateto" e o caso LLA com o ângulo oposto ao maior dos dois lados são válidos (a construção é única). Em geral, porém, LLA admite dois triângulos não congruentes: fixados $AB$ e o ângulo $\hat A$, a circunferência de centro $B$ e raio $BC$ pode cortar a outra semirreta em dois pontos.`,
  },
  {
    id: 'ge-enq-008', modulo: 'congruencia', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.25,
    enunciado: String.raw`Seja $ABC$ um triângulo.`,
    itens: [
      {
        enunciado: String.raw`(a) Prove que, se $AB = AC$, então $\hat B = \hat C$.`, valor: 0.5,
        solucao: String.raw`Seja $D$ o ponto onde a bissetriz de $\hat A$ corta $BC$. Nos triângulos $ABD$ e $ACD$: $AB = AC$ (hipótese), $\angle BAD = \angle CAD$ (bissetriz) e $AD$ é comum. Por LAL, $\triangle ABD \cong \triangle ACD$, logo $\hat B = \hat C$ (ângulos correspondentes).`,
      },
      {
        enunciado: String.raw`(b) Prove a recíproca: se $\hat B = \hat C$, então $AB = AC$.`, valor: 0.5,
        solucao: String.raw`Considere a correspondência $A \leftrightarrow A$, $B \leftrightarrow C$, $C \leftrightarrow B$ entre o triângulo $ABC$ e ele mesmo. Temos $\hat B = \hat C$, $BC = CB$ e $\hat C = \hat B$. Por ALA, $\triangle ABC \cong \triangle ACB$, e portanto $AB = AC$ (lados correspondentes).`,
      },
      {
        enunciado: String.raw`(c) Conclua que, em um triângulo isósceles de base $BC$, a bissetriz de $\hat A$ é também mediana e altura.`, valor: 0.25,
        solucao: String.raw`Da congruência em (a): $BD = DC$ (logo $AD$ é mediana) e $\angle ADB = \angle ADC$; como esses ângulos são suplementares, cada um mede $90^\circ$ (logo $AD$ é altura).`,
      },
    ],
    rubrica: ['0,5: (a) caso LAL corretamente identificado', '0,5: (b) caso ALA (ou argumento equivalente)', '0,25: (c) conclusão sobre mediana e altura'],
    solucao: String.raw`Na recíproca (b), a congruência do triângulo com ele mesmo (com vértices trocados) evita construções auxiliares.`,
  },
  {
    id: 'ge-enq-009', modulo: 'congruencia', tipo: 'mc', categoria: 'calculo', dificuldade: 1, valor: 1,
    enunciado: String.raw`Dois lados de um triângulo medem $7$ cm e $12$ cm. Quantos valores **inteiros** (em cm) pode assumir a medida do terceiro lado?`,
    opcoes: ['$11$', '$12$', '$13$', '$18$', '$19$'],
    correta: 2,
    solucao: String.raw`Pela desigualdade triangular, $|12 - 7| < c < 12 + 7$, isto é, $5 < c < 19$. Os inteiros possíveis são $6, 7, \dots, 18$: são $18 - 6 + 1 = 13$ valores.`,
  },
  {
    id: 'ge-enq-010', modulo: 'congruencia', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.25,
    enunciado: String.raw`Sejam $A$ e $B$ pontos distintos do plano e $m$ a mediatriz do segmento $AB$ (a reta perpendicular a $AB$ pelo seu ponto médio $M$).`,
    itens: [
      {
        enunciado: String.raw`(a) Prove que todo ponto $P \in m$ satisfaz $PA = PB$.`, valor: 0.5,
        solucao: String.raw`Se $P = M$, nada a provar. Caso contrário, nos triângulos $PMA$ e $PMB$: $MA = MB$, $\angle PMA = \angle PMB = 90^\circ$ e $PM$ é comum. Por LAL, são congruentes; logo $PA = PB$.`,
      },
      {
        enunciado: String.raw`(b) Prove que, se $PA = PB$, então $P \in m$.`, valor: 0.5,
        solucao: String.raw`Se $P \in AB$, então $P$ é o ponto médio $M$, que está em $m$. Se $P \notin AB$, nos triângulos $PMA$ e $PMB$ temos $PA = PB$, $MA = MB$ e $PM$ comum; por LLL são congruentes, logo $\angle PMA = \angle PMB$. Sendo suplementares, ambos medem $90^\circ$, isto é, $PM \perp AB$, e a reta $PM$ é a mediatriz: $P \in m$.`,
      },
      {
        enunciado: String.raw`(c) Deduza que as mediatrizes dos lados de um triângulo são concorrentes.`, valor: 0.25,
        solucao: String.raw`As mediatrizes de $AB$ e $BC$ não são paralelas (pois $AB$ e $BC$ não são paralelos), logo se cortam em $O$. Por (a), $OA = OB$ e $OB = OC$; então $OA = OC$ e, por (b), $O$ está na mediatriz de $AC$.`,
      },
    ],
    rubrica: ['0,5: (a) LAL com ângulos retos', '0,5: (b) LLL e argumento dos ângulos suplementares, incluindo o caso de P sobre AB', '0,25: (c) concorrência'],
    solucao: String.raw`A mediatriz é o lugar geométrico dos pontos equidistantes de $A$ e $B$; as duas inclusões precisam ser provadas.`,
  },
  {
    id: 'ge-enq-011', modulo: 'congruencia', tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: String.raw`Quantos triângulos, dois a dois não congruentes, têm lados de medidas inteiras e perímetro $20$?`,
    opcoes: ['$6$', '$7$', '$8$', '$9$', '$10$'],
    correta: 2,
    solucao: String.raw`Procuramos $a \le b \le c$ inteiros com $a+b+c = 20$ e $a + b > c$, isto é, $c < 10$. Como $c \ge 20/3$, temos $c \in \{7, 8, 9\}$.
- $c = 9$: $a + b = 11$, $a \le b \le 9$: $(2,9),(3,8),(4,7),(5,6)$ → 4.
- $c = 8$: $a + b = 12$, $b \le 8$: $(4,8),(5,7),(6,6)$ → 3.
- $c = 7$: $a + b = 13$, $b \le 7$: $(6,7)$ → 1.

Total: $4 + 3 + 1 = 8$ (por LLL, triplas distintas dão triângulos não congruentes).`,
  },
  {
    id: 'ge-enq-012', modulo: 'congruencia', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
    enunciado: String.raw`Seja $ABC$ um triângulo e $AM$ a mediana relativa ao lado $BC$. Prolongue $AM$ até $D$ de modo que $MD = AM$ (ver figura).`,
    figura: figMediana,
    itens: [
      {
        enunciado: String.raw`(a) Prove que $\triangle AMB \cong \triangle DMC$ e conclua que $CD = AB$.`, valor: 0.5,
        solucao: String.raw`$MB = MC$ ($M$ é ponto médio), $MA = MD$ (construção) e $\angle AMB = \angle DMC$ (opostos pelo vértice). Por LAL, $\triangle AMB \cong \triangle DMC$, logo $CD = AB$.`,
      },
      {
        enunciado: String.raw`(b) Prove que $AM < \dfrac{AB + AC}{2}$.`, valor: 0.75,
        solucao: String.raw`O triângulo $ACD$ não é degenerado: se $A$, $C$, $D$ fossem colineares, $M$ (na reta $AD$) e então $B$ (na reta $CM$) também estariam nessa reta. A desigualdade triangular em $ACD$ dá $AD < AC + CD$. Como $AD = 2AM$ e $CD = AB$ (item a): $2AM < AC + AB$, ou seja, $AM < \frac{AB + AC}{2}$.`,
      },
    ],
    rubrica: ['0,5: congruência LAL com justificativa dos três elementos', '0,25: usa desigualdade triangular no triângulo ACD', '0,5: substitui AD = 2AM e CD = AB e conclui'],
    solucao: String.raw`"Duplicar a mediana" é uma construção clássica: transforma uma informação sobre a mediana em uma informação sobre um triângulo com lados conhecidos.`,
  },

  // ===================== MÓDULO 3 — POLÍGONOS =====================
  {
    id: 'ge-enq-013', modulo: 'poligonos', tipo: 'mc', categoria: 'calculo', dificuldade: 1, valor: 1,
    enunciado: String.raw`Cada ângulo interno de um polígono regular mede $150^\circ$. O número de diagonais desse polígono é:`,
    opcoes: ['$12$', '$35$', '$44$', '$54$', '$66$'],
    correta: 3,
    solucao: String.raw`O ângulo externo mede $180^\circ - 150^\circ = 30^\circ$; como a soma dos externos é $360^\circ$, $n = 360/30 = 12$. Número de diagonais: $d = \frac{n(n-3)}{2} = \frac{12 \cdot 9}{2} = 54$.`,
  },
  {
    id: 'ge-enq-014', modulo: 'poligonos', tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: String.raw`Um polígono convexo tem número de diagonais igual ao quádruplo do seu número de lados. A soma dos seus ângulos internos é:`,
    opcoes: [String.raw`$1260^\circ$`, String.raw`$1440^\circ$`, String.raw`$1620^\circ$`, String.raw`$1800^\circ$`, String.raw`$1980^\circ$`],
    correta: 2,
    solucao: String.raw`$\frac{n(n-3)}{2} = 4n \Rightarrow n - 3 = 8 \Rightarrow n = 11$ (pois $n \neq 0$). Soma dos internos: $(n-2)\cdot 180^\circ = 9 \cdot 180^\circ = 1620^\circ$.`,
  },
  {
    id: 'ge-enq-015', modulo: 'poligonos', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.25,
    enunciado: String.raw`Seja $ABCD$ um quadrilátero convexo cujas diagonais $AC$ e $BD$ se cortam em $O$.`,
    itens: [
      {
        enunciado: String.raw`(a) Prove que, se $O$ é ponto médio de $AC$ e de $BD$, então $ABCD$ é um paralelogramo.`, valor: 0.75,
        solucao: String.raw`Nos triângulos $AOB$ e $COD$: $OA = OC$, $OB = OD$ e $\angle AOB = \angle COD$ (opostos pelo vértice). Por LAL são congruentes, logo $\angle OAB = \angle OCD$. Esses ângulos são alternos internos para as retas $AB$ e $CD$ com a transversal $AC$; portanto $AB \parallel CD$. Do mesmo modo, $\triangle AOD \cong \triangle COB$ dá $\angle OAD = \angle OCB$ e $AD \parallel BC$. Com os dois pares de lados opostos paralelos, $ABCD$ é paralelogramo.`,
      },
      {
        enunciado: String.raw`(b) Prove que um paralelogramo com diagonais congruentes é um retângulo.`, valor: 0.5,
        solucao: String.raw`No paralelogramo $ABCD$, $AB = DC$. Nos triângulos $ABC$ e $DCB$: $AB = DC$, $BC$ comum e $AC = DB$ (hipótese). Por LLL, $\angle ABC = \angle DCB$. Mas, como $AB \parallel DC$, esses ângulos são colaterais internos e somam $180^\circ$; logo cada um mede $90^\circ$. Um paralelogramo com um ângulo reto tem todos os ângulos retos: é retângulo.`,
      },
    ],
    rubrica: ['0,25: congruência dos triângulos AOB e COD', '0,25: alternos internos implicam AB paralelo a CD', '0,25: segundo par de lados paralelos', '0,5: (b) LLL + colaterais internos'],
    solucao: String.raw`Caracterizações de paralelogramos são cobradas com frequência: lados opostos paralelos, lados opostos congruentes, ângulos opostos congruentes, diagonais que se bissectam, um par de lados opostos paralelos e congruentes.`,
  },
  {
    id: 'ge-enq-016', modulo: 'poligonos', tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: String.raw`No trapézio $ABCD$ da figura, as bases medem $AB = 16$ e $CD = 10$. Sendo $M$ e $N$ os pontos médios das diagonais $AC$ e $BD$, a medida de $MN$ é:`,
    figura: figTrapezioMedios,
    opcoes: ['$2$', '$3$', '$5$', '$6$', '$13$'],
    correta: 1,
    solucao: String.raw`Seja $P$ o ponto médio de $AD$. No triângulo $ADC$, $PM$ é base média: $PM \parallel DC$ e $PM = \frac{10}{2} = 5$. No triângulo $DAB$, $PN$ é base média: $PN \parallel AB$ e $PN = \frac{16}{2} = 8$. Como $AB \parallel DC$, as retas $PM$ e $PN$ coincidem (única paralela por $P$), com $M$ entre $P$ e $N$. Logo $MN = 8 - 5 = 3 = \frac{16 - 10}{2}$.`,
  },
  {
    id: 'ge-enq-017', modulo: 'poligonos', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.25,
    enunciado: String.raw`Seja $ABCD$ um quadrilátero convexo qualquer e sejam $M$, $N$, $P$, $Q$ os pontos médios de $AB$, $BC$, $CD$ e $DA$, respectivamente (ver figura).`,
    figura: figVarignon,
    itens: [
      {
        enunciado: String.raw`(a) Prove que $MNPQ$ é um paralelogramo.`, valor: 0.75,
        solucao: String.raw`No triângulo $ABC$, $MN$ é base média: $MN \parallel AC$ e $MN = \frac{AC}{2}$. No triângulo $ACD$, $QP$ é base média: $QP \parallel AC$ e $QP = \frac{AC}{2}$. Assim $MN$ e $QP$ são paralelos e congruentes, e um quadrilátero com um par de lados opostos paralelos e congruentes é paralelogramo.`,
      },
      {
        enunciado: String.raw`(b) Prove que o perímetro de $MNPQ$ é igual a $AC + BD$.`, valor: 0.5,
        solucao: String.raw`Pelo item (a), $MN = QP = \frac{AC}{2}$; analogamente (triângulos $ABD$ e $BCD$), $MQ = NP = \frac{BD}{2}$. Perímetro: $2\cdot\frac{AC}{2} + 2 \cdot \frac{BD}{2} = AC + BD$.`,
      },
    ],
    rubrica: ['0,25: enuncia o teorema da base média', '0,5: aplica em dois triângulos com a diagonal comum e conclui o paralelogramo', '0,5: (b) perímetro'],
    solucao: String.raw`Este é o Teorema de Varignon. Observe que a convexidade não é essencial para (a).`,
  },
  {
    id: 'ge-enq-018', modulo: 'poligonos', tipo: 'mc', categoria: 'calculo', dificuldade: 1, valor: 1,
    enunciado: String.raw`Um hexágono regular tem lado $4$. A medida de sua diagonal **menor** (que liga dois vértices separados por exatamente um vértice) é:`,
    opcoes: ['$4$', String.raw`$4\sqrt{2}$`, String.raw`$4\sqrt{3}$`, '$6$', '$8$'],
    correta: 2,
    solucao: String.raw`A diagonal menor $AC$ é a base do triângulo isósceles $ABC$ com $AB = BC = 4$ e $\hat B = 120^\circ$. Pela lei dos cossenos, $AC^2 = 16 + 16 - 2\cdot 16 \cos 120^\circ = 32 + 16 = 48$, logo $AC = 4\sqrt3$. (Alternativamente: $AC$ é o dobro da altura de um triângulo equilátero de lado $4$, ou seja, $2 \cdot 2\sqrt 3$.)`,
  },

  // ===================== MÓDULO 4 — SEMELHANÇA =====================
  {
    id: 'ge-enq-019', modulo: 'semelhanca', tipo: 'mc', categoria: 'calculo', dificuldade: 1, valor: 1,
    enunciado: String.raw`Na figura, as retas $a$, $b$ e $c$ são paralelas e cortam duas transversais. As medidas dos segmentos estão indicadas. O valor de $x$ é:`,
    figura: figTales,
    opcoes: ['$5$', '$6$', '$7$', '$8$', '$9$'],
    correta: 2,
    solucao: String.raw`Pelo Teorema de Tales, $\frac{x+1}{2x-2} = \frac{6}{9}$. Então $9(x+1) = 6(2x - 2) \Rightarrow 9x + 9 = 12x - 12 \Rightarrow x = 7$. (Segmentos: $8$ e $12$, razão $2/3$.)`,
  },
  {
    id: 'ge-enq-020', modulo: 'semelhanca', tipo: 'mc', categoria: 'calculo', dificuldade: 1, valor: 1,
    enunciado: String.raw`Em certo instante, uma pessoa de $1{,}80$ m projeta no chão plano uma sombra de $1{,}20$ m, enquanto um prédio vizinho projeta uma sombra de $18$ m. A altura do prédio é:`,
    opcoes: ['$12$ m', '$21$ m', '$24$ m', '$27$ m', '$30$ m'],
    correta: 3,
    solucao: String.raw`Os raios solares são paralelos, então os triângulos (objeto, sombra, raio) são semelhantes (AA: ângulo reto e mesmo ângulo de incidência). $\frac{h}{18} = \frac{1{,}80}{1{,}20} = 1{,}5 \Rightarrow h = 27$ m.`,
  },
  {
    id: 'ge-enq-021', modulo: 'semelhanca', tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: String.raw`Um triângulo tem base $12$ e altura relativa a essa base igual a $8$. Um quadrado está inscrito no triângulo com um lado sobre a base e os outros dois vértices sobre os outros dois lados (figura). O lado $\ell$ do quadrado mede:`,
    figura: figQuadradoTriangulo,
    opcoes: ['$4$', String.raw`$\frac{24}{5}$`, '$5$', String.raw`$\frac{16}{3}$`, '$6$'],
    correta: 1,
    solucao: String.raw`O lado superior do quadrado é paralelo à base e determina com o vértice um triângulo semelhante ao original, de altura $8 - \ell$ e base $\ell$. Pela semelhança (razão entre bases = razão entre alturas): $\frac{\ell}{12} = \frac{8 - \ell}{8}$. Assim $8\ell = 96 - 12\ell \Rightarrow \ell = \frac{96}{20} = \frac{24}{5}$. Em geral, $\ell = \frac{bh}{b+h}$.`,
  },
  {
    id: 'ge-enq-022', modulo: 'semelhanca', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
    enunciado: String.raw`Seja $ABCD$ um trapézio de bases $AB = a$ e $CD = b$, cujas diagonais se cortam em $P$. A reta paralela às bases passando por $P$ corta $AD$ em $E$ e $BC$ em $F$.`,
    itens: [
      {
        enunciado: String.raw`(a) Prove que $\triangle PAB \sim \triangle PCD$ e que $\dfrac{AP}{PC} = \dfrac{a}{b}$.`, valor: 0.5,
        solucao: String.raw`Como $AB \parallel CD$, $\angle PAB = \angle PCD$ e $\angle PBA = \angle PDC$ (alternos internos, transversais $AC$ e $BD$). Por AA, $\triangle PAB \sim \triangle PCD$, com razão $\frac{AB}{CD} = \frac ab$. Logo $\frac{AP}{PC} = \frac ab$.`,
      },
      {
        enunciado: String.raw`(b) Prove que $EP = PF = \dfrac{ab}{a+b}$ e conclua que $EF = \dfrac{2ab}{a+b}$ (a média harmônica das bases).`, valor: 0.75,
        solucao: String.raw`Por (a), $\frac{AP}{AC} = \frac{a}{a+b}$. No triângulo $ACD$, $EP \parallel DC$, logo $\triangle AEP \sim \triangle ADC$ e $EP = DC \cdot \frac{AP}{AC} = \frac{ab}{a+b}$. Analogamente, $\frac{BP}{BD} = \frac{a}{a+b}$ e, no triângulo $BDC$, $PF \parallel DC$, logo $PF = DC\cdot \frac{BP}{BD} = \frac{ab}{a+b}$. Portanto $EF = \frac{2ab}{a+b}$.`,
      },
    ],
    rubrica: ['0,5: (a) AA com alternos internos e razão', '0,25: razão AP/AC = a/(a+b)', '0,25: semelhança em ACD para EP', '0,25: idem para PF e conclusão'],
    solucao: String.raw`Exemplo: bases $6$ e $12$ dão $EF = \frac{2\cdot 6\cdot 12}{18} = 8$. Note que $P$ é ponto médio de $EF$, fato nada óbvio sem a semelhança.`,
  },
  {
    id: 'ge-enq-023', modulo: 'semelhanca', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.25,
    enunciado: String.raw`Seja $ABC$ um triângulo e $D \in AB$, $E \in AC$ pontos distintos dos vértices tais que $DE \parallel BC$.`,
    itens: [
      {
        enunciado: String.raw`(a) Usando áreas, prove que $\dfrac{AD}{DB} = \dfrac{AE}{EC}$. (Sugestão: compare as áreas dos triângulos $BDE$ e $CDE$.)`, valor: 0.75,
        solucao: String.raw`Os triângulos $BDE$ e $CDE$ têm a base comum $DE$ e alturas iguais, pois $B$ e $C$ estão na reta $BC \parallel DE$; logo $[BDE] = [CDE]$. Os triângulos $ADE$ e $BDE$ têm o mesmo vértice $E$ e bases $AD$, $DB$ sobre a mesma reta, logo $\frac{[ADE]}{[BDE]} = \frac{AD}{DB}$. Analogamente, $\frac{[ADE]}{[CDE]} = \frac{AE}{EC}$. Como $[BDE] = [CDE]$, segue $\frac{AD}{DB} = \frac{AE}{EC}$.`,
      },
      {
        enunciado: String.raw`(b) Se $AD = 6$, $DB = 4$ e $DE = 9$, calcule $BC$ e a razão entre as áreas de $ADE$ e $ABC$.`, valor: 0.5,
        solucao: String.raw`$\triangle ADE \sim \triangle ABC$ (AA, ângulos correspondentes) com razão $\frac{AD}{AB} = \frac{6}{10} = \frac35$. Logo $BC = 9 \cdot \frac53 = 15$, e a razão das áreas é $\left(\frac35\right)^2 = \frac{9}{25}$.`,
      },
    ],
    rubrica: ['0,25: áreas de BDE e CDE iguais, justificado', '0,25: razões de áreas com mesma altura', '0,25: conclusão', '0,5: (b) BC = 15 e razão 9/25'],
    solucao: String.raw`A prova por áreas (como em Euclides) evita qualquer discussão sobre razões irracionais.`,
  },
  {
    id: 'ge-enq-024', modulo: 'semelhanca', tipo: 'mc', categoria: 'calculo', dificuldade: 1, valor: 1,
    enunciado: String.raw`Dois triângulos semelhantes têm áreas na razão $\frac{9}{16}$. Se o perímetro do menor é $30$ cm, o perímetro do maior é:`,
    opcoes: [String.raw`$\frac{160}{3}$ cm`, '$36$ cm', '$40$ cm', '$45$ cm', '$48$ cm'],
    correta: 2,
    solucao: String.raw`A razão entre áreas é o quadrado da razão de semelhança: $k^2 = \frac9{16} \Rightarrow k = \frac34$. Perímetros estão na razão $k$: $\frac{30}{P} = \frac34 \Rightarrow P = 40$ cm.`,
  },

  // ===================== MÓDULO 5 — TRIÂNGULO RETÂNGULO =====================
  {
    id: 'ge-enq-025', modulo: 'triangulo-retangulo', tipo: 'mc', categoria: 'calculo', dificuldade: 1, valor: 1,
    enunciado: String.raw`No triângulo $ABC$, retângulo em $A$, a altura $AH$ divide a hipotenusa em segmentos $BH = 9$ e $HC = 16$. O perímetro do triângulo é:`,
    figura: figAlturaHip,
    opcoes: ['$48$', '$50$', '$55$', '$60$', '$72$'],
    correta: 3,
    solucao: String.raw`$BC = 25$. Relações métricas: $AB^2 = BC \cdot BH = 25\cdot 9 = 225 \Rightarrow AB = 15$; $AC^2 = BC\cdot HC = 25 \cdot 16 = 400 \Rightarrow AC = 20$. Perímetro: $15 + 20 + 25 = 60$. (E $h = \sqrt{9\cdot 16} = 12$.)`,
  },
  {
    id: 'ge-enq-026', modulo: 'triangulo-retangulo', tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: String.raw`Duas circunferências de raios $9$ e $4$ são tangentes exteriormente e ambas tangenciam uma reta nos pontos $T$ e $T'$ (figura). A distância $TT'$ é:`,
    figura: figTangenteComum,
    opcoes: ['$10$', '$12$', '$13$', String.raw`$6\sqrt{5}$`, '$15$'],
    correta: 1,
    solucao: String.raw`$OO' = 9 + 4 = 13$. Os raios $OT$ e $O'T'$ são perpendiculares à reta, logo $OTT'O'$ é um trapézio retângulo. Traçando por $O'$ a paralela à reta, obtemos um triângulo retângulo de hipotenusa $13$ e cateto $9 - 4 = 5$; o outro cateto é $TT' = \sqrt{13^2 - 5^2} = 12$. Em geral, $TT' = 2\sqrt{Rr}$.`,
  },
  {
    id: 'ge-enq-027', modulo: 'triangulo-retangulo', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.25,
    enunciado: String.raw`Seja $ABC$ um triângulo com lados $a = BC$, $b = AC$, $c = AB$.`,
    itens: [
      {
        enunciado: String.raw`(a) Supondo $\hat A = 90^\circ$ e sendo $H$ o pé da altura relativa a $BC$, prove que $\triangle HBA \sim \triangle ABC$ e $\triangle HAC \sim \triangle ABC$, e deduza que $a^2 = b^2 + c^2$.`, valor: 0.75,
        solucao: String.raw`Os triângulos $HBA$ e $ABC$ têm o ângulo $\hat B$ comum e um ângulo reto ($\angle BHA = \angle BAC = 90^\circ$); por AA são semelhantes, com $\frac{BH}{AB} = \frac{AB}{BC}$, ou seja, $c^2 = a \cdot BH$. Analogamente, $HAC$ e $ABC$ têm $\hat C$ comum e um ângulo reto, logo $b^2 = a \cdot HC$. Somando: $b^2 + c^2 = a(BH + HC) = a \cdot a = a^2$ (pois $H$ está entre $B$ e $C$, já que $\hat B$ e $\hat C$ são agudos).`,
      },
      {
        enunciado: String.raw`(b) Prove a recíproca: se $a^2 = b^2 + c^2$, então $\hat A = 90^\circ$.`, valor: 0.5,
        solucao: String.raw`Construa um triângulo $A'B'C'$ retângulo em $A'$ com catetos $A'B' = c$ e $A'C' = b$. Por (a), $B'C'^2 = b^2 + c^2 = a^2$, logo $B'C' = a$. Por LLL, $\triangle ABC \cong \triangle A'B'C'$ e $\hat A = \hat A' = 90^\circ$.`,
      },
    ],
    rubrica: ['0,25: semelhança HBA ~ ABC', '0,25: semelhança HAC ~ ABC', '0,25: soma e conclusão (com H entre B e C)', '0,5: (b) construção + LLL'],
    solucao: String.raw`A recíproca do Teorema de Pitágoras é um exemplo clássico de prova por construção auxiliar e congruência.`,
  },
  {
    id: 'ge-enq-028', modulo: 'triangulo-retangulo', tipo: 'mc', categoria: 'calculo', dificuldade: 1, valor: 1,
    enunciado: String.raw`Os catetos de um triângulo retângulo medem $6$ e $8$. A altura relativa à hipotenusa mede:`,
    opcoes: [String.raw`$\frac{12}{5}$`, '$4$', String.raw`$\frac{24}{5}$`, '$5$', String.raw`$2\sqrt{7}$`],
    correta: 2,
    solucao: String.raw`A hipotenusa é $\sqrt{36+64} = 10$. Pela área: $\frac{6\cdot 8}{2} = \frac{10\cdot h}{2} \Rightarrow h = \frac{48}{10} = \frac{24}5$. (Equivalente a $a h = bc$.)`,
  },
  {
    id: 'ge-enq-029', modulo: 'triangulo-retangulo', tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: String.raw`Uma escada de $2{,}5$ m está apoiada em uma parede vertical, com o pé a $0{,}7$ m da parede, sobre um piso horizontal. Se o topo da escada escorregar $0{,}4$ m para baixo, o pé da escada se afastará da parede:`,
    opcoes: ['$0{,}4$ m', '$0{,}6$ m', '$0{,}8$ m', '$1{,}0$ m', '$1{,}5$ m'],
    correta: 2,
    solucao: String.raw`Inicialmente o topo está a $\sqrt{2{,}5^2 - 0{,}7^2} = \sqrt{6{,}25 - 0{,}49} = \sqrt{5{,}76} = 2{,}4$ m. Depois, a $2{,}0$ m, e o pé fica a $\sqrt{6{,}25 - 4} = \sqrt{2{,}25} = 1{,}5$ m. O pé se afasta $1{,}5 - 0{,}7 = 0{,}8$ m.`,
  },
  {
    id: 'ge-enq-030', modulo: 'triangulo-retangulo', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.25,
    enunciado: String.raw`Seja $ABC$ um triângulo retângulo em $A$, com hipotenusa $a$, catetos $b = AC$ e $c = AB$, altura $h = AH$ e projeções $m = HC$ e $n = BH$ dos catetos sobre a hipotenusa.`,
    itens: [
      {
        enunciado: String.raw`(a) Prove que $h^2 = mn$ e que $ah = bc$.`, valor: 0.75,
        solucao: String.raw`Os triângulos $HBA$ e $HAC$ são retângulos em $H$ e $\angle HAB = 90^\circ - \hat B = \hat C = \angle HCA$. Por AA, $\triangle HBA \sim \triangle HAC$, com $\frac{HB}{HA} = \frac{HA}{HC}$, isto é, $h^2 = mn$. Para $ah = bc$: a área de $ABC$ é $\frac{bc}{2}$ (catetos como base e altura) e também $\frac{ah}{2}$ (hipotenusa e altura relativa); igualando, $ah = bc$.`,
      },
      {
        enunciado: String.raw`(b) Se $a = 10$ e $m = 3{,}6$, calcule $b$, $c$ e $h$.`, valor: 0.5,
        solucao: String.raw`$b^2 = a m = 36 \Rightarrow b = 6$; $n = 10 - 3{,}6 = 6{,}4$ e $c^2 = a n = 64 \Rightarrow c = 8$; $h = \frac{bc}{a} = \frac{48}{10} = 4{,}8$ (confere: $h^2 = 3{,}6 \cdot 6{,}4 = 23{,}04$).`,
      },
    ],
    rubrica: ['0,5: semelhança e h² = mn', '0,25: ah = bc (por áreas ou semelhança)', '0,5: (b) valores corretos'],
    solucao: String.raw`As relações métricas saem todas das três semelhanças entre $ABC$, $HBA$ e $HAC$.`,
  },

  // ===================== MÓDULO 6 — TRIGONOMETRIA =====================
  {
    id: 'ge-enq-031', modulo: 'trigonometria', tipo: 'mc', categoria: 'calculo', dificuldade: 1, valor: 1,
    enunciado: String.raw`Em um triângulo, dois lados medem $5$ e $8$ e o ângulo entre eles mede $60^\circ$. O terceiro lado mede:`,
    opcoes: ['$6$', '$7$', String.raw`$\sqrt{89}$`, String.raw`$\sqrt{129}$`, '$9$'],
    correta: 1,
    solucao: String.raw`Lei dos cossenos: $x^2 = 5^2 + 8^2 - 2\cdot 5 \cdot 8 \cos 60^\circ = 25 + 64 - 40 = 49$, logo $x = 7$.`,
  },
  {
    id: 'ge-enq-032', modulo: 'trigonometria', tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: String.raw`Os lados de um triângulo medem $3$, $5$ e $7$. O maior ângulo desse triângulo mede:`,
    opcoes: [String.raw`$90^\circ$`, String.raw`$105^\circ$`, String.raw`$120^\circ$`, String.raw`$135^\circ$`, String.raw`$150^\circ$`],
    correta: 2,
    solucao: String.raw`O maior ângulo $\theta$ opõe-se ao maior lado, $7$. Pela lei dos cossenos, $49 = 9 + 25 - 30\cos\theta \Rightarrow \cos\theta = \frac{34 - 49}{30} = -\frac12$, logo $\theta = 120^\circ$.`,
  },
  {
    id: 'ge-enq-033', modulo: 'trigonometria', tipo: 'mc', categoria: 'calculo', dificuldade: 1, valor: 1,
    enunciado: String.raw`Em um triângulo $ABC$, $BC = 10$ e $\hat A = 30^\circ$. O raio da circunferência circunscrita ao triângulo mede:`,
    opcoes: ['$5$', String.raw`$5\sqrt3$`, '$10$', String.raw`$10\sqrt{3}$`, '$20$'],
    correta: 2,
    solucao: String.raw`Pela lei dos senos estendida, $\frac{BC}{\operatorname{sen}\hat A} = 2R$, ou seja, $2R = \frac{10}{1/2} = 20$, e $R = 10$.`,
  },
  {
    id: 'ge-enq-034', modulo: 'trigonometria', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.25,
    enunciado: String.raw`Seja $ABC$ um triângulo com $a = BC$, $b = AC$, $c = AB$.`,
    itens: [
      {
        enunciado: String.raw`(a) Prove a lei dos cossenos $a^2 = b^2 + c^2 - 2bc\cos\hat A$ no caso em que $\hat A$ é agudo, usando a altura relativa ao lado $AC$.`, valor: 0.75,
        solucao: String.raw`Seja $H$ o pé da altura por $B$ sobre a reta $AC$ e $h = BH$. No triângulo retângulo $ABH$: $AH = c\cos\hat A$ e $h^2 = c^2 - c^2\cos^2\hat A$. Se $H$ está entre $A$ e $C$ (ou além de $C$), temos $HC = |b - c\cos\hat A|$. No triângulo retângulo $BHC$: $a^2 = h^2 + HC^2 = c^2 - c^2\cos^2\hat A + b^2 - 2bc\cos\hat A + c^2\cos^2\hat A = b^2 + c^2 - 2bc\cos\hat A$. (Como $HC$ aparece ao quadrado, não importa se $H$ está antes ou depois de $C$; e se $H = C$ a conta também vale.)`,
      },
      {
        enunciado: String.raw`(b) Deduza que, em um paralelogramo de lados $x$ e $y$ e diagonais $d_1$ e $d_2$, vale $d_1^2 + d_2^2 = 2(x^2 + y^2)$.`, valor: 0.5,
        solucao: String.raw`Sejam $\theta$ e $180^\circ - \theta$ dois ângulos consecutivos do paralelogramo. Cada diagonal é o terceiro lado de um triângulo de lados $x$, $y$: $d_1^2 = x^2 + y^2 - 2xy\cos\theta$ e $d_2^2 = x^2 + y^2 - 2xy\cos(180^\circ-\theta) = x^2 + y^2 + 2xy\cos\theta$. Somando, $d_1^2 + d_2^2 = 2(x^2+y^2)$.`,
      },
    ],
    rubrica: ['0,25: altura e projeção $c\\cos\\hat A$', '0,5: Pitágoras nos dois triângulos retângulos e simplificação', '0,5: (b) aplicação aos dois ângulos suplementares'],
    solucao: String.raw`A lei dos cossenos generaliza Pitágoras: o termo $-2bc\cos\hat A$ "corrige" o fato de o ângulo não ser reto.`,
  },
  {
    id: 'ge-enq-035', modulo: 'trigonometria', tipo: 'mc', categoria: 'calculo', dificuldade: 3, valor: 1,
    enunciado: String.raw`Os lados de um triângulo $ABC$ medem $AB = 7$, $BC = 8$ e $AC = 9$. A mediana relativa ao lado $BC$ mede:`,
    opcoes: ['$6$', String.raw`$\sqrt{41}$`, '$7$', String.raw`$2\sqrt{13}$`, String.raw`$\sqrt{57}$`],
    correta: 2,
    solucao: String.raw`Seja $M$ o ponto médio de $BC$ ($BM = MC = 4$) e $\theta = \angle AMB$. Lei dos cossenos em $ABM$ e $ACM$ (onde $\angle AMC = 180^\circ - \theta$): $49 = m^2 + 16 - 8m\cos\theta$ e $81 = m^2 + 16 + 8m\cos\theta$. Somando: $130 = 2m^2 + 32 \Rightarrow m^2 = 49 \Rightarrow m = 7$. (Fórmula geral: $m_a^2 = \frac{2b^2 + 2c^2 - a^2}{4}$.)`,
  },
  {
    id: 'ge-enq-036', modulo: 'trigonometria', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
    enunciado: String.raw`Seja $ABC$ um triângulo inscrito em uma circunferência de raio $R$.`,
    itens: [
      {
        enunciado: String.raw`(a) Prove que $\dfrac{a}{\operatorname{sen}\hat A} = 2R$, onde $a = BC$, no caso em que $\hat A$ é agudo.`, valor: 0.75,
        solucao: String.raw`Seja $BD$ o diâmetro por $B$ ($BD = 2R$). Se $D \neq C$, o ângulo $\angle BDC$ é inscrito e subtende o mesmo arco $BC$ que $\hat A$ (e $D$ está no mesmo arco que $A$, pois $\hat A$ é agudo), logo $\angle BDC = \hat A$. Além disso $\angle BCD = 90^\circ$ (inscrito em semicircunferência). No triângulo retângulo $BCD$: $\operatorname{sen}\angle BDC = \frac{BC}{BD}$, isto é, $\operatorname{sen}\hat A = \frac{a}{2R}$. (Se $D = C$, então $BC$ é diâmetro e $\hat A = 90^\circ$, fora do caso agudo.)`,
      },
      {
        enunciado: String.raw`(b) Em um triângulo com $\hat A = 45^\circ$, $\hat B = 60^\circ$ e $a = 2\sqrt2$, calcule $R$, $b$ e $c$.`, valor: 0.5,
        solucao: String.raw`$2R = \frac{2\sqrt2}{\operatorname{sen}45^\circ} = \frac{2\sqrt2}{\sqrt2/2} = 4$, logo $R = 2$. $b = 2R\operatorname{sen}60^\circ = 2\sqrt3$. $\hat C = 75^\circ$ e $\operatorname{sen}75^\circ = \operatorname{sen}45^\circ\cos30^\circ + \cos45^\circ\operatorname{sen}30^\circ = \frac{\sqrt6+\sqrt2}{4}$, de modo que $c = 4\cdot\frac{\sqrt6 + \sqrt2}{4} = \sqrt6+\sqrt2$.`,
      },
    ],
    rubrica: ['0,25: constrói o diâmetro por um vértice', '0,25: justifica a igualdade de ângulos inscritos e o ângulo reto', '0,25: conclui', '0,5: (b) R = 2, b = 2√3, c = √6 + √2'],
    solucao: String.raw`A lei dos senos estendida liga trigonometria e círculo; o caso obtuso é análogo, usando $\angle BDC = 180^\circ - \hat A$.`,
  },

  // ===================== MÓDULO 7 — CÍRCULO =====================
  {
    id: 'ge-enq-037', modulo: 'circulo', tipo: 'mc', categoria: 'calculo', dificuldade: 1, valor: 1,
    enunciado: String.raw`Na figura, $PA$ e $PB$ são tangentes à circunferência de centro $O$ nos pontos $A$ e $B$, e $\angle AOB = 100^\circ$. A medida de $\angle APB$ é:`,
    figura: figTangentes,
    opcoes: [String.raw`$40^\circ$`, String.raw`$50^\circ$`, String.raw`$80^\circ$`, String.raw`$100^\circ$`, String.raw`$130^\circ$`],
    correta: 2,
    solucao: String.raw`Os raios são perpendiculares às tangentes nos pontos de tangência: $\angle OAP = \angle OBP = 90^\circ$. No quadrilátero $OAPB$, a soma dos ângulos é $360^\circ$: $\angle APB = 360^\circ - 90^\circ - 90^\circ - 100^\circ = 80^\circ$.`,
  },
  {
    id: 'ge-enq-038', modulo: 'circulo', tipo: 'mc', categoria: 'calculo', dificuldade: 1, valor: 1,
    enunciado: String.raw`De um ponto $P$ exterior a uma circunferência traçam-se a tangente $PT$ ($T$ na circunferência) e uma secante que corta a circunferência em $A$ e $B$, com $PA = 4$ e $PB = 9$ (figura). A medida de $PT$ é:`,
    figura: figPotencia,
    opcoes: ['$5$', '$6$', String.raw`$\sqrt{65}$`, String.raw`$6{,}5$`, '$13$'],
    correta: 1,
    solucao: String.raw`Pela potência do ponto $P$: $PT^2 = PA\cdot PB = 4\cdot 9 = 36$, logo $PT = 6$.`,
  },
  {
    id: 'ge-enq-039', modulo: 'circulo', tipo: 'mc', categoria: 'calculo', dificuldade: 1, valor: 1,
    enunciado: String.raw`Duas cordas $AB$ e $CD$ de uma circunferência cortam-se no ponto $P$, interior a ela. Se $AP = 6$, $PB = 4$ e $CP = 3$, a medida da corda $CD$ é:`,
    opcoes: ['$7$', '$8$', '$10$', '$11$', '$12$'],
    correta: 3,
    solucao: String.raw`Pela potência de ponto: $AP \cdot PB = CP \cdot PD \Rightarrow 24 = 3\, PD \Rightarrow PD = 8$. Logo $CD = 3 + 8 = 11$.`,
  },
  {
    id: 'ge-enq-040', modulo: 'circulo', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.25,
    enunciado: String.raw`Seja $\Gamma$ uma circunferência de centro $O$.`,
    itens: [
      {
        enunciado: String.raw`(a) Seja $\angle AVB$ um ângulo inscrito em $\Gamma$ tal que o lado $VB$ passa por $O$. Prove que $\angle AVB = \frac12 \angle AOB$.`, valor: 0.5,
        solucao: String.raw`O triângulo $OVA$ é isósceles ($OV = OA = $ raio), logo $\angle OAV = \angle OVA = \angle AVB$. O ângulo $\angle AOB$ é ângulo externo do triângulo $OVA$ no vértice $O$ (pois $V$, $O$, $B$ são colineares), logo $\angle AOB = \angle OVA + \angle OAV = 2\angle AVB$.`,
      },
      {
        enunciado: String.raw`(b) Estenda o resultado para um ângulo inscrito qualquer $\angle AVB$ em que $O$ está no interior do ângulo.`, valor: 0.25,
        solucao: String.raw`Trace o diâmetro $VD$. Como $O$ é interior ao ângulo, $\angle AVB = \angle AVD + \angle DVB$ e $\angle AOB = \angle AOD + \angle DOB$. Aplicando (a) a cada parcela: $\angle AVD = \frac12\angle AOD$ e $\angle DVB = \frac12\angle DOB$. Somando, $\angle AVB = \frac12\angle AOB$. (Se $O$ é exterior ao ângulo, faz-se a diferença.)`,
      },
      {
        enunciado: String.raw`(c) Prove que, em um quadrilátero convexo $ABCD$ inscrito em $\Gamma$, $\hat A + \hat C = 180^\circ$.`, valor: 0.5,
        solucao: String.raw`$\hat A = \angle DAB$ é inscrito e subtende o arco $BCD$ (que não contém $A$); $\hat C = \angle BCD$ subtende o arco $DAB$. Pelo teorema do ângulo inscrito, $\hat A = \frac12 \text{arco}(BCD)$ e $\hat C = \frac12\text{arco}(DAB)$. Os dois arcos juntos formam a circunferência inteira, $360^\circ$; logo $\hat A + \hat C = 180^\circ$.`,
      },
    ],
    rubrica: ['0,5: (a) triângulo isósceles + ângulo externo', '0,25: (b) diâmetro auxiliar e soma', '0,5: (c) arcos complementares somando 360°'],
    solucao: String.raw`O teorema do ângulo inscrito é a ferramenta número 1 em problemas com círculos no ENQ.`,
  },
  {
    id: 'ge-enq-041', modulo: 'circulo', tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: String.raw`De um ponto $P$ exterior a uma circunferência traçam-se duas secantes, $PAB$ e $PCD$. Os arcos $BD$ (o mais afastado de $P$) e $AC$ (o mais próximo) medem $110^\circ$ e $30^\circ$, respectivamente (figura). A medida do ângulo $\angle BPD$ é:`,
    figura: figSecantes,
    opcoes: [String.raw`$30^\circ$`, String.raw`$40^\circ$`, String.raw`$55^\circ$`, String.raw`$70^\circ$`, String.raw`$80^\circ$`],
    correta: 1,
    solucao: String.raw`Trace $AD$. No triângulo $PAD$, o ângulo $\angle BAD$ é externo em $A$: $\angle BAD = \angle APD + \angle ADP$. Pelo ângulo inscrito, $\angle BAD = \frac{110^\circ}{2} = 55^\circ$ e $\angle ADC = \frac{30^\circ}{2} = 15^\circ$. Logo $\angle BPD = 55^\circ - 15^\circ = 40^\circ = \frac{110^\circ - 30^\circ}{2}$.`,
  },
  {
    id: 'ge-enq-042', modulo: 'circulo', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
    enunciado: String.raw`Potência de ponto.`,
    itens: [
      {
        enunciado: String.raw`(a) Duas cordas $AB$ e $CD$ de uma circunferência cortam-se em $P$, interior. Prove que $PA\cdot PB = PC \cdot PD$.`, valor: 0.5,
        solucao: String.raw`Nos triângulos $PAC$ e $PDB$: $\angle APC = \angle DPB$ (opostos pelo vértice) e $\angle CAB = \angle CDB$ (inscritos que subtendem o arco $CB$), isto é, $\angle PAC = \angle PDB$. Por AA, $\triangle PAC \sim \triangle PDB$, logo $\frac{PA}{PD} = \frac{PC}{PB}$, ou seja, $PA\cdot PB = PC\cdot PD$.`,
      },
      {
        enunciado: String.raw`(b) $P$ é exterior, $PT$ é tangente em $T$ e uma secante por $P$ corta a circunferência em $A$ e $B$ ($A$ entre $P$ e $B$). Prove que $PT^2 = PA \cdot PB$.`, valor: 0.5,
        solucao: String.raw`Nos triângulos $PTA$ e $PBT$: o ângulo em $P$ é comum e $\angle PTA = \angle TBA$, pois o ângulo de segmento (entre a tangente $PT$ e a corda $TA$) é igual ao ângulo inscrito que subtende o mesmo arco $TA$. Por AA, $\triangle PTA \sim \triangle PBT$, logo $\frac{PT}{PB} = \frac{PA}{PT}$, isto é, $PT^2 = PA\cdot PB$.`,
      },
      {
        enunciado: String.raw`(c) Um ponto $P$ está a $10$ cm do centro de uma circunferência de raio $6$ cm. Uma secante por $P$ tem $PA = 4$ cm. Calcule o comprimento da tangente por $P$ e da corda $AB$.`, valor: 0.25,
        solucao: String.raw`A tangente é perpendicular ao raio: $PT^2 = 10^2 - 6^2 = 64$, logo $PT = 8$. Por (b), $PB = \frac{64}{4} = 16$ e $AB = 16 - 4 = 12$.`,
      },
    ],
    rubrica: ['0,5: (a) AA com ângulos inscritos', '0,5: (b) ângulo de segmento + AA', '0,25: (c) PT = 8 e AB = 12'],
    solucao: String.raw`Os dois itens mostram que o produto $PA\cdot PB$ só depende de $P$ (é a potência de $P$, igual a $|d^2 - r^2|$).`,
  },
  {
    id: 'ge-enq-043', modulo: 'circulo', tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: String.raw`Um quadrilátero convexo $ABCD$ está circunscrito a uma circunferência (seus quatro lados são tangentes a ela). Se $AB = 7$, $BC = 9$ e $CD = 12$, então $AD$ mede:`,
    opcoes: ['$8$', '$10$', '$11$', '$14$', '$16$'],
    correta: 1,
    solucao: String.raw`Os segmentos tangentes traçados de um mesmo ponto exterior são congruentes. Chamando de $x, y, z, w$ os segmentos tangentes a partir de $A, B, C, D$: $AB = x + y$, $BC = y + z$, $CD = z + w$, $DA = w + x$. Logo $AB + CD = BC + DA$ (Teorema de Pitot): $7 + 12 = 9 + AD \Rightarrow AD = 10$.`,
  },

  // ===================== MÓDULO 8 — PONTOS NOTÁVEIS =====================
  {
    id: 'ge-enq-044', modulo: 'pontos-notaveis', tipo: 'mc', categoria: 'calculo', dificuldade: 1, valor: 1,
    enunciado: String.raw`No triângulo $ABC$ da figura, $AB = 6$, $AC = 9$ e $BC = 10$. A bissetriz interna do ângulo $\hat A$ corta $BC$ em $D$. A medida de $BD$ é:`,
    figura: figBissetriz,
    opcoes: ['$3$', '$4$', '$5$', '$6$', String.raw`$\frac{20}{3}$`],
    correta: 1,
    solucao: String.raw`Pelo teorema da bissetriz interna, $\frac{BD}{DC} = \frac{AB}{AC} = \frac69 = \frac23$. Como $BD + DC = 10$, $BD = 10\cdot\frac{2}{5} = 4$ e $DC = 6$.`,
  },
  {
    id: 'ge-enq-045', modulo: 'pontos-notaveis', tipo: 'mc', categoria: 'calculo', dificuldade: 3, valor: 1,
    enunciado: String.raw`Em um triângulo retângulo de catetos $6$ e $8$, a distância entre o incentro e o circuncentro é:`,
    opcoes: ['$1$', '$2$', String.raw`$\sqrt{5}$`, '$3$', String.raw`$\sqrt{13}$`],
    correta: 2,
    solucao: String.raw`Coloque o vértice do ângulo reto na origem, com catetos sobre os eixos: $A = (0,0)$, $B = (6,0)$, $C = (0,8)$. O circuncentro é o ponto médio da hipotenusa: $O = (3, 4)$. O inraio é $r = \frac{6 + 8 - 10}{2} = 2$ e o incentro, equidistante dos dois eixos, é $I = (2, 2)$. Logo $OI = \sqrt{1^2 + 2^2} = \sqrt5$. (Confere com a relação de Euler $OI^2 = R^2 - 2Rr = 25 - 20 = 5$.)`,
  },
  {
    id: 'ge-enq-046', modulo: 'pontos-notaveis', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.25,
    enunciado: String.raw`Bissetrizes e incentro.`,
    itens: [
      {
        enunciado: String.raw`(a) Prove que um ponto $P$ interior a um ângulo $\angle XOY$ está na bissetriz desse ângulo se, e somente se, é equidistante das retas $OX$ e $OY$.`, valor: 0.75,
        solucao: String.raw`Sejam $E$ e $F$ os pés das perpendiculares de $P$ a $OX$ e $OY$. ($\Rightarrow$) Se $P$ está na bissetriz, os triângulos retângulos $OEP$ e $OFP$ têm hipotenusa $OP$ comum e $\angle EOP = \angle FOP$; pelo caso LAAo (ou hipotenusa e ângulo agudo), são congruentes e $PE = PF$. ($\Leftarrow$) Se $PE = PF$, os triângulos retângulos $OEP$ e $OFP$ têm hipotenusa comum e um cateto congruente; pelo caso hipotenusa–cateto, são congruentes e $\angle EOP = \angle FOP$, logo $OP$ é a bissetriz.`,
      },
      {
        enunciado: String.raw`(b) Conclua que as três bissetrizes internas de um triângulo concorrem em um ponto $I$, centro de uma circunferência tangente aos três lados.`, valor: 0.5,
        solucao: String.raw`As bissetrizes de $\hat B$ e $\hat C$ cortam-se em um ponto $I$ interior ao triângulo. Por (a), $I$ equidista de $AB$ e $BC$ (está na bissetriz de $\hat B$) e de $BC$ e $CA$ (bissetriz de $\hat C$). Logo equidista de $AB$ e $AC$ e, por (a), está na bissetriz de $\hat A$. Sendo $r$ essa distância comum, a circunferência de centro $I$ e raio $r$ é tangente aos três lados (cada lado é perpendicular ao raio no pé da perpendicular).`,
      },
    ],
    rubrica: ['0,25: ida com congruência de triângulos retângulos', '0,5: volta com caso hipotenusa-cateto', '0,5: (b) concorrência e circunferência inscrita'],
    solucao: String.raw`Mesma estrutura da prova das mediatrizes: caracterizar cada reta como lugar geométrico e usar a transitividade da igualdade.`,
  },
  {
    id: 'ge-enq-047', modulo: 'pontos-notaveis', tipo: 'mc', categoria: 'calculo', dificuldade: 1, valor: 1,
    enunciado: String.raw`O raio da circunferência inscrita em um triângulo retângulo de catetos $5$ e $12$ é:`,
    opcoes: ['$1$', '$2$', String.raw`$\frac{5}{2}$`, '$3$', String.raw`$\frac{13}{2}$`],
    correta: 1,
    solucao: String.raw`A hipotenusa é $13$. Em um triângulo retângulo, $r = \frac{b + c - a}{2} = \frac{5 + 12 - 13}{2} = 2$. (Ou pela área: $r = \frac{S}{p} = \frac{30}{15} = 2$.)`,
  },
  {
    id: 'ge-enq-048', modulo: 'pontos-notaveis', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
    enunciado: String.raw`Seja $ABC$ um triângulo e $AD$ a bissetriz interna do ângulo $\hat A$, com $D \in BC$.`,
    itens: [
      {
        enunciado: String.raw`(a) Prove que $\dfrac{BD}{DC} = \dfrac{AB}{AC}$. (Sugestão: trace por $C$ a paralela a $AD$, que corta a reta $AB$ em $E$.)`, valor: 0.75,
        solucao: String.raw`Seja $E$ o ponto em que a paralela a $AD$ por $C$ corta o prolongamento de $BA$ (além de $A$). Como $AD \parallel EC$: $\angle AEC = \angle BAD$ (correspondentes) e $\angle ACE = \angle DAC$ (alternos internos). Mas $\angle BAD = \angle DAC$ (bissetriz), logo $\angle AEC = \angle ACE$ e o triângulo $ACE$ é isósceles: $AE = AC$. No triângulo $BEC$, $AD \parallel EC$; pelo Teorema de Tales, $\frac{BD}{DC} = \frac{BA}{AE} = \frac{AB}{AC}$.`,
      },
      {
        enunciado: String.raw`(b) Se $AB = 8$, $AC = 12$ e $BC = 10$, calcule $BD$, $DC$ e a razão $\frac{AI}{ID}$, em que $I$ é o incentro.`, valor: 0.5,
        solucao: String.raw`$\frac{BD}{DC} = \frac{8}{12} = \frac23$ e $BD + DC = 10$, logo $BD = 4$ e $DC = 6$. O incentro está em $AD$ e também na bissetriz $BI$ de $\hat B$; aplicando (a) no triângulo $ABD$ com a bissetriz $BI$: $\frac{AI}{ID} = \frac{BA}{BD} = \frac84 = 2$.`,
      },
    ],
    rubrica: ['0,25: construção da paralela e ângulos correspondentes/alternos', '0,25: triângulo ACE isósceles', '0,25: Tales e conclusão', '0,5: (b) BD = 4, DC = 6, AI/ID = 2'],
    solucao: String.raw`Em geral, $\frac{AI}{ID} = \frac{b + c}{a}$; aqui $\frac{20}{10} = 2$.`,
  },
  {
    id: 'ge-enq-049', modulo: 'pontos-notaveis', tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: String.raw`Seja $H$ o ortocentro de um triângulo acutângulo $ABC$ com $\hat A = 70^\circ$. A medida do ângulo $\angle BHC$ é:`,
    opcoes: [String.raw`$70^\circ$`, String.raw`$100^\circ$`, String.raw`$110^\circ$`, String.raw`$125^\circ$`, String.raw`$140^\circ$`],
    correta: 2,
    solucao: String.raw`Sejam $E \in AC$ e $F \in AB$ os pés das alturas por $B$ e $C$. No quadrilátero $AFHE$, os ângulos em $E$ e $F$ são retos, logo $\angle FHE = 360^\circ - 90^\circ - 90^\circ - 70^\circ = 110^\circ$. Como $\angle BHC$ e $\angle FHE$ são opostos pelo vértice, $\angle BHC = 110^\circ = 180^\circ - \hat A$.`,
  },

  // ===================== MÓDULO 9 — ÁREAS =====================
  {
    id: 'ge-enq-050', modulo: 'areas', tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: String.raw`Os lados de um triângulo medem $13$, $14$ e $15$. O raio da circunferência inscrita nesse triângulo mede:`,
    opcoes: ['$3$', String.raw`$\frac{7}{2}$`, '$4$', String.raw`$\frac{65}{8}$`, '$6$'],
    correta: 2,
    solucao: String.raw`Semiperímetro $p = 21$. Heron: $S = \sqrt{21\cdot 8\cdot 7\cdot 6} = \sqrt{7056} = 84$. Como $S = p\, r$, $r = \frac{84}{21} = 4$. (A alternativa $\frac{65}{8}$ é o circunraio, $R = \frac{abc}{4S}$.)`,
  },
  {
    id: 'ge-enq-051', modulo: 'areas', tipo: 'mc', categoria: 'calculo', dificuldade: 1, valor: 1,
    enunciado: String.raw`Dois lados de um triângulo medem $8$ e $10$ e o ângulo entre eles mede $150^\circ$. A área do triângulo é:`,
    opcoes: ['$20$', String.raw`$20\sqrt{3}$`, '$40$', String.raw`$40\sqrt3$`, String.raw`$-20$`],
    correta: 0,
    solucao: String.raw`$S = \frac12 ab\operatorname{sen}\theta = \frac12\cdot 8\cdot 10\cdot \operatorname{sen}150^\circ = 40 \cdot \frac12 = 20$ (lembre que $\operatorname{sen}150^\circ = \operatorname{sen}30^\circ$).`,
  },
  {
    id: 'ge-enq-052', modulo: 'areas', tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: String.raw`Em um triângulo $ABC$ de área $100$, o ponto $D \in BC$ é tal que $BD : DC = 2 : 3$, e $E$ é o ponto médio de $AD$. A área do triângulo $BEC$ é:`,
    opcoes: ['$25$', '$40$', '$50$', '$60$', String.raw`$\frac{200}{3}$`],
    correta: 2,
    solucao: String.raw`Triângulos com o mesmo vértice e bases na mesma reta têm áreas proporcionais às bases: $[ABD] = 40$ e $[ADC] = 60$. Como $E$ é ponto médio de $AD$, $[BED] = \frac12[ABD] = 20$ e $[CED] = \frac12 [ADC] = 30$. Logo $[BEC] = 20 + 30 = 50$. (Em geral, $[BEC] = \frac12[ABC]$, pois a distância de $E$ a $BC$ é metade da de $A$.)`,
  },
  {
    id: 'ge-enq-053', modulo: 'areas', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.25,
    enunciado: String.raw`Seja $ABC$ um triângulo de lados $a, b, c$, semiperímetro $p$, inraio $r$, circunraio $R$ e área $S$.`,
    itens: [
      {
        enunciado: String.raw`(a) Prove que $S = p\,r$.`, valor: 0.25,
        solucao: String.raw`Seja $I$ o incentro. Os triângulos $IBC$, $ICA$, $IAB$ decompõem $ABC$ e têm alturas iguais a $r$ (distância de $I$ aos lados). Logo $S = \frac{ar}{2} + \frac{br}{2} + \frac{cr}{2} = \frac{a + b + c}{2}r = p\,r$.`,
      },
      {
        enunciado: String.raw`(b) Prove que $S = \dfrac{abc}{4R}$, usando $S = \frac12 ab\operatorname{sen}\hat C$ e a lei dos senos.`, valor: 0.5,
        solucao: String.raw`Pela lei dos senos, $\frac{c}{\operatorname{sen}\hat C} = 2R$, ou seja, $\operatorname{sen}\hat C = \frac{c}{2R}$. Substituindo: $S = \frac12 ab\cdot\frac{c}{2R} = \frac{abc}{4R}$.`,
      },
      {
        enunciado: String.raw`(c) Para o triângulo de lados $13$, $14$ e $15$, calcule $S$, $r$ e $R$.`, valor: 0.5,
        solucao: String.raw`$p = 21$; Heron: $S = \sqrt{21\cdot 8 \cdot 7\cdot 6} = 84$. $r = \frac{84}{21} = 4$. $R = \frac{13\cdot 14\cdot 15}{4\cdot 84} = \frac{2730}{336} = \frac{65}{8}$.`,
      },
    ],
    rubrica: ['0,25: (a) decomposição pelo incentro', '0,5: (b) substituição via lei dos senos', '0,25: S = 84 por Heron', '0,25: r = 4 e R = 65/8'],
    solucao: String.raw`As fórmulas $S = pr = \frac{abc}{4R} = \frac12 ab\operatorname{sen}\hat C = \sqrt{p(p-a)(p-b)(p-c)}$ formam o "kit de áreas" do triângulo.`,
  },
  {
    id: 'ge-enq-054', modulo: 'areas', tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: String.raw`Na circunferência de centro $O$ e raio $6$ da figura, $\angle AOB = 60^\circ$. A área da região sombreada (segmento circular limitado pela corda $AB$ e pelo arco menor $AB$) é:`,
    figura: figSegmento,
    opcoes: [String.raw`$6\pi - 9\sqrt3$`, String.raw`$6\pi - 18$`, String.raw`$12\pi - 9\sqrt3$`, String.raw`$6\pi - 36\sqrt{3}$`, String.raw`$3\pi - 9\sqrt3$`],
    correta: 0,
    solucao: String.raw`Setor de $60^\circ$: $\frac{60}{360}\pi\cdot 36 = 6\pi$. O triângulo $OAB$ é equilátero de lado $6$ ($OA = OB$ e ângulo de $60^\circ$), de área $\frac{36\sqrt3}{4} = 9\sqrt3$. Segmento: $6\pi - 9\sqrt3$.`,
  },
  {
    id: 'ge-enq-055', modulo: 'areas', tipo: 'mc', categoria: 'calculo', dificuldade: 1, valor: 1,
    enunciado: String.raw`Em um quadrado de lado $4$, traçam-se quatro arcos de circunferência de raio $2$, centrados nos vértices, cada um ligando os pontos médios de dois lados consecutivos (figura). A área da região sombreada, interior ao quadrado e exterior aos quatro setores, é:`,
    figura: figQuartos,
    opcoes: [String.raw`$16 - 2\pi$`, String.raw`$16 - 4\pi$`, String.raw`$16 - 8\pi$`, String.raw`$4\pi - 8$`, String.raw`$8 - 2\pi$`],
    correta: 1,
    solucao: String.raw`Os quatro setores são quartos de círculo de raio $2$; juntos formam um círculo inteiro de área $4\pi$. A região pedida é $16 - 4\pi$.`,
  },
  {
    id: 'ge-enq-056', modulo: 'areas', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.25,
    enunciado: String.raw`Seja $ABC$ um triângulo, $M_a$, $M_b$, $M_c$ os pontos médios de $BC$, $CA$, $AB$ e $G$ o baricentro.`,
    itens: [
      {
        enunciado: String.raw`(a) Prove que cada mediana divide o triângulo em dois triângulos de mesma área.`, valor: 0.25,
        solucao: String.raw`$ABM_a$ e $ACM_a$ têm bases $BM_a = M_aC$ na mesma reta e a mesma altura (distância de $A$ a $BC$); logo têm a mesma área.`,
      },
      {
        enunciado: String.raw`(b) Prove que as três medianas dividem $ABC$ em seis triângulos de mesma área.`, valor: 1.0,
        solucao: String.raw`Pelo mesmo argumento de (a) aplicado aos triângulos com vértice $G$: $[GBM_a] = [GM_aC] = x$, $[GCM_b] = [GM_bA] = y$, $[GAM_c] = [GM_cB] = z$. Agora, por (a), $[ABM_a] = [ACM_a]$, isto é, $2z + x = 2y + x$, logo $z = y$. Com a mediana $BM_b$: $[BCM_b] = [BAM_b]$, isto é, $2x + y = 2z + y$, logo $x = z$. Assim $x = y = z$ e os seis triângulos têm área $\frac{S}{6}$.`,
      },
    ],
    rubrica: ['0,25: (a) bases iguais e mesma altura', '0,25: nomeia as seis áreas em pares iguais', '0,5: usa duas medianas para obter as igualdades', '0,25: conclusão S/6'],
    solucao: String.raw`Consequência: $[GBC] = [GCA] = [GAB] = \frac{S}{3}$, e daí também se prova que $AG = 2\,GM_a$.`,
  },

  // ===================== MÓDULO 10 — POLIEDROS =====================
  {
    id: 'ge-enq-057', modulo: 'poliedros', tipo: 'mc', categoria: 'calculo', dificuldade: 1, valor: 1,
    enunciado: String.raw`Uma bola de futebol clássica é modelada por um poliedro convexo com $12$ faces pentagonais e $20$ faces hexagonais. O número de vértices desse poliedro é:`,
    opcoes: ['$32$', '$58$', '$60$', '$90$', '$120$'],
    correta: 2,
    solucao: String.raw`Cada aresta pertence a exatamente duas faces: $2A = 12\cdot 5 + 20\cdot 6 = 180$, logo $A = 90$. Com $F = 32$, a relação de Euler $V - A + F = 2$ dá $V = 2 + 90 - 32 = 60$.`,
  },
  {
    id: 'ge-enq-058', modulo: 'poliedros', tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: String.raw`Um poliedro convexo tem $10$ vértices e todas as suas faces são triangulares. O número de faces é:`,
    opcoes: ['$12$', '$14$', '$16$', '$18$', '$20$'],
    correta: 2,
    solucao: String.raw`Faces triangulares: $3F = 2A$, logo $A = \frac{3F}2$. Euler: $10 - \frac{3F}{2} + F = 2 \Rightarrow \frac F2 = 8 \Rightarrow F = 16$ (e $A = 24$).`,
  },
  {
    id: 'ge-enq-059', modulo: 'poliedros', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
    enunciado: String.raw`Um poliedro convexo é dito de Platão quando todas as faces têm o mesmo número $p \geq 3$ de arestas e em todos os vértices concorrem o mesmo número $q \geq 3$ de arestas.`,
    itens: [
      {
        enunciado: String.raw`(a) Usando a relação de Euler, prove que $\dfrac1p + \dfrac1q = \dfrac12 + \dfrac1A$, em que $A$ é o número de arestas.`, valor: 0.5,
        solucao: String.raw`Contando as arestas pelas faces, cada aresta é contada duas vezes: $pF = 2A$. Contando pelos vértices, cada aresta tem dois extremos: $qV = 2A$. Substituindo $F = \frac{2A}{p}$ e $V = \frac{2A}q$ em $V - A + F = 2$: $\frac{2A}{q} - A + \frac{2A}{p} = 2$. Dividindo por $2A$: $\frac1q - \frac12 + \frac1p = \frac1A$.`,
      },
      {
        enunciado: String.raw`(b) Conclua que existem exatamente cinco pares $(p, q)$ possíveis e determine $V$, $A$, $F$ em cada caso.`, valor: 0.75,
        solucao: String.raw`Por (a), $\frac1p + \frac1q > \frac12$. Se $p, q \ge 4$, então $\frac1p + \frac1q \le \frac12$: impossível. Logo $p = 3$ ou $q = 3$. Com $p = 3$: $\frac1q > \frac16$, $q \in \{3, 4, 5\}$; com $q = 3$: $p \in \{3,4,5\}$. Os pares são $(3,3), (3,4), (4,3), (3,5), (5,3)$. Calculando $A$ por (a) e depois $F = 2A/p$, $V = 2A/q$:
- $(3,3)$: $\frac1A = \frac16$, $A = 6$, $F = 4$, $V = 4$ (tetraedro);
- $(4,3)$: $A = 12$, $F = 6$, $V = 8$ (hexaedro);
- $(3,4)$: $A = 12$, $F = 8$, $V = 6$ (octaedro);
- $(5,3)$: $A = 30$, $F = 12$, $V = 20$ (dodecaedro);
- $(3,5)$: $A = 30$, $F = 20$, $V = 12$ (icosaedro).`,
      },
    ],
    rubrica: ['0,25: dupla contagem pF = 2A e qV = 2A', '0,25: substituição em Euler', '0,25: desigualdade e restrição a p = 3 ou q = 3', '0,5: os cinco pares com V, A, F corretos'],
    solucao: String.raw`A existência de cada um dos cinco é garantida pelos sólidos regulares conhecidos; a prova mostra que não há outras possibilidades combinatórias.`,
  },
  {
    id: 'ge-enq-060', modulo: 'poliedros', tipo: 'mc', categoria: 'calculo', dificuldade: 3, valor: 1,
    enunciado: String.raw`Chama-se diagonal de um poliedro todo segmento que une dois vértices que não estão em uma mesma face. O número de diagonais do dodecaedro regular (12 faces pentagonais, 20 vértices, 30 arestas) é:`,
    opcoes: ['$60$', '$100$', '$130$', '$160$', '$190$'],
    correta: 1,
    solucao: String.raw`Total de segmentos entre vértices: $\binom{20}{2} = 190$. Desses, $30$ são arestas e $12\cdot 5 = 60$ são diagonais de faces (cada pentágono tem $5$ diagonais, e duas faces distintas não compartilham diagonais). Restam $190 - 30 - 60 = 100$ diagonais do poliedro.`,
  },
  {
    id: 'ge-enq-061', modulo: 'poliedros', tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: String.raw`A soma das medidas de todos os ângulos de todas as faces de um poliedro convexo com $10$ vértices é:`,
    opcoes: [String.raw`$1440^\circ$`, String.raw`$2520^\circ$`, String.raw`$2880^\circ$`, String.raw`$3240^\circ$`, String.raw`$3600^\circ$`],
    correta: 2,
    solucao: String.raw`Vale $S = 360^\circ(V - 2)$ (ver dedução: a soma sobre as faces é $\sum (n_i - 2)180^\circ = 180^\circ(2A - 2F) = 360^\circ(A - F) = 360^\circ(V-2)$, por Euler). Com $V = 10$: $S = 360^\circ \cdot 8 = 2880^\circ$.`,
  },
  {
    id: 'ge-enq-062', modulo: 'poliedros', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.25,
    enunciado: String.raw`Seja $P$ um poliedro convexo com $V$ vértices, $A$ arestas e $F$ faces, e seja $S$ a soma de todos os ângulos de todas as faces.`,
    itens: [
      {
        enunciado: String.raw`(a) Prove que $S = 360^\circ (V - 2)$.`, valor: 0.75,
        solucao: String.raw`Se a face $i$ tem $n_i$ lados, a soma de seus ângulos internos é $(n_i - 2)\cdot 180^\circ$. Somando sobre as faces: $S = 180^\circ\left(\sum n_i - 2F\right)$. Cada aresta é lado de exatamente duas faces, logo $\sum n_i = 2A$. Então $S = 180^\circ(2A - 2F) = 360^\circ(A - F)$. Pela relação de Euler, $A - F = V - 2$, e $S = 360^\circ(V - 2)$.`,
      },
      {
        enunciado: String.raw`(b) Um poliedro convexo tem $8$ faces triangulares e $6$ faces quadradas. Calcule $A$, $V$ e $S$, e confira $S$ somando diretamente os ângulos das faces.`, valor: 0.5,
        solucao: String.raw`$2A = 8\cdot 3 + 6\cdot 4 = 48 \Rightarrow A = 24$; $F = 14$; $V = 2 + A - F = 12$. Pela fórmula, $S = 360^\circ\cdot 10 = 3600^\circ$. Diretamente: $8\cdot 180^\circ + 6\cdot 360^\circ = 1440^\circ + 2160^\circ = 3600^\circ$. ✓ (É o cuboctaedro.)`,
      },
    ],
    rubrica: ['0,25: soma dos ângulos de cada face', '0,25: dupla contagem das arestas', '0,25: uso de Euler', '0,5: (b) A = 24, V = 12, S = 3600° conferido'],
    solucao: String.raw`A fórmula $S = 360^\circ(V-2)$ é equivalente à relação de Euler, dada a dupla contagem.`,
  },

  // ===================== MÓDULO 11 — VOLUMES =====================
  {
    id: 'ge-enq-063', modulo: 'volumes', tipo: 'mc', categoria: 'calculo', dificuldade: 1, valor: 1,
    enunciado: String.raw`Um cone circular reto tem raio da base $3$ cm e altura $4$ cm (figura). Sua área lateral é:`,
    figura: figCone,
    opcoes: [String.raw`$12\pi\ \text{cm}^2$`, String.raw`$15\pi\ \text{cm}^2$`, String.raw`$20\pi\ \text{cm}^2$`, String.raw`$24\pi\ \text{cm}^2$`, String.raw`$9\pi\ \text{cm}^2$`],
    correta: 1,
    solucao: String.raw`A geratriz é $g = \sqrt{3^2 + 4^2} = 5$. A superfície lateral planificada é um setor circular de raio $g$ e arco $2\pi r$, com área $\frac12\cdot 2\pi r\cdot g = \pi r g = 15\pi\ \text{cm}^2$. ($12\pi$ é o volume, em $\text{cm}^3$.)`,
  },
  {
    id: 'ge-enq-064', modulo: 'volumes', tipo: 'mc', categoria: 'calculo', dificuldade: 1, valor: 1,
    enunciado: String.raw`Uma esfera está inscrita em um cubo (tangente às seis faces). A razão entre o volume da esfera e o volume do cubo é:`,
    opcoes: [String.raw`$\frac{\pi}{3}$`, String.raw`$\frac{\pi}{4}$`, String.raw`$\frac{\pi}{6}$`, String.raw`$\frac{\pi}{8}$`, String.raw`$\frac{2\pi}{3}$`],
    correta: 2,
    solucao: String.raw`Se a aresta é $a$, o raio é $\frac a2$. $\frac{\frac43\pi\left(\frac a2\right)^3}{a^3} = \frac43\pi\cdot\frac18 = \frac\pi6$.`,
  },
  {
    id: 'ge-enq-065', modulo: 'volumes', tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: String.raw`Um tronco de cone reto tem raios das bases $2$ cm e $4$ cm e altura $3$ cm. Seu volume é:`,
    opcoes: [String.raw`$20\pi\ \text{cm}^3$`, String.raw`$24\pi\ \text{cm}^3$`, String.raw`$28\pi\ \text{cm}^3$`, String.raw`$32\pi\ \text{cm}^3$`, String.raw`$36\pi\ \text{cm}^3$`],
    correta: 2,
    solucao: String.raw`O tronco é a diferença entre um cone de raio $4$ e um cone semelhante de raio $2$ (razão $\frac12$). Se a altura do cone grande é $H$, a do pequeno é $\frac H2$ e $H - \frac H2 = 3$, logo $H = 6$. $V = \frac13\pi\cdot 16\cdot 6 - \frac13\pi\cdot 4\cdot 3 = 32\pi - 4\pi = 28\pi$. (Fórmula: $V = \frac{\pi h}{3}(R^2 + Rr + r^2) = \pi(16 + 8 + 4) = 28\pi$.)`,
  },
  {
    id: 'ge-enq-066', modulo: 'volumes', tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: String.raw`O volume de um tetraedro regular de aresta $6$ é:`,
    figura: figTetraedro,
    opcoes: [String.raw`$9\sqrt{2}$`, String.raw`$18\sqrt2$`, String.raw`$18\sqrt3$`, String.raw`$36\sqrt2$`, String.raw`$54\sqrt{3}$`],
    correta: 1,
    solucao: String.raw`O pé da altura é o baricentro $G$ da base equilátera, e $AG = \frac23\cdot\frac{6\sqrt3}2 = 2\sqrt3$. No triângulo retângulo $VGA$: $VG = \sqrt{36 - 12} = 2\sqrt6$. Área da base: $\frac{36\sqrt3}{4} = 9\sqrt3$. $V = \frac13\cdot 9\sqrt3\cdot 2\sqrt6 = 6\sqrt{18} = 18\sqrt2$. (Fórmula: $\frac{a^3\sqrt2}{12}$.)`,
  },
  {
    id: 'ge-enq-067', modulo: 'volumes', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
    enunciado: String.raw`Considere uma semiesfera de raio $R$ apoiada pela base em um plano $\alpha$ e, também apoiado em $\alpha$, um cilindro circular reto de raio $R$ e altura $R$ do qual foi retirado um cone de vértice no centro da base inferior do cilindro e base coincidente com a base superior do cilindro (a "anticlépsidra").`,
    itens: [
      {
        enunciado: String.raw`(a) Prove que todo plano paralelo a $\alpha$, a uma distância $t$ ($0 \le t \le R$), determina nos dois sólidos secções de mesma área.`, valor: 0.5,
        solucao: String.raw`Na semiesfera, a secção é um círculo cujo raio $\rho$ satisfaz, por Pitágoras (centro da esfera, centro da secção e um ponto da borda), $\rho^2 = R^2 - t^2$; área $\pi(R^2 - t^2)$. No sólido do cilindro, a secção é uma coroa circular: o círculo do cilindro tem raio $R$ e o do cone, por semelhança (raio cresce linearmente de $0$ a $R$ quando a altura vai de $0$ a $R$), tem raio $t$. Área: $\pi R^2 - \pi t^2$. As áreas são iguais.`,
      },
      {
        enunciado: String.raw`(b) Use o Princípio de Cavalieri para concluir que o volume da esfera de raio $R$ é $\frac43\pi R^3$.`, valor: 0.75,
        solucao: String.raw`Pelo Princípio de Cavalieri, sólidos de mesma altura cujas secções à mesma altura têm áreas iguais têm o mesmo volume. Logo $V_{\text{semiesfera}} = V_{\text{cil}} - V_{\text{cone}} = \pi R^2\cdot R - \frac13\pi R^2\cdot R = \frac23\pi R^3$. A esfera é formada por duas semiesferas: $V = \frac43\pi R^3$.`,
      },
    ],
    rubrica: ['0,25: área da secção da semiesfera', '0,25: área da coroa (raio do cone igual a t)', '0,25: enuncia corretamente o Princípio de Cavalieri', '0,5: cálculo e conclusão'],
    solucao: String.raw`Esta é a prova de Arquimedes/Cavalieri para o volume da esfera, cobrada com frequência em provas discursivas.`,
  },
  {
    id: 'ge-enq-068', modulo: 'volumes', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
    enunciado: String.raw`Um cone circular reto de altura $h$ está inscrito em uma esfera de raio $R$ (vértice e circunferência da base sobre a esfera), com $R < h < 2R$.`,
    itens: [
      {
        enunciado: String.raw`(a) Prove que o raio $r$ da base do cone satisfaz $r^2 = h(2R - h)$.`, valor: 0.5,
        solucao: String.raw`Corte pelo plano que contém o eixo do cone: obtemos um círculo de raio $R$, o vértice $V$, o diâmetro $VW$ ($VW = 2R$) ao longo do eixo e uma corda $PQ$ (diâmetro da base do cone) perpendicular a $VW$ no ponto $M$, com $VM = h$ e $MW = 2R - h$. O triângulo $VPW$ é retângulo em $P$ (inscrito em semicircunferência), e $PM$ é a altura relativa à hipotenusa. Pela relação métrica $h_{\text{alt}}^2 = mn$: $r^2 = PM^2 = VM\cdot MW = h(2R - h)$.`,
      },
      {
        enunciado: String.raw`(b) Para $R = 3$ e $h = 4$, calcule o volume do cone e a razão entre esse volume e o volume da esfera.`, valor: 0.75,
        solucao: String.raw`$r^2 = 4\cdot(6 - 4) = 8$. $V_{\text{cone}} = \frac13\pi\cdot 8\cdot 4 = \frac{32\pi}{3}$. $V_{\text{esfera}} = \frac43\pi\cdot 27 = 36\pi$. Razão: $\frac{32\pi/3}{36\pi} = \frac{32}{108} = \frac{8}{27}$.`,
      },
    ],
    rubrica: ['0,25: secção meridiana e identificação do triângulo retângulo', '0,25: relação métrica h² = mn', '0,5: volume 32π/3', '0,25: razão 8/27'],
    solucao: String.raw`A altura $h = \frac{4R}{3}$ (aqui, $4$) é justamente a que maximiza o volume do cone inscrito; a razão máxima é $\frac{8}{27}$.`,
  },
  {
    id: 'ge-enq-069', modulo: 'volumes', tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: String.raw`Um recipiente cilíndrico de raio interno $6$ cm contém água até a altura de $10$ cm. Uma esfera maciça de raio $3$ cm é colocada no recipiente e fica totalmente submersa. O nível da água sobe:`,
    opcoes: ['$0{,}5$ cm', '$1$ cm', '$1{,}5$ cm', '$2$ cm', '$3$ cm'],
    correta: 1,
    solucao: String.raw`O volume deslocado é o da esfera: $\frac43\pi\cdot 27 = 36\pi\ \text{cm}^3$. Ele ocupa um cilindro de raio $6$ e altura $x$: $36\pi x = 36\pi \Rightarrow x = 1$ cm. (A esfera, de diâmetro $6$, fica de fato submersa na água de altura $11$ cm.)`,
  },
  {
    id: 'ge-enq-070', modulo: 'volumes', tipo: 'mc', categoria: 'calculo', dificuldade: 2, valor: 1,
    enunciado: String.raw`Uma pirâmide quadrangular regular tem aresta da base $6$ cm e altura $4$ cm. Sua área total é:`,
    opcoes: [String.raw`$60\ \text{cm}^2$`, String.raw`$84\ \text{cm}^2$`, String.raw`$96\ \text{cm}^2$`, String.raw`$108\ \text{cm}^2$`, String.raw`$132\ \text{cm}^2$`],
    correta: 2,
    solucao: String.raw`O apótema da pirâmide (altura de uma face lateral) é a hipotenusa do triângulo retângulo de catetos $4$ (altura) e $3$ (apótema da base): $\sqrt{16 + 9} = 5$. Área lateral: $4\cdot\frac{6\cdot 5}{2} = 60$. Base: $36$. Total: $96\ \text{cm}^2$.`,
  },
];
