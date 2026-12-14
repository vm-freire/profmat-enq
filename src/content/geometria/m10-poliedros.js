// Módulo 10 — Geometria espacial de posição e poliedros
const A = 'var(--accent)';
const A2 = 'var(--accent-2)';

const svgCubo = `<svg viewBox="0 0 330 230" xmlns="http://www.w3.org/2000/svg">
  <g stroke="currentColor" stroke-width="1.3" stroke-dasharray="5 4" fill="none">
    <line x1="60" y1="200" x2="120" y2="160"/><line x1="120" y1="160" x2="260" y2="160"/><line x1="120" y1="160" x2="120" y2="20"/>
  </g>
  <g stroke="currentColor" stroke-width="1.8" fill="none">
    <polygon points="60,200 200,200 200,60 60,60"/>
    <line x1="200" y1="200" x2="260" y2="160"/><line x1="200" y1="60" x2="260" y2="20"/><line x1="60" y1="60" x2="120" y2="20"/>
    <line x1="120" y1="20" x2="260" y2="20"/><line x1="260" y1="20" x2="260" y2="160"/>
  </g>
  <line x1="60" y1="200" x2="200" y2="200" stroke="${A}" stroke-width="4"/>
  <line x1="260" y1="20" x2="260" y2="160" stroke="${A2}" stroke-width="4"/>
  <line x1="120" y1="20" x2="260" y2="20" stroke="${A}" stroke-width="2" stroke-dasharray="2 3"/>
  <g fill="currentColor" font-size="13">
    <text x="46" y="216">A</text><text x="204" y="216">B</text><text x="266" y="172">C</text><text x="104" y="172">D</text>
    <text x="44" y="56">E</text><text x="204" y="56">F</text><text x="266" y="20">G</text><text x="104" y="16">H</text>
  </g>
  <text x="270" y="100" fill="currentColor" font-size="11">CG</text>
  <text x="110" y="226" fill="currentColor" font-size="11">AB</text>
</svg>`;

const svgPerpPlano = `<svg viewBox="0 0 360 190" xmlns="http://www.w3.org/2000/svg">
  <polygon points="30,160 250,160 330,90 110,90" fill="${A}" fill-opacity="0.1" stroke="currentColor" stroke-width="1.5"/>
  <line x1="90" y1="140" x2="270" y2="110" stroke="currentColor" stroke-width="1.8"/>
  <line x1="140" y1="152" x2="220" y2="98" stroke="currentColor" stroke-width="1.8"/>
  <line x1="180" y1="125" x2="180" y2="15" stroke="${A}" stroke-width="3"/>
  <line x1="180" y1="125" x2="180" y2="150" stroke="${A}" stroke-width="2" stroke-dasharray="4 3"/>
  <circle cx="180" cy="125" r="3.5" fill="${A2}"/>
  <polyline points="180,111 192,109 192,123" fill="none" stroke="currentColor"/>
  <polyline points="180,111 172,106 172,119" fill="none" stroke="currentColor"/>
  <text x="186" y="24" fill="currentColor" font-size="14">r</text>
  <text x="274" y="112" fill="currentColor" font-size="14">s</text>
  <text x="224" y="96" fill="currentColor" font-size="14">t</text>
  <text x="160" y="140" fill="currentColor" font-size="13">P</text>
  <text x="44" y="152" fill="currentColor" font-size="14">α</text>
</svg>`;

const svgPrismaPiramide = `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
  <g stroke="currentColor" stroke-width="1.8" fill="none">
    <polygon points="40,70 140,70 100,40" fill="${A}" fill-opacity="0.15"/>
    <line x1="40" y1="180" x2="140" y2="180"/>
    <line x1="40" y1="70" x2="40" y2="180"/><line x1="140" y1="70" x2="140" y2="180"/>
  </g>
  <g stroke="currentColor" stroke-width="1.3" stroke-dasharray="5 4" fill="none">
    <line x1="40" y1="180" x2="100" y2="150"/><line x1="140" y1="180" x2="100" y2="150"/><line x1="100" y1="40" x2="100" y2="150"/>
  </g>
  <text x="40" y="198" fill="currentColor" font-size="12">prisma triangular</text>
  <g stroke="currentColor" stroke-width="1.8" fill="none">
    <polyline points="250,150 220,180 320,180 350,150"/>
    <line x1="220" y1="180" x2="285" y2="50"/><line x1="320" y1="180" x2="285" y2="50"/><line x1="350" y1="150" x2="285" y2="50"/>
  </g>
  <g stroke="currentColor" stroke-width="1.3" stroke-dasharray="5 4" fill="none">
    <line x1="250" y1="150" x2="350" y2="150"/><line x1="250" y1="150" x2="285" y2="50"/>
  </g>
  <circle cx="285" cy="50" r="3.5" fill="${A}"/>
  <text x="292" y="46" fill="currentColor" font-size="12">vértice (ápice)</text>
  <text x="228" y="198" fill="currentColor" font-size="12">pirâmide quadrangular</text>
</svg>`;

const svgSchlegel = `<svg viewBox="0 0 420 240" xmlns="http://www.w3.org/2000/svg">
  <rect x="40" y="20" width="200" height="200" fill="none" stroke="currentColor" stroke-width="2"/>
  <rect x="100" y="80" width="80" height="80" fill="${A}" fill-opacity="0.18" stroke="currentColor" stroke-width="2"/>
  <g stroke="currentColor" stroke-width="2">
    <line x1="40" y1="20" x2="100" y2="80"/><line x1="240" y1="20" x2="180" y2="80"/>
    <line x1="40" y1="220" x2="100" y2="160"/><line x1="240" y1="220" x2="180" y2="160"/>
  </g>
  <g fill="${A2}">
    <circle cx="40" cy="20" r="4"/><circle cx="240" cy="20" r="4"/><circle cx="40" cy="220" r="4"/><circle cx="240" cy="220" r="4"/>
    <circle cx="100" cy="80" r="4"/><circle cx="180" cy="80" r="4"/><circle cx="100" cy="160" r="4"/><circle cx="180" cy="160" r="4"/>
  </g>
  <g fill="currentColor" font-size="13">
    <text x="258" y="60">Cubo sem a face de cima,</text>
    <text x="258" y="78">"esticado" no plano:</text>
    <text x="258" y="110">V = 8, A = 12</text>
    <text x="258" y="130">5 regiões (faces)</text>
    <text x="258" y="150">V − A + regiões = 1</text>
    <text x="258" y="180">+ a face retirada:</text>
    <text x="258" y="198">8 − 12 + 6 = 2</text>
  </g>
</svg>`;

const svgVertice = `<svg viewBox="0 0 420 190" xmlns="http://www.w3.org/2000/svg">
  <g stroke="currentColor" stroke-width="1.6" fill="${A}" fill-opacity="0.18">
    <polygon points="70,100 120,100 95,56.7"/><polygon points="70,100 95,56.7 45,56.7"/><polygon points="70,100 45,56.7 20,100"/>
  </g>
  <text x="14" y="130" fill="currentColor" font-size="12">3 triângulos:</text>
  <text x="14" y="146" fill="currentColor" font-size="12">180° &lt; 360°</text>
  <text x="14" y="162" fill="currentColor" font-size="12">(dobra → tetraedro)</text>
  <g stroke="currentColor" stroke-width="1.6" fill="${A2}" fill-opacity="0.18">
    <polygon points="260,100 235,56.7 185,56.7 160,100 185,143.3 235,143.3"/>
  </g>
  <g stroke="currentColor" stroke-width="1.2">
    <line x1="160" y1="100" x2="260" y2="100"/><line x1="185" y1="56.7" x2="235" y2="143.3"/><line x1="235" y1="56.7" x2="185" y2="143.3"/>
  </g>
  <text x="160" y="170" fill="currentColor" font-size="12">6 triângulos: 360°</text>
  <text x="160" y="186" fill="currentColor" font-size="12">fica plano — não fecha</text>
  <g stroke="currentColor" stroke-width="1.6" fill="${A}" fill-opacity="0.18">
    <polygon points="350,100 395,100 395,55 350,55"/><polygon points="350,100 350,55 305,55 305,100"/><polygon points="350,100 305,100 305,145 350,145"/>
  </g>
  <text x="300" y="170" fill="currentColor" font-size="12">3 quadrados:</text>
  <text x="300" y="186" fill="currentColor" font-size="12">270° &lt; 360° (cubo)</text>
</svg>`;

export default {
  id: 'poliedros',
  titulo: 'Geometria espacial de posição e poliedros',
  nivel: 4,
  duracao: 55,
  resumo: 'Retas e planos no espaço, perpendicularismo, ângulos e distâncias; poliedros, relação de Euler e os cinco poliedros de Platão.',
  objetivos: [
    'Reconhecer as formas de determinar um plano e as posições relativas de retas e planos',
    'Aplicar o critério de perpendicularidade entre reta e plano',
    'Calcular ângulos e distâncias entre retas reversas em sólidos simples',
    'Contar vértices, arestas e faces usando 2A = soma dos lados das faces = soma dos graus',
    'Demonstrar e aplicar a relação de Euler V − A + F = 2',
    'Provar que existem exatamente cinco poliedros regulares',
  ],
  secoes: [
    { tipo: 'texto', titulo: 'Saindo do papel', md: String.raw`Até agora vivemos num plano, o da folha. Agora vamos para o **espaço**: o mundo onde existem caixas, dados, pirâmides e bolas de futebol.

Os personagens continuam os mesmos — **ponto**, **reta** e **plano** — e não são definidos (são *conceitos primitivos*). O que muda é que agora há espaço para eles se "desencontrarem". No plano, duas retas ou se cortam ou são paralelas. No espaço aparece uma terceira possibilidade, que é o coração da geometria de posição: retas que **não se cortam e não são paralelas**.

Algumas regras básicas (postulados) que usaremos o tempo todo:

1. Por dois pontos distintos passa **uma única reta**.
2. Por três pontos **não colineares** passa **um único plano**.
3. Se dois pontos de uma reta estão num plano, a reta inteira está nesse plano.
4. Se dois planos distintos têm um ponto em comum, então sua interseção é **uma reta**.` },
    { tipo: 'definicao', titulo: 'Determinação de um plano', md: String.raw`Um plano fica **determinado** (existe e é único) por qualquer um dos dados:

- três pontos não colineares;
- uma reta e um ponto fora dela;
- duas retas **concorrentes**;
- duas retas **paralelas distintas**.

Os três últimos casos se reduzem ao primeiro: basta escolher três pontos não colineares nas figuras dadas. Uma mesa de três pernas nunca balança — três pontos sempre estão num plano! Com quatro pernas, pode balançar.` },
    { tipo: 'definicao', titulo: 'Posições relativas de duas retas', md: String.raw`Duas retas distintas $r$ e $s$ no espaço podem ser:

- **concorrentes:** têm exatamente um ponto em comum (logo, são coplanares);
- **paralelas:** são coplanares e não têm ponto em comum;
- **reversas:** **não existe** plano que contenha as duas. Em particular, não se cortam e não são paralelas.

Retas concorrentes ou paralelas são chamadas **coplanares**. Atenção: "não se cortam" **não** implica "paralelas" no espaço!` },
    { tipo: 'figura', svg: svgCubo, legenda: 'No cubo ABCDEFGH: AB e BF são concorrentes; AB e HG são paralelas (pontilhado); AB e CG (em destaque) são reversas.' },
    { tipo: 'quiz', pergunta: String.raw`Num cubo, quantas arestas são **reversas** a uma aresta fixada (por exemplo, $AB$)?`, opcoes: [String.raw`$2$`, String.raw`$3$`, String.raw`$4$`, String.raw`$6$`], correta: 2, explicacao: String.raw`O cubo tem $12$ arestas. Tirando a própria $AB$, há $3$ paralelas a ela ($DC$, $EF$, $HG$) e $4$ concorrentes ($AD$, $AE$, $BC$, $BF$). Sobram $12 - 1 - 3 - 4 = 4$ reversas: $CG$, $DH$, $EH$, $FG$.` },
    { tipo: 'texto', titulo: 'Retas e planos, planos e planos', md: String.raw`**Reta e plano.** Uma reta $r$ e um plano $\alpha$ podem ser:
- $r$ **contida** em $\alpha$ (dois pontos em comum bastam);
- **secantes** (exatamente um ponto em comum);
- **paralelos** (nenhum ponto em comum).

Critério útil: se $r$ não está em $\alpha$ e é paralela a alguma reta de $\alpha$, então $r \parallel \alpha$.

**Dois planos** distintos podem ser **secantes** (cortam-se numa reta) ou **paralelos** (nenhum ponto comum). Critério: se um plano contém duas retas concorrentes, ambas paralelas a outro plano, os dois planos são paralelos.` },
    { tipo: 'definicao', titulo: 'Reta perpendicular a um plano', md: String.raw`Uma reta $r$ que corta o plano $\alpha$ no ponto $P$ é **perpendicular** a $\alpha$ quando é perpendicular a **todas** as retas de $\alpha$ que passam por $P$ (e, portanto, ortogonal a todas as retas de $\alpha$).

Verificar "todas" parece impossível... e é aí que entra o teorema abaixo: **bastam duas**.` },
    { tipo: 'teorema', titulo: 'Critério de perpendicularidade reta–plano', md: String.raw`Se uma reta $r$ é perpendicular a **duas retas concorrentes** $s$ e $t$ de um plano $\alpha$, no ponto $P$ em que elas se cortam, então $r$ é perpendicular a $\alpha$.`, prova: String.raw`Seja $u$ uma reta qualquer de $\alpha$ passando por $P$. Queremos $r \perp u$.

**Passo 1 — dois pontos simétricos.** Tome em $r$ pontos $X$ e $X'$ em lados opostos de $\alpha$ com $PX = PX'$.

**Passo 2 — uma reta auxiliar.** Trace em $\alpha$ uma reta que não passe por $P$ e corte $s$, $t$, $u$ em $S$, $T$, $U$.

**Passo 3 — mediatrizes.** No plano de $r$ e $s$, a reta $s$ é perpendicular a $XX'$ no seu ponto médio $P$: é a mediatriz. Logo $SX = SX'$. Do mesmo modo, $TX = TX'$.

**Passo 4 — congruências.** Os triângulos $XST$ e $X'ST$ são congruentes (LLL: $ST$ comum). Daí $\angle XSU = \angle X'SU$. Então $XSU \cong X'SU$ (LAL: $SX = SX'$, ângulo igual, $SU$ comum), o que dá $UX = UX'$.

**Passo 5 — conclusão.** $U$ é equidistante de $X$ e $X'$, logo o triângulo $XUX'$ é isósceles e a mediana $UP$ é também altura: $UP \perp XX'$, ou seja, $u \perp r$. Como $u$ era qualquer, $r \perp \alpha$.

**Comentário:** a ideia é trocar "perpendicular" por "equidistante de dois pontos simétricos", que se propaga por congruência.` },
    { tipo: 'figura', svg: svgPerpPlano, legenda: 'Se r é perpendicular às retas concorrentes s e t do plano α (em P), então r é perpendicular a toda reta de α.' },
    { tipo: 'definicao', titulo: 'Ângulos e distâncias no espaço', md: String.raw`- **Ângulo entre retas reversas** $r$ e $s$: por um ponto qualquer, trace paralelas $r' \parallel r$ e $s' \parallel s$ concorrentes; o ângulo (agudo ou reto) entre $r'$ e $s'$ é o ângulo entre $r$ e $s$. Se for $90^\circ$, as retas são **ortogonais**.
- **Distância de ponto a plano:** comprimento do segmento perpendicular do ponto ao plano.
- **Distância entre retas reversas:** comprimento do segmento da **perpendicular comum** (o único segmento que é perpendicular às duas).
- **Diedro:** figura formada por dois semiplanos de mesma origem (a aresta). Sua medida é o ângulo entre duas semirretas, uma em cada face, perpendiculares à aresta no mesmo ponto.` },
    { tipo: 'exemplo', titulo: 'Exemplo 1 — Ângulo e distância entre reversas no cubo', md: String.raw`No cubo $ABCDEFGH$ de aresta $a$ (base $ABCD$, com $E$ sobre $A$, $F$ sobre $B$ etc.):

(a) calcule o ângulo entre as retas reversas $AF$ e $BG$;
(b) calcule a distância entre as retas reversas $AB$ e $CG$.`, solucao: String.raw`**(a)** Precisamos de uma paralela a $BG$ passando por um ponto de $AF$. Note que $BG$ e $AH$ são diagonais de faces opostas ($BCGF$ e $ADHE$) e são paralelas (o quadrilátero $ABGH$ é um retângulo). Logo o ângulo pedido é $\angle FAH$.

O triângulo $AFH$ tem os três lados iguais a diagonais de faces: $AF = FH = AH = a\sqrt2$. É **equilátero**! Logo $\angle FAH = 60^\circ$.

**(b)** O segmento $BC$ é perpendicular a $AB$ (face quadrada) e perpendicular a $CG$ (outra face quadrada). Ele é a perpendicular comum, e a distância é $BC = a$.` },
    { tipo: 'texto', titulo: 'O que é um poliedro?', md: String.raw`Um **poliedro** é um sólido limitado por um número finito de polígonos planos, as **faces**, de modo que:
- cada lado de uma face é lado de **exatamente duas** faces (é uma **aresta**);
- duas faces com uma aresta comum não estão no mesmo plano.

Os vértices das faces são os **vértices** do poliedro. Usaremos sempre a notação brasileira:
$$V = \text{nº de vértices},\quad A = \text{nº de arestas},\quad F = \text{nº de faces}.$$

O poliedro é **convexo** quando, para cada face, o poliedro inteiro fica de um mesmo lado do plano dessa face (equivalentemente: o segmento que liga dois pontos quaisquer do sólido fica dentro dele). Cubos, pirâmides e prismas de base convexa são convexos.` },
    { tipo: 'figura', svg: svgPrismaPiramide, legenda: 'Prisma triangular (V = 6, A = 9, F = 5) e pirâmide quadrangular (V = 5, A = 8, F = 5). Arestas escondidas tracejadas.' },
    { tipo: 'teorema', titulo: 'Contagem dupla das arestas', md: String.raw`Em qualquer poliedro, se $F_n$ é o número de faces com $n$ lados e $V_k$ o número de vértices onde chegam $k$ arestas (vértices de **grau** $k$), então
$$2A = 3F_3 + 4F_4 + 5F_5 + \cdots \qquad\text{e}\qquad 2A = 3V_3 + 4V_4 + 5V_5 + \cdots$$
Como toda face tem pelo menos 3 lados e todo vértice tem grau pelo menos 3: $$2A \ge 3F \qquad\text{e}\qquad 2A \ge 3V.$$`, prova: String.raw`**Faces.** Some o número de lados de todas as faces. Cada aresta é lado de exatamente duas faces, então foi contada **duas vezes**: a soma é $2A$.

**Vértices.** Some os graus de todos os vértices. Cada aresta tem dois extremos, então também foi contada duas vezes: a soma é $2A$.

As desigualdades seguem porque cada parcela é pelo menos $3$ vezes o número de faces (ou vértices) correspondentes. Essa técnica, contar a mesma coisa de dois jeitos, é a **contagem dupla** — ferramenta número 1 em problemas de poliedros.` },
    { tipo: 'exemplo', titulo: 'Exemplo 2 — A bola de futebol', md: String.raw`A bola de futebol clássica é um poliedro convexo com $12$ faces pentagonais e $20$ hexagonais, e em cada vértice chegam $3$ arestas. Calcule $V$, $A$ e $F$.`, solucao: String.raw`**Faces:** $F = 12 + 20 = 32$.

**Arestas (contagem pelas faces):** $2A = 5\cdot12 + 6\cdot20 = 60 + 120 = 180$, logo $A = 90$.

**Vértices (contagem pelos graus):** $3V = 2A = 180$, logo $V = 60$.

**Conferência:** $V - A + F = 60 - 90 + 32 = 2$. Esse "2" não é coincidência — é a relação de Euler, a seguir.` },
    { tipo: 'teorema', titulo: 'Relação de Euler', md: String.raw`Para todo poliedro convexo, $$V - A + F = 2.$$`, prova: String.raw`Esboço da prova de Cauchy (as ideias principais, como cobradas no ENQ):

**Passo 1 — achatar.** Retire uma face do poliedro e "estique" o resto sobre um plano (pense no poliedro feito de borracha, olhado bem de perto através da face retirada). Obtemos uma rede plana com os mesmos $V$ vértices e $A$ arestas, e $F - 1$ regiões (polígonos). Basta provar que nessa rede $$V - A + (F-1) = 1.$$

**Passo 2 — triangular.** Trace diagonais nos polígonos que não são triângulos. Cada diagonal aumenta $A$ em $1$ e o número de regiões em $1$: a expressão $V - A + F'$ não muda.

**Passo 3 — desmontar pela borda.** Retire, um a um, triângulos da borda. Há dois tipos:
- triângulo com **uma** aresta na borda: somem $1$ aresta e $1$ região ($V - A + F'$ não muda);
- triângulo com **duas** arestas na borda: somem $1$ vértice, $2$ arestas e $1$ região (de novo, $-1 + 2 - 1 = 0$).

Escolhendo a ordem com cuidado (sempre um triângulo cuja remoção não desconecta a rede), chegamos a um único triângulo, para o qual $3 - 3 + 1 = 1$.

Como a expressão nunca mudou, ela valia $1$ desde o começo. Somando a face retirada: $V - A + F = 2$.` },
    { tipo: 'figura', svg: svgSchlegel, legenda: 'O primeiro passo da prova de Cauchy: o cubo, sem uma face, vira uma rede plana com V − A + (F − 1) = 1.' },
    { tipo: 'widget', widget: 'PoliedrosEuler' },
    { tipo: 'quiz', pergunta: String.raw`Um poliedro convexo tem $20$ faces, todas triangulares. Quantos vértices ele tem?`, opcoes: [String.raw`$10$`, String.raw`$12$`, String.raw`$20$`, String.raw`$30$`], correta: 1, explicacao: String.raw`$2A = 3\cdot20 = 60$, logo $A = 30$. Euler: $V = 2 + A - F = 2 + 30 - 20 = 12$. (É o icosaedro.)` },
    { tipo: 'teorema', titulo: 'Soma dos ângulos das faces', md: String.raw`Num poliedro convexo com $V$ vértices, a soma dos ângulos internos de **todas** as faces é $$S = (V - 2)\cdot 360^\circ.$$`, prova: String.raw`Uma face com $n_i$ lados tem soma de ângulos $(n_i - 2)\cdot180^\circ$. Somando sobre as $F$ faces:
$$S = 180^\circ\Big(\sum n_i - 2F\Big) = 180^\circ(2A - 2F) = 360^\circ(A - F),$$
usando $\sum n_i = 2A$. Por Euler, $A - F = V - 2$. Logo $S = 360^\circ(V-2)$.

**Verificação:** cubo: $6$ faces com $360^\circ$ cada $= 2160^\circ = 360^\circ\cdot(8 - 2)$. ✓` },
    { tipo: 'atencao', md: String.raw`Cuidados com Euler:
- A relação vale para poliedros **convexos** (e para os "sem buracos"). Um poliedro em forma de moldura de quadro (com um furo) tem $V - A + F = 0$.
- Nem todo terno $(V, A, F)$ com $V - A + F = 2$ corresponde a um poliedro! É preciso também $2A \ge 3F$ e $2A \ge 3V$. Por exemplo, $(V, A, F) = (3, 3, 2)$ satisfaz Euler, mas não existe poliedro assim.` },
    { tipo: 'definicao', titulo: 'Poliedros regulares (de Platão)', md: String.raw`Um poliedro convexo é **regular** quando:
- todas as faces são polígonos regulares congruentes (digamos, com $p$ lados);
- em todos os vértices concorre o mesmo número $q$ de arestas.

Os cinco poliedros regulares são: **tetraedro** $(p,q) = (3,3)$, **hexaedro/cubo** $(4,3)$, **octaedro** $(3,4)$, **dodecaedro** $(5,3)$ e **icosaedro** $(3,5)$.` },
    { tipo: 'figura', svg: svgVertice, legenda: 'Em torno de um vértice, a soma dos ângulos das faces precisa ser menor que 360° — senão a "tampa" fica plana e não fecha um sólido.' },
    { tipo: 'teorema', titulo: 'Existem exatamente cinco poliedros regulares', md: String.raw`Os únicos pares possíveis $(p, q)$ são $(3,3)$, $(3,4)$, $(4,3)$, $(3,5)$ e $(5,3)$.`, prova: String.raw`**Prova 1 — pelos ângulos.** Em cada vértice chegam $q \ge 3$ faces, cada uma com ângulo interno $\frac{(p-2)180^\circ}{p}$. Para o vértice "fechar" no espaço, a soma deve ser **menor** que $360^\circ$:
$$q\cdot\frac{(p-2)180^\circ}{p} < 360^\circ \iff q(p-2) < 2p \iff (p-2)(q-2) < 4.$$
Com $p, q \ge 3$, os fatores $p - 2$ e $q - 2$ são inteiros $\ge 1$ com produto $< 4$: as possibilidades são $1\cdot1$, $1\cdot2$, $2\cdot1$, $1\cdot3$, $3\cdot1$, ou seja, os cinco pares listados.

**Prova 2 — por Euler.** Contagem dupla: $pF = 2A$ e $qV = 2A$. Substituindo em $V - A + F = 2$:
$$\frac{2A}{q} - A + \frac{2A}{p} = 2 \iff \frac1p + \frac1q = \frac12 + \frac1A > \frac12.$$
Se $p, q \ge 4$, então $\frac1p + \frac1q \le \frac12$: impossível. Logo $p = 3$ ou $q = 3$; e com um deles igual a $3$, o outro precisa satisfazer $\frac1x > \frac16$, isto é, $x \in \{3, 4, 5\}$.

Além disso, a relação dá $A = \frac{2pq}{2p + 2q - pq}$, de onde saem $V$ e $F$. A existência dos cinco é mostrada construindo-os (o que os gregos já faziam).` },
    { tipo: 'widget', widget: 'PlatonicosCondicao' },
    { tipo: 'exemplo', titulo: 'Exemplo 3 — A tabela dos cinco', md: String.raw`Use $A = \frac{2pq}{2p+2q-pq}$, $F = \frac{2A}{p}$ e $V = \frac{2A}{q}$ para montar a tabela dos poliedros de Platão.`, solucao: String.raw`| Poliedro | $(p,q)$ | $V$ | $A$ | $F$ |
|---|---|---|---|---|
| Tetraedro | $(3,3)$ | $4$ | $6$ | $4$ |
| Cubo | $(4,3)$ | $8$ | $12$ | $6$ |
| Octaedro | $(3,4)$ | $6$ | $12$ | $8$ |
| Dodecaedro | $(5,3)$ | $20$ | $30$ | $12$ |
| Icosaedro | $(3,5)$ | $12$ | $30$ | $20$ |

Exemplo de conta (dodecaedro): $A = \frac{2\cdot5\cdot3}{10 + 6 - 15} = 30$, $F = \frac{60}{5} = 12$, $V = \frac{60}{3} = 20$.

Repare na **dualidade**: cubo ↔ octaedro e dodecaedro ↔ icosaedro trocam $V$ com $F$ (e $p$ com $q$); o tetraedro é dual de si mesmo.` },
    { tipo: 'quiz', pergunta: String.raw`Qual par $(p, q)$ — faces de $p$ lados, $q$ faces por vértice — corresponde a um poliedro regular?`, opcoes: [String.raw`$(3, 6)$`, String.raw`$(4, 4)$`, String.raw`$(6, 3)$`, String.raw`$(3, 5)$`], correta: 3, explicacao: String.raw`Precisamos de $(p-2)(q-2) < 4$. Para $(3,6)$, $(4,4)$ e $(6,3)$ o produto é exatamente $4$: os ângulos somam $360^\circ$ e formam ladrilhamentos do plano, não sólidos. $(3,5)$ dá $1\cdot3 = 3 < 4$: é o icosaedro.` },
    { tipo: 'texto', titulo: 'Prismas, pirâmides e truncamentos', md: String.raw`Famílias que aparecem sempre:

- **Prisma** de base $n$-gonal: $V = 2n$, $A = 3n$, $F = n + 2$.
- **Pirâmide** de base $n$-gonal: $V = n + 1$, $A = 2n$, $F = n + 1$.

Em ambos, $V - A + F = 2$ (confira!).

**Truncamento.** "Cortar a ponta" de um vértice de grau $k$ por um plano próximo a ele: o vértice some, surgem $k$ vértices novos, $k$ arestas novas e $1$ face nova ($k$-gonal). Efeito: $\Delta V = k - 1$, $\Delta A = k$, $\Delta F = 1$, e $\Delta V - \Delta A + \Delta F = 0$ — Euler se preserva.` },
    { tipo: 'exemplo', titulo: 'Exemplo 4 — Cubo truncado', md: String.raw`Cortam-se os $8$ vértices de um cubo por planos próximos a eles, sem que os cortes se toquem. Quantos vértices, arestas e faces tem o novo poliedro?`, solucao: String.raw`Cada vértice do cubo tem grau $3$.

- **Faces:** as $6$ originais (agora octogonais) + $8$ triângulos novos: $F = 14$.
- **Vértices:** cada vértice antigo vira $3$ novos: $V = 8\cdot3 = 24$.
- **Arestas:** as $12$ originais (encurtadas) + $3$ por corte: $A = 12 + 24 = 36$.

Conferência: $24 - 36 + 14 = 2$ ✓. E pela contagem dupla: $2A = 8\cdot3 + 6\cdot8 = 72$ ✓.` },
    { tipo: 'quiz', pergunta: String.raw`Uma pirâmide de base pentagonal tem $(V, A, F)$ igual a:`, opcoes: [String.raw`$(5, 10, 5)$`, String.raw`$(6, 10, 6)$`, String.raw`$(6, 15, 7)$`, String.raw`$(10, 15, 7)$`], correta: 1, explicacao: String.raw`$V = n + 1 = 6$, $A = 2n = 10$, $F = n + 1 = 6$. A opção $(10, 15, 7)$ é o prisma pentagonal.` },
    { tipo: 'exemplo', titulo: 'Exemplo 5 — Por que sempre 12 pentágonos? (nível ENQ)', md: String.raw`Um poliedro convexo tem apenas faces pentagonais e hexagonais, e em cada vértice chegam exatamente $3$ arestas. Prove que ele tem exatamente $12$ faces pentagonais.`, solucao: String.raw`Sejam $x$ o número de pentágonos e $y$ o de hexágonos.

**Contagem dupla pelas faces:** $2A = 5x + 6y$.

**Contagem dupla pelos vértices:** $3V = 2A$, logo $V = \frac{5x + 6y}{3}$.

**Euler:** $V - A + F = 2$:
$$\frac{5x + 6y}{3} - \frac{5x + 6y}{2} + x + y = 2.$$
Multiplicando por $6$: $10x + 12y - 15x - 18y + 6x + 6y = 12$, ou seja, $x = 12$.

O número de hexágonos é livre (a bola de futebol tem $20$; o dodecaedro tem $0$) — mas os pentágonos são **sempre** $12$. É por isso que as moléculas de fulereno sempre têm 12 anéis pentagonais!` },
    { tipo: 'dica', md: String.raw`Roteiro para problemas de contagem em poliedros:
1. escreva $F$ como soma dos tipos de face;
2. escreva $2A$ pela soma dos lados das faces;
3. se souber os graus, escreva $2A$ pela soma dos graus;
4. feche com $V - A + F = 2$.
Três equações, três incógnitas — quase sempre resolve.` },
  ],
  pontosChave: [
    { ideia: 'Determinação de plano: três pontos não colineares, reta e ponto fora, duas concorrentes, duas paralelas distintas', termos: ['tres pontos', 'nao colineares', 'determina', 'concorrentes', 'paralelas distintas'] },
    { ideia: 'Retas reversas: não coplanares (não se cortam e não são paralelas)', termos: ['reversa', 'nao coplanar', 'coplanares'] },
    { ideia: 'Critério: reta perpendicular a duas concorrentes do plano é perpendicular ao plano', termos: ['perpendicular ao plano', 'duas retas concorrentes', 'criterio', 'perpendicular a duas'] },
    { ideia: 'Ângulo entre reversas por paralelas; distância entre reversas pela perpendicular comum', termos: ['angulo entre reversas', 'paralela', 'perpendicular comum', 'distancia'] },
    { ideia: 'Contagem dupla: 2A = soma dos lados das faces = soma dos graus dos vértices', termos: ['2a', 'contagem dupla', 'soma dos lados', 'grau'] },
    { ideia: 'Relação de Euler V − A + F = 2 para poliedros convexos', termos: ['euler', 'v - a + f', 'v-a+f', '= 2'] },
    { ideia: 'Existem exatamente cinco poliedros regulares (Platão): tetraedro, cubo, octaedro, dodecaedro, icosaedro', termos: ['platao', 'cinco', 'regular', 'tetraedro', 'icosaedro', 'dodecaedro', 'octaedro'] },
  ],
  questoes: [
    { id: 'ge-poli-q01', tipo: 'mc', categoria: 'calculo', dificuldade: 1, enunciado: String.raw`Quantas arestas tem um prisma de base hexagonal?`, opcoes: [String.raw`$18$`, String.raw`$12$`, String.raw`$24$`, String.raw`$8$`, String.raw`$20$`], correta: 0, solucao: String.raw`Prisma $n$-gonal: $A = 3n$ ($n$ arestas em cada base e $n$ laterais). Com $n = 6$: $A = 18$.` },
    { id: 'ge-poli-q02', tipo: 'num', categoria: 'calculo', dificuldade: 1, enunciado: String.raw`Quantas arestas tem uma pirâmide de base octogonal?`, resposta: 16, solucao: String.raw`$8$ arestas na base e $8$ laterais (uma de cada vértice da base até o ápice): $A = 2n = 16$.` },
    { id: 'ge-poli-q03', tipo: 'mc', categoria: 'conceito', dificuldade: 1, enunciado: String.raw`Duas retas do espaço são chamadas **reversas** quando:`, opcoes: ['não existe plano que contenha ambas', 'não têm ponto em comum', 'são perpendiculares e não se cortam', 'estão em planos paralelos', 'formam ângulo de 90°'], correta: 0, solucao: String.raw`Reversas = não coplanares. "Não ter ponto comum" também inclui as paralelas, portanto não serve como definição. Retas em planos paralelos podem ser paralelas ou reversas.` },
    { id: 'ge-poli-q04', tipo: 'mc', categoria: 'conceito', dificuldade: 1, enunciado: String.raw`Qual dos dados abaixo **não** determina um plano?`, opcoes: ['três pontos não colineares', 'uma reta e um ponto fora dela', 'duas retas concorrentes', 'duas retas paralelas distintas', 'duas retas reversas'], correta: 4, solucao: String.raw`Duas retas reversas, por definição, não estão num mesmo plano. Os outros quatro casos determinam um único plano.` },
    { id: 'ge-poli-q05', tipo: 'num', categoria: 'calculo', dificuldade: 2, enunciado: String.raw`Um poliedro convexo tem $8$ faces triangulares e $6$ faces quadrangulares. Quantos vértices ele tem?`, resposta: 12, solucao: String.raw`$F = 14$; $2A = 3\cdot8 + 4\cdot6 = 48$, logo $A = 24$. Euler: $V = 2 + A - F = 2 + 24 - 14 = 12$. (É o cuboctaedro.)` },
    { id: 'ge-poli-q06', tipo: 'mc', categoria: 'calculo', dificuldade: 2, enunciado: String.raw`Um poliedro convexo tem $6$ vértices e $12$ arestas. O número de faces é:`, opcoes: [String.raw`$8$`, String.raw`$6$`, String.raw`$4$`, String.raw`$10$`, String.raw`$12$`], correta: 0, solucao: String.raw`$F = 2 - V + A = 2 - 6 + 12 = 8$. (Por exemplo, o octaedro.)` },
    { id: 'ge-poli-q07', tipo: 'num', categoria: 'calculo', dificuldade: 2, enunciado: String.raw`Qual é a soma, em graus, dos ângulos internos de todas as faces de um poliedro convexo com $10$ vértices?`, resposta: 2880, solucao: String.raw`$S = (V - 2)\cdot360^\circ = 8\cdot360^\circ = 2880^\circ$.` },
    { id: 'ge-poli-q08', tipo: 'mc', categoria: 'conceito', dificuldade: 2, enunciado: String.raw`Em um cubo, o número de arestas reversas a uma aresta fixada é:`, figura: svgCubo, opcoes: [String.raw`$4$`, String.raw`$3$`, String.raw`$6$`, String.raw`$8$`, String.raw`$2$`], correta: 0, solucao: String.raw`Das outras $11$ arestas, $3$ são paralelas e $4$ concorrentes à fixada. Restam $4$ reversas.` },
    { id: 'ge-poli-q09', tipo: 'mc', categoria: 'calculo', dificuldade: 2, enunciado: String.raw`No cubo $ABCDEFGH$ (base $ABCD$; $E, F, G, H$ acima de $A, B, C, D$), o ângulo entre as retas reversas $AF$ e $BG$ é:`, figura: svgCubo, opcoes: [String.raw`$60^\circ$`, String.raw`$45^\circ$`, String.raw`$90^\circ$`, String.raw`$30^\circ$`, String.raw`$120^\circ$`], correta: 0, solucao: String.raw`$BG \parallel AH$, então o ângulo é $\angle FAH$. O triângulo $AFH$ tem lados iguais (diagonais de faces), é equilátero: $60^\circ$.` },
    { id: 'ge-poli-q10', tipo: 'num', categoria: 'calculo', dificuldade: 2, enunciado: String.raw`Um poliedro convexo tem $20$ vértices, e em cada vértice concorrem $3$ arestas. Quantas faces ele tem?`, resposta: 12, solucao: String.raw`$2A = 3\cdot20 = 60$, logo $A = 30$. $F = 2 - V + A = 2 - 20 + 30 = 12$.` },
    { id: 'ge-poli-q11', tipo: 'mc', categoria: 'calculo', dificuldade: 3, enunciado: String.raw`Um poliedro convexo tem $12$ faces, umas triangulares e outras pentagonais, e $10$ vértices. O número de faces triangulares é:`, opcoes: [String.raw`$10$`, String.raw`$2$`, String.raw`$8$`, String.raw`$6$`, String.raw`$12$`], correta: 0, solucao: String.raw`Euler: $A = V + F - 2 = 20$. Com $t$ triângulos e $q$ pentágonos: $t + q = 12$ e $3t + 5q = 2A = 40$. Subtraindo $3\times$ a primeira: $2q = 4$, $q = 2$ e $t = 10$. (É o antiprisma pentagonal.)` },
    { id: 'ge-poli-q12', tipo: 'mc', categoria: 'calculo', dificuldade: 3, enunciado: String.raw`Quantas diagonais (segmentos ligando dois vértices que não estão numa mesma face) tem o icosaedro regular?`, opcoes: [String.raw`$36$`, String.raw`$66$`, String.raw`$30$`, String.raw`$6$`, String.raw`$42$`], correta: 0, solucao: String.raw`O icosaedro tem $V = 12$ e $A = 30$. Pares de vértices: $\binom{12}{2} = 66$. Como as faces são triângulos, não há diagonais de faces; descontamos só as arestas: $66 - 30 = 36$.` },
    { id: 'ge-poli-q13', tipo: 'num', categoria: 'calculo', dificuldade: 3, enunciado: String.raw`Os $4$ vértices de um tetraedro regular são "cortados" por planos próximos a eles (sem que os cortes se toquem). Quantas arestas tem o poliedro obtido?`, resposta: 18, solucao: String.raw`Cada vértice tem grau $3$: o corte cria $3$ arestas novas. $A = 6 + 4\cdot3 = 18$. (Confira: $V = 12$, $F = 8$, $12 - 18 + 8 = 2$.)` },
    { id: 'ge-poli-q14', tipo: 'mc', categoria: 'conceito', dificuldade: 2, enunciado: String.raw`Para garantir que uma reta $r$, que corta o plano $\alpha$ em $P$, seja perpendicular a $\alpha$, basta verificar que $r$ é perpendicular a:`, opcoes: ['duas retas concorrentes de α passando por P', 'uma reta qualquer de α passando por P', 'duas retas paralelas de α', 'uma reta de α que não passa por P', 'nenhuma: é preciso testar todas as retas de α'], correta: 0, solucao: String.raw`É o critério de perpendicularidade: duas retas **concorrentes** bastam. Uma só, ou duas paralelas, não bastam (pense numa reta inclinada perpendicular a uma única direção do plano).` },
    { id: 'ge-poli-q15', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 1, enunciado: String.raw`Considere um prisma e uma pirâmide cujas bases são polígonos convexos de $n$ lados.`, itens: [
      { enunciado: String.raw`(a) Determine $V$, $A$ e $F$ do prisma e da pirâmide, justificando a contagem.`, valor: 0.75, solucao: String.raw`**Prisma:** $n$ vértices em cada base, $V = 2n$; $n$ arestas em cada base e $n$ arestas laterais, $A = 3n$; $2$ bases e $n$ faces laterais (paralelogramos), $F = n + 2$.

**Pirâmide:** $n$ vértices da base e o ápice, $V = n + 1$; $n$ arestas da base e $n$ laterais, $A = 2n$; a base e $n$ faces laterais triangulares, $F = n + 1$.` },
      { enunciado: String.raw`(b) Verifique a relação de Euler em ambos os casos.`, valor: 0.5, solucao: String.raw`Prisma: $2n - 3n + (n+2) = 2$. Pirâmide: $(n+1) - 2n + (n+1) = 2$.` },
    ], valor: 1.25, solucao: String.raw`Contagem direta seguida de verificação algébrica.`, rubrica: ['0,375: contagens do prisma justificadas', '0,375: contagens da pirâmide justificadas', '0,5: verifica Euler nos dois casos'] },
    { id: 'ge-poli-q16', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, enunciado: String.raw`Prove que existem no máximo cinco tipos de poliedros regulares, isto é, que os únicos pares possíveis $(p, q)$ — faces com $p$ lados e $q$ arestas em cada vértice — são $(3,3)$, $(3,4)$, $(4,3)$, $(3,5)$ e $(5,3)$. Determine $V$, $A$ e $F$ em cada caso.`, figura: svgVertice, valor: 1.25, solucao: String.raw`Por contagem dupla, $pF = 2A$ e $qV = 2A$. Substituindo em $V - A + F = 2$:
$$\frac{2A}{q} - A + \frac{2A}{p} = 2 \Rightarrow \frac1p + \frac1q = \frac12 + \frac1A > \frac12.$$
Como $p, q \ge 3$: se ambos fossem $\ge 4$, teríamos $\frac1p + \frac1q \le \frac12$, absurdo. Logo $p = 3$ ou $q = 3$. Se $p = 3$: $\frac1q > \frac16$, $q \in \{3,4,5\}$. Se $q = 3$: $p \in \{3,4,5\}$. Pares: $(3,3), (3,4), (3,5), (4,3), (5,3)$.

Com $A = \frac{2pq}{2p + 2q - pq}$, $F = \frac{2A}{p}$, $V = \frac{2A}{q}$:
$(3,3)$: $V = 4, A = 6, F = 4$; $(4,3)$: $8, 12, 6$; $(3,4)$: $6, 12, 8$; $(5,3)$: $20, 30, 12$; $(3,5)$: $12, 30, 20$.

(Alternativa: soma dos ângulos em cada vértice $< 360^\circ$ dá $(p-2)(q-2) < 4$.)`, rubrica: ['0,25: escreve pF = 2A e qV = 2A', '0,25: substitui em Euler e obtém 1/p + 1/q > 1/2', '0,5: analisa os casos e conclui os cinco pares', '0,25: calcula V, A, F'] },
    { id: 'ge-poli-q17', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, enunciado: String.raw`Um poliedro convexo tem apenas faces pentagonais e hexagonais, e em cada vértice concorrem exatamente $3$ arestas. Prove que ele possui exatamente $12$ faces pentagonais.`, valor: 1.25, solucao: String.raw`Sejam $x$ pentágonos e $y$ hexágonos. Então $F = x + y$; $2A = 5x + 6y$ (cada aresta em duas faces); $3V = 2A$ (cada vértice de grau 3, cada aresta com dois extremos). Euler:
$$\frac{5x+6y}{3} - \frac{5x+6y}{2} + x + y = 2.$$
Multiplicando por $6$: $10x + 12y - 15x - 18y + 6x + 6y = 12 \Rightarrow x = 12$.`, rubrica: ['0,25: 2A = 5x + 6y', '0,25: 3V = 2A', '0,25: aplica Euler', '0,5: resolve e conclui x = 12'] },
    { id: 'ge-poli-q18', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, enunciado: String.raw`Prove que, num poliedro convexo com $V$ vértices, a soma dos ângulos internos de todas as faces é $(V - 2)\cdot360^\circ$.`, valor: 1.25, solucao: String.raw`Se a face $i$ tem $n_i$ lados, a soma de seus ângulos é $(n_i - 2)180^\circ$. Somando:
$$S = 180^\circ\sum_{i=1}^{F}(n_i - 2) = 180^\circ\Big(\sum n_i - 2F\Big).$$
Cada aresta é lado de duas faces: $\sum n_i = 2A$. Logo $S = 180^\circ(2A - 2F) = 360^\circ(A - F)$. Por Euler, $A - F = V - 2$, e $S = (V-2)\cdot360^\circ$.`, rubrica: ['0,25: soma dos ângulos de cada face', '0,5: usa Σ nᵢ = 2A', '0,5: aplica Euler e conclui'] },
    { id: 'ge-poli-q19', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, enunciado: String.raw`Prove que não existe poliedro convexo com exatamente $7$ arestas.`, valor: 1.25, solucao: String.raw`Toda face tem pelo menos $3$ lados e todo vértice tem grau pelo menos $3$; por contagem dupla, $2A \ge 3F$ e $2A \ge 3V$.

Com $A = 7$: $3F \le 14 \Rightarrow F \le 4$ e $3V \le 14 \Rightarrow V \le 4$. Então $V + F \le 8$.

Mas Euler exige $V + F = A + 2 = 9$. Contradição. Logo não existe tal poliedro. (Já com $A = 6$ existe: o tetraedro.)`, rubrica: ['0,5: justifica 2A ≥ 3F e 2A ≥ 3V', '0,25: deduz V ≤ 4 e F ≤ 4', '0,5: confronta com V + F = 9 (Euler)'] },
    { id: 'ge-poli-q20', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, enunciado: String.raw`No cubo $ABCDEFGH$ (base $ABCD$; $E, F, G, H$ acima de $A, B, C, D$, respectivamente), prove que a diagonal $AG$ é perpendicular ao plano $BDE$.`, figura: svgCubo, valor: 1.25, solucao: String.raw`Pelo critério, basta mostrar que $AG$ é perpendicular a duas retas concorrentes do plano $BDE$, por exemplo $BD$ e $BE$.

**$AG \perp BD$.** Na base quadrada, $BD \perp AC$. Além disso $CG$ é perpendicular ao plano da base, logo $CG \perp BD$. Assim $BD$ é perpendicular às concorrentes $AC$ e $CG$, portanto ao plano $ACGE$ (critério), que contém $AG$. Logo $BD \perp AG$.

**$AG \perp BE$.** Na face $ABFE$, $BE \perp AF$. A aresta $FG$ é perpendicular ao plano $ABFE$, logo $FG \perp BE$. Então $BE$ é perpendicular ao plano $AFG$ (que contém $A$, $F$, $G$, logo contém $AG$). Portanto $BE \perp AG$.

Como $BD$ e $BE$ são concorrentes (em $B$) e estão no plano $BDE$, segue que $AG \perp (BDE)$.

(Conferência por coordenadas: $A = (0,0,0)$, $G = (1,1,1)$, $\vec{BD} = (-1,1,0)$, $\vec{BE} = (-1,0,1)$; ambos têm produto escalar $0$ com $(1,1,1)$.)`, rubrica: ['0,25: reduz ao critério (duas concorrentes)', '0,5: prova AG ⊥ BD', '0,5: prova AG ⊥ BE e conclui'] },
  ],
  ficha: {
    definicoes: [
      { nome: 'Retas reversas', md: String.raw`Retas que não estão num mesmo plano.` },
      { nome: 'Reta perpendicular a plano', md: String.raw`$r \perp \alpha$ em $P$ se $r$ é perpendicular a todas as retas de $\alpha$ por $P$.` },
      { nome: 'Ângulo entre reversas', md: String.raw`Ângulo entre paralelas a elas traçadas por um mesmo ponto; $90^\circ \Rightarrow$ ortogonais.` },
      { nome: 'Distância entre reversas', md: String.raw`Comprimento da perpendicular comum.` },
      { nome: 'Diedro', md: String.raw`Dois semiplanos de mesma aresta; mede-se por semirretas perpendiculares à aresta num mesmo ponto.` },
      { nome: 'Poliedro convexo', md: String.raw`Fica inteiro de um lado do plano de cada face.` },
      { nome: 'Poliedro regular', md: String.raw`Faces polígonos regulares congruentes ($p$ lados) e mesmo número $q$ de arestas em cada vértice.` },
    ],
    resultados: [
      { tipo: 'Proposição', nome: 'Determinação do plano', md: String.raw`3 pontos não colineares; reta + ponto fora; 2 concorrentes; 2 paralelas distintas.` },
      { tipo: 'Teorema', nome: 'Critério de perpendicularidade', md: String.raw`$r$ perpendicular a duas concorrentes de $\alpha$ (no ponto comum) $\Rightarrow r \perp \alpha$.` },
      { tipo: 'Propriedade', nome: 'Contagem dupla', md: String.raw`$2A = \sum(\text{lados das faces}) = \sum(\text{graus dos vértices})$; $2A \ge 3F$, $2A \ge 3V$.` },
      { tipo: 'Teorema', nome: 'Euler', md: String.raw`Poliedro convexo: $V - A + F = 2$.` },
      { tipo: 'Corolário', nome: 'Soma dos ângulos das faces', md: String.raw`$S = (V - 2)\cdot 360^\circ$.` },
      { tipo: 'Teorema', nome: 'Platão', md: String.raw`Só 5 regulares: $(p,q) \in \{(3,3),(4,3),(3,4),(5,3),(3,5)\}$; $\frac1p + \frac1q > \frac12$, $(p-2)(q-2) < 4$.` },
      { tipo: 'Fórmula', nome: 'Arestas do regular', md: String.raw`$A = \frac{2pq}{2p + 2q - pq}$, $F = \frac{2A}{p}$, $V = \frac{2A}{q}$.` },
      { tipo: 'Fórmula', nome: 'Prisma e pirâmide', md: String.raw`Prisma: $(2n, 3n, n+2)$; pirâmide: $(n+1, 2n, n+1)$.` },
      { tipo: 'Propriedade', nome: 'Truncar vértice de grau k', md: String.raw`$\Delta V = k - 1$, $\Delta A = k$, $\Delta F = 1$.` },
      { tipo: 'Corolário', nome: 'Faces 5 e 6 com vértices de grau 3', md: String.raw`Exatamente $12$ pentágonos.` },
      { tipo: 'Corolário', nome: 'Não existe com 7 arestas', md: String.raw`$A \ge 6$ e $A \ne 7$ para poliedros convexos.` },
    ],
    dicas: [
      String.raw`Problemas de contagem: monte $F$, $2A$ (faces), $2A$ (graus) e Euler — e resolva o sistema.`,
      String.raw`Ângulo entre reversas: substitua uma delas por uma paralela que corte a outra (no cubo, procure diagonais de faces paralelas).`,
      String.raw`Para provar $r \perp \alpha$, ache duas retas concorrentes em $\alpha$ perpendiculares a $r$.`,
      String.raw`Diagonais de poliedro: $\binom{V}{2} - A - (\text{diagonais das faces})$.`,
    ],
    erros: [
      String.raw`No espaço, "não se cortam" não significa "paralelas": podem ser reversas.`,
      String.raw`Perpendicular a uma só reta do plano (ou a duas paralelas) não garante perpendicularidade ao plano.`,
      String.raw`Euler exige poliedro convexo (sem furos); e $V - A + F = 2$ sozinho não garante que o poliedro exista.`,
    ],
  },
};
