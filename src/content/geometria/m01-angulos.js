// Módulo 1 — Conceitos primitivos, ângulos e paralelismo
const FIG_PRIMITIVOS = `<svg viewBox="0 0 420 170" xmlns="http://www.w3.org/2000/svg">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="20" y1="40" x2="400" y2="40"/>
    <polyline points="28,34 20,40 28,46"/><polyline points="392,34 400,40 392,46"/>
    <line x1="80" y1="95" x2="260" y2="95" stroke="var(--accent)" stroke-width="3"/>
    <line x1="80" y1="145" x2="400" y2="145" stroke="var(--accent-2)" stroke-width="3"/>
    <polyline points="392,139 400,145 392,151" stroke="var(--accent-2)"/>
  </g>
  <g fill="currentColor">
    <circle cx="140" cy="40" r="4"/><circle cx="300" cy="40" r="4"/>
    <circle cx="80" cy="95" r="4"/><circle cx="260" cy="95" r="4"/>
    <circle cx="80" cy="145" r="4"/><circle cx="200" cy="145" r="4"/>
    <text x="134" y="28" font-size="14">P</text><text x="294" y="28" font-size="14">Q</text>
    <text x="370" y="30" font-size="14" font-style="italic">r</text>
    <text x="72" y="85" font-size="14">A</text><text x="254" y="85" font-size="14">B</text>
    <text x="290" y="100" font-size="13">segmento AB</text>
    <text x="72" y="135" font-size="14">O</text><text x="194" y="135" font-size="14">C</text>
    <text x="250" y="135" font-size="13">semirreta OC</text>
  </g>
</svg>`;

const FIG_OPV = `<svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="40" y1="40" x2="320" y2="160"/>
    <line x1="40" y1="160" x2="320" y2="40"/>
    <path d="M 213 86 A 35 35 0 0 1 213 114" stroke="var(--accent)" stroke-width="3"/>
    <path d="M 147 114 A 35 35 0 0 1 147 86" stroke="var(--accent)" stroke-width="3"/>
    <path d="M 154 89 A 28 28 0 0 1 206 89" stroke="var(--accent-2)" stroke-width="3"/>
    <path d="M 206 111 A 28 28 0 0 1 154 111" stroke="var(--accent-2)" stroke-width="3"/>
  </g>
  <g fill="currentColor" font-size="15">
    <text x="224" y="105">α</text><text x="126" y="105">α</text>
    <text x="175" y="76">β</text><text x="175" y="136">β</text>
    <text x="176" y="122" font-size="12">O</text>
  </g>
</svg>`;

const FIG_TRANSVERSAL = `<svg viewBox="0 0 420 240" xmlns="http://www.w3.org/2000/svg">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="20" y1="70" x2="400" y2="70"/>
    <line x1="20" y1="170" x2="400" y2="170"/>
    <line x1="150" y1="20" x2="290" y2="220" stroke="var(--accent)" stroke-width="2.5"/>
  </g>
  <g fill="currentColor" font-size="15">
    <text x="385" y="62" font-style="italic">r</text>
    <text x="385" y="162" font-style="italic">s</text>
    <text x="292" y="215" font-style="italic" fill="var(--accent)">t</text>
    <text x="160" y="62">1</text><text x="198" y="62">2</text>
    <text x="168" y="90">3</text><text x="204" y="90">4</text>
    <text x="230" y="162">5</text><text x="268" y="162">6</text>
    <text x="238" y="190">7</text><text x="274" y="190">8</text>
  </g>
</svg>`;

const FIG_SOMA = `<svg viewBox="0 0 400 210" xmlns="http://www.w3.org/2000/svg">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <polygon points="60,180 340,180 150,50"/>
    <line x1="20" y1="50" x2="380" y2="50" stroke="var(--accent)" stroke-dasharray="6 5"/>
    <path d="M 92 180 A 32 32 0 0 0 79 154" stroke="var(--accent)" stroke-width="3"/>
    <path d="M 305 180 A 35 35 0 0 1 311 167" stroke="var(--accent-2)" stroke-width="3"/>
    <path d="M 125 50 A 25 25 0 0 0 136 71" stroke="var(--accent)" stroke-width="3"/>
    <path d="M 175 50 A 25 25 0 0 1 171 63" stroke="var(--accent-2)" stroke-width="3"/>
  </g>
  <g fill="currentColor" font-size="15">
    <text x="144" y="40">A</text><text x="42" y="196">B</text><text x="344" y="196">C</text>
    <text x="96" y="170">β</text><text x="285" y="174">γ</text>
    <text x="108" y="68">β</text><text x="182" y="68">γ</text><text x="147" y="84">α</text>
    <text x="320" y="44" fill="var(--accent)" font-style="italic">r ∥ BC</text>
  </g>
</svg>`;

const FIG_EXTERNO = `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <polygon points="140,40 60,180 260,180"/>
    <line x1="260" y1="180" x2="380" y2="180" stroke-dasharray="6 5"/>
    <path d="M 300 180 A 40 40 0 0 0 237 147" stroke="var(--accent)" stroke-width="3"/>
  </g>
  <g fill="currentColor" font-size="15">
    <text x="134" y="30">A</text><text x="42" y="196">B</text><text x="254" y="198">C</text><text x="372" y="198">D</text>
    <text x="290" y="160" fill="var(--accent)">e</text>
  </g>
</svg>`;

const FIG_BICO = `<svg viewBox="0 0 380 240" xmlns="http://www.w3.org/2000/svg">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="20" y1="40" x2="360" y2="40"/>
    <line x1="20" y1="200" x2="360" y2="200"/>
    <polyline points="80,40 260,120 80,200" stroke="var(--accent)" stroke-width="2.5"/>
    <line x1="20" y1="120" x2="360" y2="120" stroke-dasharray="5 5"/>
    <path d="M 130 40 A 50 50 0 0 1 126 60" stroke="var(--accent-2)" stroke-width="3"/>
    <path d="M 130 200 A 50 50 0 0 0 126 180" stroke="var(--accent-2)" stroke-width="3"/>
    <path d="M 225 104 A 38 38 0 0 0 225 136" stroke="var(--accent)" stroke-width="3"/>
  </g>
  <g fill="currentColor" font-size="15">
    <text x="345" y="32" font-style="italic">r</text><text x="345" y="192" font-style="italic">s</text>
    <text x="345" y="112" font-style="italic">t</text>
    <text x="72" y="30">A</text><text x="72" y="220">B</text><text x="266" y="125">P</text>
    <text x="136" y="58">α</text><text x="136" y="192">β</text><text x="204" y="125">x</text>
  </g>
</svg>`;

const FIG_Q_BICO = `<svg viewBox="0 0 380 240" xmlns="http://www.w3.org/2000/svg">
  <g stroke="currentColor" stroke-width="2" fill="none">
    <line x1="20" y1="40" x2="360" y2="40"/>
    <line x1="20" y1="200" x2="360" y2="200"/>
    <polyline points="80,40 260,120 80,200" stroke="var(--accent)" stroke-width="2.5"/>
  </g>
  <g fill="currentColor" font-size="14">
    <text x="345" y="32" font-style="italic">r</text><text x="345" y="192" font-style="italic">s</text>
    <text x="118" y="60">30°</text><text x="118" y="190">45°</text><text x="220" y="125">x</text>
  </g>
</svg>`;

const FIG_ESTRELA = `<svg viewBox="0 0 240 230" xmlns="http://www.w3.org/2000/svg">
  <polygon points="120,15 182,205 21,88 219,88 58,205" fill="none" stroke="currentColor" stroke-width="2"/>
  <polygon points="120,15 144,88 96,88" fill="var(--accent)" fill-opacity="0.18" stroke="var(--accent)" stroke-width="2"/>
  <g fill="currentColor" font-size="14">
    <text x="114" y="12">A</text><text x="222" y="86">B</text><text x="186" y="222">C</text>
    <text x="44" y="222">D</text><text x="4" y="86">E</text>
    <text x="146" y="104" font-size="12">P</text><text x="84" y="104" font-size="12">Q</text>
  </g>
</svg>`;

export default {
  id: 'angulos',
  titulo: 'Conceitos primitivos, ângulos e paralelismo',
  nivel: 1,
  duracao: 45,
  resumo: 'Do ponto e da reta até as paralelas cortadas por transversal e a soma dos ângulos do triângulo — a base de toda a geometria plana.',
  objetivos: [
    'Entender o papel dos conceitos primitivos e dos axiomas na geometria',
    'Trabalhar com ângulos complementares, suplementares e opostos pelo vértice',
    'Reconhecer ângulos correspondentes, alternos e colaterais em paralelas cortadas por transversal',
    'Demonstrar que a soma dos ângulos internos de um triângulo é 180° e o teorema do ângulo externo',
    'Resolver problemas clássicos de "bico" (zigue-zague) entre paralelas',
  ],
  secoes: [
    { tipo: 'texto', titulo: 'Por onde começa a geometria?', md: String.raw`Toda teoria precisa começar em algum lugar. Se você tentar definir "reta", vai usar palavras como "linha", "caminho"... e cada uma delas pediria outra definição. Para não andar em círculos, a geometria faz um acordo honesto: **alguns conceitos não são definidos**. Eles são os **conceitos primitivos**: **ponto**, **reta** e **plano**.

Não definimos, mas sabemos como eles se comportam. Esse "comportamento" é descrito pelos **axiomas** (ou postulados): afirmações aceitas sem prova, que funcionam como regras do jogo. A partir deles, tudo o mais é **demonstrado**.

Convenção de notação que vamos usar o módulo inteiro:
- pontos com letras maiúsculas: $A, B, P$;
- retas com letras minúsculas: $r, s, t$;
- planos com letras gregas: $\alpha, \beta, \pi$.` },
    { tipo: 'texto', titulo: 'Os primeiros axiomas', md: String.raw`Alguns axiomas de incidência e ordem (na linha de Hilbert, como no livro de Geometria do PROFMAT):

1. Por dois pontos distintos passa **uma única** reta.
2. Numa reta há infinitos pontos; fora dela também.
3. Dados três pontos distintos de uma reta, **um e apenas um** deles está entre os outros dois.
4. Toda reta divide o plano em dois **semiplanos**.

Com isso definimos os primeiros objetos:
- **Segmento** $AB$: os pontos $A$, $B$ e todos os que estão entre eles. Seu comprimento é indicado por $AB$ (ou $\overline{AB}$).
- **Semirreta** $OC$: começa em $O$ e segue, passando por $C$, sem fim.
- Pontos **colineares**: pertencem a uma mesma reta.

Repare como o axioma 1 já tem consequência: **duas retas distintas têm no máximo um ponto em comum** (se tivessem dois, seriam a mesma reta!).` },
    { tipo: 'figura', svg: FIG_PRIMITIVOS, legenda: 'Reta r (infinita nos dois sentidos), segmento AB (limitado) e semirreta OC (começa em O).' },
    { tipo: 'definicao', titulo: 'Ângulo e sua medida', md: String.raw`**Ângulo** é a figura formada por duas semirretas de mesma origem. A origem é o **vértice** e as semirretas são os **lados**. Escrevemos $A\hat{O}B$ ou $\angle AOB$, com o vértice no meio.

Medimos ângulos em **graus**: uma volta completa tem $360^\circ$. Nomes que você vai usar o tempo todo:
- **agudo**: entre $0^\circ$ e $90^\circ$; **reto**: $90^\circ$; **obtuso**: entre $90^\circ$ e $180^\circ$; **raso**: $180^\circ$ (os lados formam uma reta).
- **Bissetriz** de um ângulo: semirreta que o divide em dois ângulos iguais.
- Ângulos **adjacentes**: têm o vértice e um lado em comum, e não se sobrepõem.` },
    { tipo: 'definicao', titulo: 'Complementares, suplementares e replementares', md: String.raw`Dois ângulos de medidas $x$ e $y$ são:
- **complementares** se $x + y = 90^\circ$ — o complemento de $x$ é $90^\circ - x$;
- **suplementares** se $x + y = 180^\circ$ — o suplemento de $x$ é $180^\circ - x$;
- **replementares** se $x + y = 360^\circ$.

Truque de memória: "**C**omplemento" vem antes de "**S**uplemento" no alfabeto, e $90 < 180$.` },
    { tipo: 'exemplo', titulo: 'Exemplo 1 — traduzindo o enunciado', md: String.raw`Um ângulo mede o triplo do seu complemento. Quanto mede esse ângulo?`, solucao: String.raw`**Passo 1 — dar nome ao que não sabemos.** Seja $x$ a medida do ângulo. Seu complemento mede $90^\circ - x$.

**Passo 2 — traduzir a frase.** "O ângulo mede o triplo do complemento": $x = 3(90^\circ - x)$.

**Passo 3 — resolver.** $x = 270^\circ - 3x \Rightarrow 4x = 270^\circ \Rightarrow x = 67{,}5^\circ$.

**Passo 4 — conferir.** Complemento: $90 - 67{,}5 = 22{,}5$, e $3 \cdot 22{,}5 = 67{,}5$. ✓` },
    { tipo: 'quiz', pergunta: String.raw`O suplemento do complemento de um ângulo de $40^\circ$ mede:`, opcoes: [String.raw`$50^\circ$`, String.raw`$130^\circ$`, String.raw`$140^\circ$`, String.raw`$220^\circ$`], correta: 1, explicacao: String.raw`Complemento de $40^\circ$: $50^\circ$. Suplemento de $50^\circ$: $180^\circ - 50^\circ = 130^\circ$. Atenção à ordem: primeiro o complemento, depois o suplemento.` },
    { tipo: 'teorema', titulo: 'Ângulos opostos pelo vértice (o.p.v.) são congruentes', md: String.raw`Quando duas retas se cortam num ponto $O$, formam quatro ângulos. Os que ficam "um de frente para o outro" são chamados **opostos pelo vértice** — e eles têm **a mesma medida**.`, prova: String.raw`Chame de $\alpha$ e $\alpha'$ dois ângulos opostos pelo vértice, e de $\beta$ o ângulo que fica entre eles (adjacente a ambos).

- $\alpha$ e $\beta$ juntos formam um ângulo raso (os lados externos estão sobre uma mesma reta): $\alpha + \beta = 180^\circ$.
- $\beta$ e $\alpha'$ também formam um ângulo raso: $\beta + \alpha' = 180^\circ$.

Igualando: $\alpha + \beta = \beta + \alpha'$, logo $\alpha = \alpha'$. $\blacksquare$

**Comentário:** a prova usa só uma ideia — "dois ângulos que completam o mesmo raso são iguais". Essa ideia (suplementos de um mesmo ângulo são iguais) aparece em muitas demonstrações.` },
    { tipo: 'figura', svg: FIG_OPV, legenda: 'Duas retas concorrentes: os ângulos α são opostos pelo vértice, assim como os β; e α + β = 180°.' },
    { tipo: 'texto', titulo: 'Paralelas e o famoso quinto postulado', md: String.raw`Duas retas de um mesmo plano são **paralelas** quando não têm ponto em comum (ou são iguais). Escrevemos $r \parallel s$.

Agora vem o axioma mais famoso da história da matemática, o **postulado das paralelas** (versão de Playfair do 5º postulado de Euclides):

> Por um ponto fora de uma reta passa **uma única** reta paralela a ela.

Durante séculos, matemáticos tentaram prová-lo a partir dos outros axiomas — sem sucesso. No século XIX, Gauss, Bolyai e Lobachevsky perceberam que, trocando esse axioma, nascem outras geometrias perfeitamente coerentes (as **não euclidianas**). Moral: tudo o que depender deste postulado — e a soma $180^\circ$ do triângulo depende! — é marca registrada da geometria **euclidiana**.` },
    { tipo: 'definicao', titulo: 'Os oito ângulos de uma transversal', md: String.raw`Uma reta $t$ que corta duas retas $r$ e $s$ é uma **transversal**. Ela forma 8 ângulos, numerados na figura abaixo. Os pares recebem nomes:

- **correspondentes** (mesma posição em cada cruzamento): $1$ e $5$, $2$ e $6$, $3$ e $7$, $4$ e $8$;
- **alternos internos** (entre $r$ e $s$, lados opostos de $t$): $3$ e $6$, $4$ e $5$;
- **alternos externos**: $1$ e $8$, $2$ e $7$;
- **colaterais internos** (entre $r$ e $s$, mesmo lado de $t$): $3$ e $5$, $4$ e $6$;
- **colaterais externos**: $1$ e $7$, $2$ e $8$.` },
    { tipo: 'figura', svg: FIG_TRANSVERSAL, legenda: 'Retas r e s cortadas pela transversal t: oito ângulos, quatro em cada cruzamento.' },
    { tipo: 'teorema', titulo: 'Paralelas cortadas por transversal', md: String.raw`Se $r \parallel s$ e $t$ é transversal, então:
1. ângulos **correspondentes** são congruentes;
2. ângulos **alternos** (internos ou externos) são congruentes;
3. ângulos **colaterais** são **suplementares** (somam $180^\circ$).

E vale a **recíproca**: se um par de alternos internos (ou correspondentes) for congruente, então $r \parallel s$.`, prova: String.raw`**Recíproca primeiro** (não usa o postulado das paralelas). Suponha alternos internos iguais e, por absurdo, que $r$ e $s$ se encontrem num ponto $P$. Forma-se um triângulo com um ângulo externo igual a um ângulo interno não adjacente — mas o **teorema do ângulo externo na forma de desigualdade** (provado só com congruência, no módulo 2) diz que o externo é **maior** que cada interno não adjacente. Contradição. Logo $r \parallel s$.

**Agora a ida.** Seja $r \parallel s$. Pela recíproca, a reta $r'$ que passa pelo cruzamento de $t$ com $r$ e forma alterno interno igual ao de $s$ é paralela a $s$. Pelo **postulado das paralelas**, só existe uma paralela a $s$ por aquele ponto; logo $r' = r$, e os alternos internos de $r$ e $s$ são iguais.

Daí saem os outros: correspondentes = alternos internos (pois o.p.v. são iguais), e colaterais internos somam $180^\circ$ porque um deles é suplementar ao alterno do outro. $\blacksquare$

**Comentário:** veja onde o postulado entrou — exatamente na unicidade da paralela.` },
    { tipo: 'widget', widget: 'ParalelasTransversal' },
    { tipo: 'dica', md: String.raw`Regra prática para provas de múltipla escolha: em paralelas cortadas por transversal, **todos os ângulos agudos são iguais entre si, todos os obtusos são iguais entre si, e um agudo mais um obtuso dá $180^\circ$.** Isso resolve 90% dos exercícios sem decorar nomes.` },
    { tipo: 'exemplo', titulo: 'Exemplo 2 — montando a equação', md: String.raw`Duas retas paralelas são cortadas por uma transversal. Dois ângulos colaterais internos medem $3x + 15^\circ$ e $2x - 10^\circ$. Determine os ângulos.`, solucao: String.raw`**Passo 1.** Colaterais internos são suplementares: $(3x + 15) + (2x - 10) = 180$.

**Passo 2.** $5x + 5 = 180 \Rightarrow x = 35$.

**Passo 3.** Os ângulos medem $3 \cdot 35 + 15 = 120^\circ$ e $2 \cdot 35 - 10 = 60^\circ$. Conferindo: $120 + 60 = 180$. ✓` },
    { tipo: 'quiz', pergunta: String.raw`Duas paralelas cortadas por uma transversal formam alternos internos de medidas $4x - 20^\circ$ e $2x + 30^\circ$. Qual é a medida de cada um?`, opcoes: [String.raw`$25^\circ$`, String.raw`$50^\circ$`, String.raw`$80^\circ$`, String.raw`$100^\circ$`], correta: 2, explicacao: String.raw`Alternos internos são iguais: $4x - 20 = 2x + 30 \Rightarrow x = 25$. Logo cada ângulo mede $4\cdot 25 - 20 = 80^\circ$. Cuidado: $25$ é o valor de $x$, não do ângulo!` },
    { tipo: 'teorema', titulo: 'Soma dos ângulos internos do triângulo', md: String.raw`Em todo triângulo $ABC$, $\hat{A} + \hat{B} + \hat{C} = 180^\circ$.`, prova: String.raw`**Ideia:** "transportar" os ângulos $\hat{B}$ e $\hat{C}$ para junto de $\hat{A}$, usando uma paralela.

1. Pelo postulado das paralelas, trace por $A$ a reta $r$ paralela a $BC$.
2. A reta $AB$ é transversal a $r$ e $BC$. O ângulo entre $r$ e $AB$ (do lado de $B$) é **alterno interno** de $\hat{B}$, logo mede $\beta$.
3. Do mesmo modo, com a transversal $AC$, o ângulo entre $r$ e $AC$ (do lado de $C$) mede $\gamma$.
4. Em $A$, os três ângulos $\beta$, $\alpha$, $\gamma$ ficam lado a lado e formam um ângulo raso (a reta $r$). Portanto $\beta + \alpha + \gamma = 180^\circ$. $\blacksquare$

**Comentário:** é uma prova de três linhas, mas que **depende do postulado das paralelas**. Na geometria hiperbólica, a soma é sempre **menor** que $180^\circ$!` },
    { tipo: 'figura', svg: FIG_SOMA, legenda: 'A paralela r a BC por A "copia" os ângulos β e γ por alternos internos; com α, eles formam um raso.' },
    { tipo: 'widget', widget: 'SomaAngulosTriangulo' },
    { tipo: 'teorema', titulo: 'Teorema do ângulo externo', md: String.raw`O **ângulo externo** de um triângulo é formado por um lado e o prolongamento do lado adjacente. Num triângulo $ABC$, o ângulo externo em $C$ é igual à **soma dos dois ângulos internos não adjacentes**:
$$e = \hat{A} + \hat{B}.$$`, prova: String.raw`O externo $e$ e o interno $\hat{C}$ são adjacentes e formam um raso: $e + \hat{C} = 180^\circ$.

Pela soma dos ângulos do triângulo: $\hat{A} + \hat{B} + \hat{C} = 180^\circ$.

Comparando as duas igualdades: $e + \hat{C} = \hat{A} + \hat{B} + \hat{C}$, logo $e = \hat{A} + \hat{B}$. $\blacksquare$

**Consequência:** a soma dos três ângulos externos (um em cada vértice) é $3 \cdot 180^\circ - 180^\circ = 360^\circ$.` },
    { tipo: 'figura', svg: FIG_EXTERNO, legenda: 'O ângulo externo e = ∠ACD é a soma de ∠A e ∠B.' },
    { tipo: 'quiz', pergunta: String.raw`Num triângulo, o ângulo externo em um vértice mede $130^\circ$ e um dos internos não adjacentes mede $55^\circ$. O outro interno não adjacente mede:`, opcoes: [String.raw`$50^\circ$`, String.raw`$65^\circ$`, String.raw`$75^\circ$`, String.raw`$125^\circ$`], correta: 2, explicacao: String.raw`Externo = soma dos internos não adjacentes: $130 = 55 + x \Rightarrow x = 75^\circ$.` },
    { tipo: 'teorema', titulo: 'O "bico" entre paralelas (zigue-zague)', md: String.raw`Sejam $r \parallel s$, $A \in r$, $B \in s$ e $P$ um ponto entre as paralelas. Se $\alpha$ é o ângulo entre $r$ e $AP$ e $\beta$ o ângulo entre $s$ e $BP$ (ambos voltados para o mesmo lado em que está o "bico" $P$), então
$$A\hat{P}B = \alpha + \beta.$$`, prova: String.raw`Trace por $P$ a reta $t$ paralela a $r$ (e, portanto, também a $s$).

- $AP$ é transversal a $r$ e $t$: o ângulo entre $t$ e $PA$ é alterno interno de $\alpha$, logo mede $\alpha$.
- $BP$ é transversal a $s$ e $t$: o ângulo entre $t$ e $PB$ mede $\beta$.
- A reta $t$ divide $A\hat{P}B$ em exatamente essas duas partes: $A\hat{P}B = \alpha + \beta$. $\blacksquare$

**Generalização (zigue-zague):** numa poligonal entre duas paralelas, a soma dos ângulos com "bico" apontando para um lado é igual à soma dos ângulos com "bico" apontando para o outro lado. A prova é a mesma: uma paralela auxiliar por cada vértice.` },
    { tipo: 'figura', svg: FIG_BICO, legenda: 'A paralela auxiliar t por P divide o ângulo x em α e β.' },
    { tipo: 'exemplo', titulo: 'Exemplo 3 — bissetrizes e ângulo entre elas', md: String.raw`No triângulo $ABC$, $\hat{A} = 70^\circ$. As bissetrizes internas de $\hat{B}$ e $\hat{C}$ se encontram em $I$. Calcule $B\hat{I}C$.`, solucao: String.raw`**Passo 1.** $\hat{B} + \hat{C} = 180^\circ - 70^\circ = 110^\circ$.

**Passo 2.** As bissetrizes cortam esses ângulos ao meio: $I\hat{B}C + I\hat{C}B = \frac{110^\circ}{2} = 55^\circ$.

**Passo 3.** No triângulo $BIC$: $B\hat{I}C = 180^\circ - 55^\circ = 125^\circ$.

**Fórmula geral:** $B\hat{I}C = 90^\circ + \frac{\hat{A}}{2}$. Confira: $90 + 35 = 125$. ✓` },
    { tipo: 'atencao', md: String.raw`Erros clássicos do ENQ neste assunto:
- Confundir o valor de $x$ com a medida do ângulo (sempre substitua no final!).
- Usar "alternos são iguais" quando as retas **não** são paralelas. A igualdade só vale com $r \parallel s$.
- Achar que o externo é a soma de **todos** os internos. É só dos **dois não adjacentes**.` },
    { tipo: 'exemplo', titulo: 'Exemplo 4 — nível ENQ: a estrela de cinco pontas', md: String.raw`Na estrela de cinco pontas da figura abaixo (traçada como $A \to C \to E \to B \to D \to A$, não necessariamente regular), mostre que a soma dos ângulos das pontas é $\hat{A} + \hat{B} + \hat{C} + \hat{D} + \hat{E} = 180^\circ$.`, solucao: String.raw`**Passo 1 — dar nome aos cruzamentos.** O segmento $EB$ corta $AC$ em $P$ e $AD$ em $Q$. Assim nasce o pequeno triângulo $APQ$ (destacado), que contém a ponta $A$.

**Passo 2 — ângulo externo no triângulo $CEP$.** O ângulo $A\hat{P}Q$ é formado pelo prolongamento de $CP$ (até $A$) e pelo lado $PE$. Logo é **externo** ao triângulo $CEP$ em $P$, e vale a soma dos internos não adjacentes: $A\hat{P}Q = \hat{C} + \hat{E}$.

**Passo 3 — ângulo externo no triângulo $DBQ$.** Do mesmo modo, $A\hat{Q}P$ é externo ao triângulo $DBQ$ em $Q$: $A\hat{Q}P = \hat{D} + \hat{B}$.

**Passo 4 — soma no triângulo $APQ$.**
$$\hat{A} + (\hat{C} + \hat{E}) + (\hat{D} + \hat{B}) = 180^\circ. \;\blacksquare$$

Repare que nunca usamos que a estrela é regular!` },
    { tipo: 'figura', svg: FIG_ESTRELA, legenda: 'Pentagrama ABCDE: o triângulo APQ "recolhe" os cinco ângulos das pontas via ângulo externo.' },
    { tipo: 'quiz', pergunta: String.raw`Os ângulos internos de um triângulo são proporcionais a $2$, $3$ e $5$. O triângulo é:`, opcoes: ['acutângulo', 'retângulo', 'obtusângulo', 'equilátero'], correta: 1, explicacao: String.raw`$2k + 3k + 5k = 180 \Rightarrow k = 18$. Os ângulos são $36^\circ, 54^\circ, 90^\circ$: retângulo.` },
  ],
  pontosChave: [
    { ideia: 'Ponto, reta e plano são conceitos primitivos; propriedades vêm dos axiomas', termos: ['primitivo', 'axioma', 'postulado', 'nao definido'] },
    { ideia: 'Complementares somam 90°, suplementares somam 180°', termos: ['complement', 'suplement', '90', '180'] },
    { ideia: 'Ângulos opostos pelo vértice são congruentes', termos: ['opostos pelo vertice', 'opv', 'o.p.v'] },
    { ideia: 'Paralelas e transversal: correspondentes e alternos iguais, colaterais suplementares', termos: ['correspondente', 'alterno', 'colateral', 'transversal', 'paralela'] },
    { ideia: 'Postulado das paralelas: por um ponto fora de uma reta passa uma única paralela', termos: ['postulado das paralelas', 'quinto postulado', 'unica paralela', 'euclides'] },
    { ideia: 'A soma dos ângulos internos de um triângulo é 180°', termos: ['soma dos angulos', '180', 'triangulo'] },
    { ideia: 'Ângulo externo é a soma dos dois internos não adjacentes', termos: ['angulo externo', 'nao adjacentes', 'externo'] },
    { ideia: 'No bico entre paralelas, o ângulo do bico é a soma dos ângulos com as paralelas', termos: ['bico', 'zigue', 'paralela auxiliar'] },
  ],
  questoes: [
    { id: 'ge-ang-q01', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`O complemento de um ângulo de $34^\circ$ mede:`,
      opcoes: [String.raw`$56^\circ$`, String.raw`$146^\circ$`, String.raw`$66^\circ$`, String.raw`$34^\circ$`, String.raw`$326^\circ$`], correta: 0,
      solucao: String.raw`Complemento: $90^\circ - 34^\circ = 56^\circ$.` },
    { id: 'ge-ang-q02', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`O suplemento do complemento de um ângulo de $50^\circ$ mede:`,
      opcoes: [String.raw`$40^\circ$`, String.raw`$130^\circ$`, String.raw`$140^\circ$`, String.raw`$220^\circ$`, String.raw`$310^\circ$`], correta: 2,
      solucao: String.raw`Complemento de $50^\circ$: $40^\circ$. Suplemento de $40^\circ$: $140^\circ$.` },
    { id: 'ge-ang-q03', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Um ângulo mede o dobro do seu complemento. Quantos graus ele mede?`,
      resposta: 60,
      solucao: String.raw`$x = 2(90 - x) \Rightarrow 3x = 180 \Rightarrow x = 60^\circ$.` },
    { id: 'ge-ang-q04', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`O suplemento de um ângulo excede o triplo do seu complemento em $10^\circ$. Quantos graus mede o ângulo?`,
      resposta: 50,
      solucao: String.raw`$180 - x = 3(90 - x) + 10 \Rightarrow 180 - x = 280 - 3x \Rightarrow 2x = 100 \Rightarrow x = 50^\circ$. Conferindo: suplemento $130$, complemento $40$, e $3\cdot 40 + 10 = 130$. ✓` },
    { id: 'ge-ang-q05', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Duas retas paralelas são cortadas por uma transversal, formando ângulos alternos internos de medidas $3x + 10^\circ$ e $5x - 30^\circ$. A medida de cada um desses ângulos é:`,
      opcoes: [String.raw`$20^\circ$`, String.raw`$50^\circ$`, String.raw`$70^\circ$`, String.raw`$110^\circ$`, String.raw`$140^\circ$`], correta: 2,
      solucao: String.raw`Alternos internos são congruentes: $3x + 10 = 5x - 30 \Rightarrow x = 20$. Ângulo: $3 \cdot 20 + 10 = 70^\circ$.` },
    { id: 'ge-ang-q06', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Duas retas paralelas cortadas por uma transversal formam dois ângulos colaterais internos de medidas $2x + 20^\circ$ e $3x - 15^\circ$. Determine $x$.`,
      resposta: 35,
      solucao: String.raw`Colaterais internos são suplementares: $2x + 20 + 3x - 15 = 180 \Rightarrow 5x = 175 \Rightarrow x = 35$. (Os ângulos são $90^\circ$ e $90^\circ$.)` },
    { id: 'ge-ang-q07', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Na figura, $r \parallel s$. O valor de $x$ é:`,
      figura: FIG_Q_BICO,
      opcoes: [String.raw`$15^\circ$`, String.raw`$60^\circ$`, String.raw`$75^\circ$`, String.raw`$105^\circ$`, String.raw`$135^\circ$`], correta: 2,
      solucao: String.raw`Trace pelo vértice de $x$ uma paralela a $r$ e $s$. Por alternos internos, ela divide $x$ em $30^\circ$ e $45^\circ$. Logo $x = 75^\circ$.` },
    { id: 'ge-ang-q08', tipo: 'num', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`Os ângulos internos de um triângulo são proporcionais a $2$, $3$ e $4$. Quantos graus mede o maior deles?`,
      resposta: 80,
      solucao: String.raw`$2k + 3k + 4k = 180 \Rightarrow k = 20$. O maior é $4 \cdot 20 = 80^\circ$.` },
    { id: 'ge-ang-q09', tipo: 'mc', categoria: 'calculo', dificuldade: 1,
      enunciado: String.raw`No triângulo $ABC$, o ângulo externo em $A$ mede $110^\circ$ e $\hat{B} = 40^\circ$. Então $\hat{C}$ mede:`,
      opcoes: [String.raw`$30^\circ$`, String.raw`$40^\circ$`, String.raw`$70^\circ$`, String.raw`$110^\circ$`, String.raw`$150^\circ$`], correta: 2,
      solucao: String.raw`O externo em $A$ é a soma dos internos não adjacentes: $110 = 40 + \hat{C} \Rightarrow \hat{C} = 70^\circ$.` },
    { id: 'ge-ang-q10', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`No triângulo $ABC$, $\hat{A} = 50^\circ$. As bissetrizes internas dos ângulos $\hat{B}$ e $\hat{C}$ se cortam em $I$. Quantos graus mede $B\hat{I}C$?`,
      resposta: 115,
      solucao: String.raw`$\hat{B} + \hat{C} = 130^\circ$; as metades somam $65^\circ$; no triângulo $BIC$, $B\hat{I}C = 180 - 65 = 115^\circ$ (ou $90 + \hat{A}/2$).` },
    { id: 'ge-ang-q11', tipo: 'mc', categoria: 'calculo', dificuldade: 3,
      enunciado: String.raw`Na estrela de cinco pontas $ABCDE$ da figura (não necessariamente regular), a soma $\hat{A} + \hat{B} + \hat{C} + \hat{D} + \hat{E}$ vale:`,
      figura: FIG_ESTRELA,
      opcoes: [String.raw`$90^\circ$`, String.raw`$180^\circ$`, String.raw`$270^\circ$`, String.raw`$360^\circ$`, String.raw`$540^\circ$`], correta: 1,
      solucao: String.raw`No triângulo $APQ$, $A\hat{P}Q$ é externo ao triângulo $CEP$, logo vale $\hat{C} + \hat{E}$; e $A\hat{Q}P$ é externo ao triângulo $DBQ$, logo vale $\hat{D} + \hat{B}$. Somando os ângulos de $APQ$: $\hat{A} + \hat{B} + \hat{C} + \hat{D} + \hat{E} = 180^\circ$.` },
    { id: 'ge-ang-q12', tipo: 'num', categoria: 'calculo', dificuldade: 2,
      enunciado: String.raw`Os ângulos de um triângulo medem $x + 10^\circ$, $2x$ e $3x - 40^\circ$. Quantos graus mede o maior ângulo?`,
      resposta: 70,
      solucao: String.raw`$x + 10 + 2x + 3x - 40 = 180 \Rightarrow 6x = 210 \Rightarrow x = 35$. Ângulos: $45^\circ$, $70^\circ$, $65^\circ$. O maior é $70^\circ$.` },
    { id: 'ge-ang-q13', tipo: 'mc', categoria: 'conceito', dificuldade: 1,
      enunciado: String.raw`Qual das afirmações a seguir é um **axioma** (aceito sem demonstração) na geometria euclidiana plana?`,
      opcoes: ['A soma dos ângulos internos de um triângulo é 180°.', 'Ângulos opostos pelo vértice são congruentes.', 'Por um ponto fora de uma reta passa uma única reta paralela a ela.', 'O ângulo externo de um triângulo é a soma dos internos não adjacentes.', 'Colaterais internos entre paralelas são suplementares.'], correta: 2,
      solucao: String.raw`O postulado das paralelas é axioma. As demais afirmações são teoremas demonstrados a partir dos axiomas (várias delas usando justamente esse postulado).` },
    { id: 'ge-ang-q14', tipo: 'mc', categoria: 'conceito', dificuldade: 2,
      enunciado: String.raw`Os três ângulos externos de um triângulo (um em cada vértice) somam:`,
      opcoes: [String.raw`$180^\circ$`, String.raw`$270^\circ$`, String.raw`$360^\circ$`, String.raw`$540^\circ$`, 'depende do triângulo'], correta: 2,
      solucao: String.raw`Cada externo é $180^\circ$ menos o interno: soma $= 3\cdot 180 - 180 = 360^\circ$.` },
    { id: 'ge-ang-q15', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1,
      enunciado: String.raw`Usando o postulado das paralelas e as propriedades de paralelas cortadas por transversal, demonstre que a soma dos ângulos internos de qualquer triângulo é $180^\circ$. Em seguida, deduza o teorema do ângulo externo.`,
      solucao: String.raw`Seja $ABC$ com ângulos $\alpha, \beta, \gamma$. Por $A$ trace a única reta $r \parallel BC$. Com a transversal $AB$, o ângulo entre $r$ e $AB$ (do lado de $B$) é alterno interno de $\beta$; com a transversal $AC$, o ângulo entre $r$ e $AC$ é alterno interno de $\gamma$. Esses dois ângulos e $\alpha$ são adjacentes e formam o raso determinado por $r$: $\alpha + \beta + \gamma = 180^\circ$.

Ângulo externo em $C$: $e + \gamma = 180^\circ$ (raso). Comparando com $\alpha + \beta + \gamma = 180^\circ$, obtemos $e = \alpha + \beta$.`,
      rubrica: ['0,25: traça a paralela por um vértice citando o postulado das paralelas', '0,25: identifica corretamente os pares de alternos internos', '0,25: conclui que os três ângulos formam um ângulo raso', '0,25: deduz o teorema do ângulo externo'] },
    { id: 'ge-ang-q16', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1,
      enunciado: String.raw`Sejam $r \parallel s$ e $t$ uma transversal que corta $r$ em $A$ e $s$ em $B$. Considere dois ângulos colaterais internos e suas bissetrizes, que se encontram num ponto $P$. Prove que $A\hat{P}B = 90^\circ$.`,
      solucao: String.raw`Sejam $2x$ e $2y$ os colaterais internos em $A$ e $B$ (do mesmo lado de $t$). Como $r \parallel s$, $2x + 2y = 180^\circ$, logo $x + y = 90^\circ$.

As bissetrizes formam com $AB$ os ângulos $P\hat{A}B = x$ e $P\hat{B}A = y$. No triângulo $APB$:
$$A\hat{P}B = 180^\circ - (x + y) = 180^\circ - 90^\circ = 90^\circ.$$`,
      rubrica: ['0,25: usa que colaterais internos entre paralelas são suplementares', '0,25: identifica os ângulos x e y formados pelas bissetrizes com AB', '0,5: aplica a soma dos ângulos do triângulo APB e conclui'] },
    { id: 'ge-ang-q17', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 1, valor: 1,
      enunciado: String.raw`(a) Prove que ângulos opostos pelo vértice são congruentes. (b) Prove que as bissetrizes de dois ângulos adjacentes suplementares são perpendiculares.`,
      itens: [
        { enunciado: '(a) Ângulos opostos pelo vértice são congruentes.', valor: 0.5, solucao: String.raw`Se $\alpha$ e $\alpha'$ são o.p.v. e $\beta$ é adjacente a ambos, então $\alpha + \beta = 180^\circ$ e $\beta + \alpha' = 180^\circ$ (rasos). Logo $\alpha = \alpha'$.` },
        { enunciado: '(b) As bissetrizes de dois ângulos adjacentes suplementares são perpendiculares.', valor: 0.5, solucao: String.raw`Sejam os ângulos $2a$ e $2b$ adjacentes com $2a + 2b = 180^\circ$. A bissetriz de cada um forma ângulos $a$ e $b$ com o lado comum, e esses ângulos são adjacentes; logo o ângulo entre as bissetrizes é $a + b = 90^\circ$.` },
      ],
      solucao: String.raw`Ver itens. A ideia central em ambos é que ângulos que completam um mesmo raso se relacionam por subtração ou por metade.`,
      rubrica: ['(a) 0,25: escreve as duas somas iguais a 180°', '(a) 0,25: conclui a congruência', '(b) 0,25: escreve 2a + 2b = 180°', '(b) 0,25: conclui que o ângulo entre as bissetrizes é a + b = 90°'] },
    { id: 'ge-ang-q18', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25,
      enunciado: String.raw`Sejam $r \parallel s$, $A \in r$, $B \in s$ e $P$ um ponto da faixa entre $r$ e $s$, não pertencente à reta $AB$. Sejam $\alpha$ o ângulo entre $r$ e $AP$ e $\beta$ o ângulo entre $s$ e $BP$, ambos voltados para o lado do semiplano (determinado por $AB$) que contém $P$.
(a) Prove que $A\hat{P}B = \alpha + \beta$.
(b) Use (a) para provar que, se $\alpha = \beta = 45^\circ$, então $AP \perp BP$.`,
      itens: [
        { enunciado: String.raw`(a) Prove que $A\hat{P}B = \alpha + \beta$.`, valor: 1, solucao: String.raw`Pelo postulado das paralelas, existe uma única reta $t$ por $P$ paralela a $r$; como $r \parallel s$, também $t \parallel s$. $AP$ é transversal a $r$ e $t$: o ângulo entre $t$ e $PA$ (do lado de $A$) é alterno interno de $\alpha$, logo vale $\alpha$. Analogamente, o ângulo entre $t$ e $PB$ vale $\beta$. Como $t$ passa por $P$ entre as semirretas $PA$ e $PB$ (pois $P$ está na faixa e $A$, $B$ estão em lados opostos de $t$), $A\hat{P}B = \alpha + \beta$.` },
        { enunciado: String.raw`(b) Se $\alpha = \beta = 45^\circ$, então $AP \perp BP$.`, valor: 0.25, solucao: String.raw`Por (a), $A\hat{P}B = 45^\circ + 45^\circ = 90^\circ$.` },
      ],
      solucao: String.raw`A chave é a paralela auxiliar por $P$, que transforma o problema em dois pares de alternos internos.`,
      rubrica: ['0,25: traça a paralela auxiliar por P justificando pelo postulado das paralelas e transitividade', '0,5: identifica os dois pares de alternos internos', '0,25: justifica que t separa PA de PB e soma os ângulos', '0,25: item (b)'] },
  ],
  ficha: {
    definicoes: [
      { nome: 'Conceitos primitivos', md: String.raw`Ponto, reta e plano: não definidos; regidos por axiomas.` },
      { nome: 'Ângulo', md: String.raw`Figura formada por duas semirretas de mesma origem (vértice). Agudo $< 90^\circ$, reto $= 90^\circ$, obtuso entre $90^\circ$ e $180^\circ$, raso $= 180^\circ$.` },
      { nome: 'Complementares / suplementares', md: String.raw`$x + y = 90^\circ$ / $x + y = 180^\circ$. Complemento de $x$: $90^\circ - x$; suplemento: $180^\circ - x$.` },
      { nome: 'Bissetriz', md: String.raw`Semirreta interna que divide o ângulo em dois congruentes.` },
      { nome: 'Retas paralelas', md: String.raw`Coplanares sem ponto comum (ou coincidentes): $r \parallel s$.` },
      { nome: 'Pares na transversal', md: String.raw`Correspondentes (mesma posição), alternos internos/externos (lados opostos de $t$), colaterais internos/externos (mesmo lado de $t$).` },
      { nome: 'Ângulo externo', md: String.raw`Formado por um lado do triângulo e o prolongamento do lado adjacente; suplementar ao interno daquele vértice.` },
    ],
    resultados: [
      { tipo: 'Proposição', nome: 'Duas retas distintas', md: String.raw`Têm no máximo um ponto em comum.` },
      { tipo: 'Teorema', nome: 'Opostos pelo vértice', md: String.raw`Ângulos o.p.v. são congruentes.` },
      { tipo: 'Propriedade', nome: 'Postulado das paralelas', md: String.raw`Por $P \notin r$ passa uma única reta paralela a $r$.` },
      { tipo: 'Teorema', nome: 'Paralelas e transversal', md: String.raw`$r \parallel s \iff$ alternos internos congruentes $\iff$ correspondentes congruentes $\iff$ colaterais internos suplementares.` },
      { tipo: 'Teorema', nome: 'Soma dos ângulos do triângulo', md: String.raw`$\hat{A} + \hat{B} + \hat{C} = 180^\circ$ (depende do postulado das paralelas).` },
      { tipo: 'Teorema', nome: 'Ângulo externo', md: String.raw`$e_C = \hat{A} + \hat{B}$; soma dos três externos $= 360^\circ$.` },
      { tipo: 'Proposição', nome: 'Bico entre paralelas', md: String.raw`$A\hat{P}B = \alpha + \beta$; em zigue-zague, soma dos ângulos voltados para um lado = soma dos voltados para o outro.` },
      { tipo: 'Fórmula', nome: 'Ângulo entre bissetrizes internas', md: String.raw`$B\hat{I}C = 90^\circ + \frac{\hat{A}}{2}$.` },
      { tipo: 'Proposição', nome: 'Estrela de 5 pontas', md: String.raw`A soma dos ângulos das pontas de qualquer pentagrama é $180^\circ$.` },
    ],
    dicas: [
      String.raw`Entre paralelas: agudos iguais entre si, obtusos iguais entre si, agudo + obtuso $= 180^\circ$.`,
      String.raw`Quando não há transversal útil, **trace uma paralela auxiliar** por um vértice.`,
      String.raw`Em "ângulo que é $k$ vezes o complemento/suplemento", chame o ângulo de $x$ e traduza literalmente.`,
      String.raw`Ângulo externo poupa contas: some os dois internos opostos direto.`,
    ],
    erros: [
      String.raw`Responder o valor de $x$ em vez da medida do ângulo.`,
      String.raw`Usar alternos iguais sem que as retas sejam paralelas.`,
      String.raw`Achar que a soma $180^\circ$ independe do postulado das paralelas (em geometria hiperbólica é $< 180^\circ$).`,
    ],
  },
};
