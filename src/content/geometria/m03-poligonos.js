// Módulo 3 — Polígonos e quadriláteros notáveis
const svgConvexo = '<svg viewBox="0 0 420 190" xmlns="http://www.w3.org/2000/svg">'
  + '<polygon points="40,150 30,80 100,30 170,70 150,150" fill="color-mix(in srgb, var(--accent) 14%, transparent)" stroke="var(--accent)" stroke-width="2.5"/>'
  + '<line x1="30" y1="80" x2="150" y2="150" stroke="currentColor" stroke-dasharray="5 4"/>'
  + '<line x1="100" y1="30" x2="40" y2="150" stroke="currentColor" stroke-dasharray="5 4"/>'
  + '<text x="100" y="180" text-anchor="middle" fill="currentColor" font-size="14">convexo</text>'
  + '<polygon points="250,150 260,40 320,100 380,40 390,150" fill="color-mix(in srgb, var(--accent-2) 14%, transparent)" stroke="var(--accent-2)" stroke-width="2.5"/>'
  + '<line x1="260" y1="40" x2="380" y2="40" stroke="var(--accent)" stroke-dasharray="5 4" stroke-width="2"/>'
  + '<circle cx="320" cy="100" r="4" fill="var(--accent-2)"/>'
  + '<text x="320" y="122" text-anchor="middle" fill="currentColor" font-size="12">vértice reentrante</text>'
  + '<text x="320" y="180" text-anchor="middle" fill="currentColor" font-size="14">não convexo</text>'
  + '</svg>';

const svgTriangulacao = '<svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg">'
  + '<polygon points="270,105 230,174 150,174 110,105 150,36 230,36" fill="none" stroke="currentColor" stroke-width="2.5"/>'
  + '<polygon points="150,174 230,174 270,105" fill="color-mix(in srgb, var(--accent) 22%, transparent)" stroke="none"/>'
  + '<polygon points="150,174 270,105 230,36" fill="color-mix(in srgb, var(--accent-2) 22%, transparent)" stroke="none"/>'
  + '<polygon points="150,174 230,36 150,36" fill="color-mix(in srgb, var(--accent) 22%, transparent)" stroke="none"/>'
  + '<polygon points="150,174 150,36 110,105" fill="color-mix(in srgb, var(--accent-2) 22%, transparent)" stroke="none"/>'
  + '<line x1="150" y1="174" x2="270" y2="105" stroke="var(--accent)" stroke-width="2"/>'
  + '<line x1="150" y1="174" x2="230" y2="36" stroke="var(--accent)" stroke-width="2"/>'
  + '<line x1="150" y1="174" x2="150" y2="36" stroke="var(--accent)" stroke-width="2"/>'
  + '<circle cx="150" cy="174" r="5" fill="var(--accent)"/>'
  + '<text x="140" y="196" fill="currentColor" font-size="14">V</text>'
  + '<text x="203" y="160" fill="currentColor" font-size="13">1</text>'
  + '<text x="210" y="112" fill="currentColor" font-size="13">2</text>'
  + '<text x="175" y="75" fill="currentColor" font-size="13">3</text>'
  + '<text x="135" y="110" fill="currentColor" font-size="13">4</text>'
  + '<text x="290" y="60" fill="currentColor" font-size="13">n = 6</text>'
  + '<text x="290" y="80" fill="currentColor" font-size="13">4 triângulos</text>'
  + '</svg>';

const svgParalelogramo = '<svg viewBox="0 0 340 200" xmlns="http://www.w3.org/2000/svg">'
  + '<polygon points="40,160 240,160 300,50 100,50" fill="color-mix(in srgb, var(--accent) 10%, transparent)" stroke="currentColor" stroke-width="2.5"/>'
  + '<line x1="40" y1="160" x2="300" y2="50" stroke="var(--accent)" stroke-width="2"/>'
  + '<line x1="240" y1="160" x2="100" y2="50" stroke="var(--accent-2)" stroke-width="2"/>'
  + '<circle cx="170" cy="105" r="4" fill="currentColor"/>'
  + '<text x="176" y="100" fill="currentColor" font-size="14">O</text>'
  + '<text x="24" y="178" fill="currentColor" font-size="15">A</text>'
  + '<text x="242" y="180" fill="currentColor" font-size="15">B</text>'
  + '<text x="304" y="48" fill="currentColor" font-size="15">C</text>'
  + '<text x="88" y="44" fill="currentColor" font-size="15">D</text>'
  + '<text x="100" y="125" fill="var(--accent)" font-size="12">OA = OC</text>'
  + '<text x="200" y="88" fill="var(--accent-2)" font-size="12">OB = OD</text>'
  + '</svg>';

const svgBaseMediaTri = '<svg viewBox="0 0 340 200" xmlns="http://www.w3.org/2000/svg">'
  + '<polygon points="160,20 40,180 300,180" fill="none" stroke="currentColor" stroke-width="2.5"/>'
  + '<line x1="100" y1="100" x2="230" y2="100" stroke="var(--accent)" stroke-width="3"/>'
  + '<circle cx="100" cy="100" r="4" fill="var(--accent)"/><circle cx="230" cy="100" r="4" fill="var(--accent)"/>'
  + '<text x="154" y="15" fill="currentColor" font-size="15">A</text>'
  + '<text x="24" y="192" fill="currentColor" font-size="15">B</text>'
  + '<text x="304" y="192" fill="currentColor" font-size="15">C</text>'
  + '<text x="80" y="100" fill="currentColor" font-size="15">M</text>'
  + '<text x="238" y="100" fill="currentColor" font-size="15">N</text>'
  + '<text x="140" y="92" fill="var(--accent)" font-size="13">MN = BC/2</text>'
  + '</svg>';

const svgTrapezio = '<svg viewBox="0 0 340 190" xmlns="http://www.w3.org/2000/svg">'
  + '<polygon points="40,160 300,160 220,60 100,60" fill="none" stroke="currentColor" stroke-width="2.5"/>'
  + '<line x1="40" y1="160" x2="220" y2="60" stroke="currentColor" stroke-dasharray="5 4"/>'
  + '<line x1="300" y1="160" x2="100" y2="60" stroke="currentColor" stroke-dasharray="5 4"/>'
  + '<line x1="70" y1="110" x2="260" y2="110" stroke="var(--accent)" stroke-width="2.5"/>'
  + '<line x1="130" y1="110" x2="200" y2="110" stroke="var(--accent-2)" stroke-width="4"/>'
  + '<circle cx="70" cy="110" r="4" fill="var(--accent)"/><circle cx="260" cy="110" r="4" fill="var(--accent)"/>'
  + '<circle cx="130" cy="110" r="4" fill="var(--accent-2)"/><circle cx="200" cy="110" r="4" fill="var(--accent-2)"/>'
  + '<text x="24" y="176" fill="currentColor" font-size="15">A</text><text x="304" y="176" fill="currentColor" font-size="15">B</text>'
  + '<text x="224" y="54" fill="currentColor" font-size="15">C</text><text x="86" y="54" fill="currentColor" font-size="15">D</text>'
  + '<text x="52" y="108" fill="currentColor" font-size="14">M</text><text x="266" y="108" fill="currentColor" font-size="14">N</text>'
  + '<text x="124" y="130" fill="var(--accent-2)" font-size="13">P</text><text x="198" y="130" fill="var(--accent-2)" font-size="13">Q</text>'
  + '<text x="150" y="182" fill="currentColor" font-size="13">base maior B</text>'
  + '<text x="125" y="50" fill="currentColor" font-size="13">base menor b</text>'
  + '</svg>';

const svgVarignon = '<svg viewBox="0 0 320 210" xmlns="http://www.w3.org/2000/svg">'
  + '<polygon points="40,150 200,180 280,60 110,30" fill="none" stroke="currentColor" stroke-width="2.5"/>'
  + '<line x1="40" y1="150" x2="280" y2="60" stroke="currentColor" stroke-dasharray="5 4"/>'
  + '<line x1="200" y1="180" x2="110" y2="30" stroke="currentColor" stroke-dasharray="5 4"/>'
  + '<polygon points="120,165 240,120 195,45 75,90" fill="color-mix(in srgb, var(--accent) 18%, transparent)" stroke="var(--accent)" stroke-width="2.5"/>'
  + '<text x="24" y="160" fill="currentColor" font-size="15">A</text><text x="200" y="200" fill="currentColor" font-size="15">B</text>'
  + '<text x="285" y="58" fill="currentColor" font-size="15">C</text><text x="100" y="24" fill="currentColor" font-size="15">D</text>'
  + '<text x="112" y="184" fill="var(--accent)" font-size="13">M</text><text x="248" y="128" fill="var(--accent)" font-size="13">N</text>'
  + '<text x="198" y="38" fill="var(--accent)" font-size="13">P</text><text x="56" y="88" fill="var(--accent)" font-size="13">Q</text>'
  + '</svg>';

// Estrela A→B→C→D→E→A; U = AB ∩ CD, V = AE ∩ CD
const svgEstrela = '<svg viewBox="0 0 240 230" xmlns="http://www.w3.org/2000/svg">'
  + '<polygon points="120,20 179,201 25,89 215,89 61,201" fill="none" stroke="var(--accent)" stroke-width="2.5"/>'
  + '<polygon points="120,20 142.5,89 97.5,89" fill="color-mix(in srgb, var(--accent-2) 22%, transparent)" stroke="none"/>'
  + '<circle cx="142.5" cy="89" r="3.5" fill="currentColor"/><circle cx="97.5" cy="89" r="3.5" fill="currentColor"/>'
  + '<text x="146" y="104" fill="currentColor" font-size="12">U</text><text x="84" y="104" fill="currentColor" font-size="12">V</text>'
  + '<text x="114" y="14" fill="currentColor" font-size="14">A</text>'
  + '<text x="183" y="218" fill="currentColor" font-size="14">B</text>'
  + '<text x="6" y="92" fill="currentColor" font-size="14">C</text>'
  + '<text x="220" y="92" fill="currentColor" font-size="14">D</text>'
  + '<text x="44" y="218" fill="currentColor" font-size="14">E</text>'
  + '</svg>';

const svgQParalelogramo = '<svg viewBox="0 0 300 150" xmlns="http://www.w3.org/2000/svg">'
  + '<polygon points="30,120 210,120 270,30 90,30" fill="none" stroke="currentColor" stroke-width="2.5"/>'
  + '<text x="50" y="110" fill="var(--accent)" font-size="13">3x − 20°</text>'
  + '<text x="170" y="110" fill="var(--accent-2)" font-size="13">2x + 10°</text>'
  + '<text x="14" y="136" fill="currentColor" font-size="14">A</text><text x="212" y="138" fill="currentColor" font-size="14">B</text>'
  + '<text x="274" y="28" fill="currentColor" font-size="14">C</text><text x="76" y="26" fill="currentColor" font-size="14">D</text>'
  + '</svg>';

export default {
  id: 'poligonos',
  titulo: 'Polígonos e quadriláteros notáveis',
  nivel: 2,
  duracao: 45,
  resumo: 'Soma dos ângulos internos e externos, diagonais, polígonos regulares, ladrilhamentos e as propriedades dos paralelogramos e trapézios (com a base média e o teorema de Varignon).',
  objetivos: [
    'Reconhecer polígonos convexos, não convexos e regulares.',
    'Demonstrar e aplicar as fórmulas da soma dos ângulos internos, externos e do número de diagonais.',
    'Decidir quais polígonos regulares ladrilham o plano.',
    'Caracterizar paralelogramos, retângulos, losangos e quadrados pelas diagonais e pelos lados.',
    'Usar a base média do triângulo e do trapézio, a mediana de Euler e o teorema de Varignon.',
  ],
  secoes: [
    { tipo: 'texto', titulo: 'Do triângulo para o polígono', md: String.raw`Até aqui trabalhamos muito com triângulos. Agora vamos "esticar" a ideia: um **polígono** é uma figura fechada formada por segmentos de reta que se emendam pelas pontas, sem se cruzar.

Pense em uma cerca: cada tábua é um **lado**, cada ponto onde duas tábuas se encontram é um **vértice**. Se a cerca tem $n$ tábuas, ela tem $n$ vértices. Os nomes vêm do grego:

| $n$ | nome | $n$ | nome |
|---|---|---|---|
| 3 | triângulo | 8 | octógono |
| 4 | quadrilátero | 9 | eneágono |
| 5 | pentágono | 10 | decágono |
| 6 | hexágono | 12 | dodecágono |
| 7 | heptágono | 20 | icoságono |

Um segmento que liga dois vértices **não consecutivos** é uma **diagonal**. O triângulo é o único polígono sem diagonais — e é justamente por isso que ele é tão "rígido" e tão útil: vamos quebrar todo polígono em triângulos.` },
    { tipo: 'definicao', titulo: 'Polígono convexo e polígono regular', md: String.raw`- Um polígono é **convexo** quando, para quaisquer dois pontos dele (ou do seu interior), o segmento que os une fica inteiro dentro do polígono. Equivalentemente: todos os ângulos internos são menores que $180^\circ$, e a reta de cada lado deixa o polígono inteiro num só semiplano.
- Um polígono é **regular** quando é convexo, tem **todos os lados congruentes** e **todos os ângulos internos congruentes**.

Cuidado: as duas exigências do regular são independentes. O losango tem lados iguais mas ângulos diferentes; o retângulo tem ângulos iguais mas lados diferentes. Só o quadrado tem as duas coisas.` },
    { tipo: 'figura', svg: svgConvexo, legenda: 'À esquerda, um pentágono convexo: qualquer segmento entre dois pontos fica dentro. À direita, um polígono não convexo: o segmento tracejado sai da figura, e o vértice reentrante tem ângulo interno maior que 180°.' },
    { tipo: 'texto', titulo: 'Quanto somam os ângulos internos?', md: String.raw`Sabemos que os ângulos internos de qualquer triângulo somam $180^\circ$. E de um quadrilátero? Trace uma diagonal: ele se parte em **dois** triângulos, e os ângulos desses triângulos formam exatamente os ângulos do quadrilátero. Logo a soma é $2 \cdot 180^\circ = 360^\circ$.

Pentágono? Escolha um vértice e trace as diagonais que saem dele: aparecem **três** triângulos, soma $540^\circ$. Hexágono: **quatro** triângulos, $720^\circ$. O padrão salta aos olhos: de um vértice saem $n-3$ diagonais, que repartem o polígono em $n-2$ triângulos.` },
    { tipo: 'figura', svg: svgTriangulacao, legenda: 'Triangulação de um hexágono convexo a partir do vértice V: 3 diagonais, 4 triângulos. Os ângulos dos triângulos "preenchem" exatamente os ângulos internos do hexágono.' },
    { tipo: 'teorema', titulo: 'Soma dos ângulos internos', md: String.raw`A soma dos ângulos internos de um polígono convexo de $n$ lados é
$$S_i = (n-2)\cdot 180^\circ.$$`, prova: String.raw`Seja $V_1V_2\cdots V_n$ o polígono. Pelo vértice $V_1$ traçamos as diagonais $V_1V_3, V_1V_4, \ldots, V_1V_{n-1}$ — são $n-3$ diagonais (não ligamos $V_1$ a si mesmo nem aos vizinhos $V_2$ e $V_n$).

**Por que elas não se cruzam e ficam dentro?** Porque o polígono é convexo: cada diagonal fica no interior, e elas "giram" em torno de $V_1$ em ordem.

Assim obtemos os triângulos $V_1V_2V_3,\ V_1V_3V_4,\ \ldots,\ V_1V_{n-1}V_n$: um para cada lado que **não** toca $V_1$, ou seja, $n-2$ triângulos.

Agora a contagem: em cada vértice $V_k$ com $k \ne 1$, o ângulo interno do polígono é a soma dos ângulos dos triângulos que chegam ali; em $V_1$, os ângulos dos $n-2$ triângulos se somam formando o ângulo interno de $V_1$. Ou seja, a soma dos ângulos internos do polígono é **exatamente** a soma dos ângulos de todos os triângulos:
$$S_i = (n-2)\cdot 180^\circ. \qquad \blacksquare$$

*Comentário:* a fórmula vale também para polígonos não convexos (todo polígono simples admite triangulação por diagonais internas), mas a prova acima, com leque a partir de um vértice, usa a convexidade.` },
    { tipo: 'exemplo', titulo: 'Exemplo 1 — usando a fórmula nos dois sentidos', md: String.raw`(a) Quanto somam os ângulos internos de um decágono?
(b) Um polígono convexo tem soma dos ângulos internos igual a $1980^\circ$. Quantos lados ele tem?`, solucao: String.raw`**(a)** Decágono: $n = 10$. Então $S_i = (10-2)\cdot 180^\circ = 8 \cdot 180^\circ = 1440^\circ$.

**(b)** Montamos a equação $(n-2)\cdot 180 = 1980$. Dividindo por $180$: $n - 2 = 11$, logo $n = 13$. É um tridecágono.

*Checagem rápida:* $S_i$ precisa ser múltiplo de $180^\circ$. Se o enunciado desse $2000^\circ$, nenhum polígono serviria.` },
    { tipo: 'quiz', pergunta: String.raw`Cada ângulo interno de um polígono regular mede $140^\circ$. Quantos lados ele tem?`, opcoes: ['7', '8', '9', '10'], correta: 2, explicacao: String.raw`Ângulo externo $= 180^\circ - 140^\circ = 40^\circ$. Como os externos somam $360^\circ$: $n = 360/40 = 9$. (Conferindo: $(9-2)\cdot180/9 = 140$.)` },
    { tipo: 'teorema', titulo: 'Soma dos ângulos externos', md: String.raw`Em todo polígono convexo, escolhendo **um** ângulo externo em cada vértice (o suplemento do interno), a soma é sempre
$$S_e = 360^\circ,$$
não importa quantos lados o polígono tenha.`, prova: String.raw`Em cada vértice, interno + externo $= 180^\circ$ (são adjacentes suplementares). Somando nos $n$ vértices:
$$S_i + S_e = n \cdot 180^\circ.$$
Usando o teorema anterior, $S_i = (n-2)\cdot 180^\circ$, então
$$S_e = n\cdot 180^\circ - (n-2)\cdot 180^\circ = 2\cdot 180^\circ = 360^\circ. \qquad \blacksquare$$

*Intuição do "passeio":* imagine que você caminha sobre o contorno do polígono. Em cada vértice você vira de um ângulo igual ao ângulo externo. Ao voltar ao ponto de partida você deu exatamente **uma volta completa**: $360^\circ$.` },
    { tipo: 'dica', md: String.raw`Em polígono **regular**, comece pelo ângulo externo: $e = \dfrac{360^\circ}{n}$ e o interno é $i = 180^\circ - e$. É muito mais rápido que calcular $(n-2)\cdot180^\circ/n$. Exemplo: dodecágono regular, $e = 30^\circ$, $i = 150^\circ$.` },
    { tipo: 'teorema', titulo: 'Número de diagonais', md: String.raw`Um polígono convexo de $n$ lados tem
$$d = \frac{n(n-3)}{2}$$
diagonais.`, prova: String.raw`De cada vértice partem diagonais para todos os outros vértices, **exceto** para ele mesmo e para os dois vizinhos (esses formam lados). São $n - 3$ diagonais por vértice.

Somando sobre os $n$ vértices obtemos $n(n-3)$. Mas cada diagonal foi contada **duas vezes** (uma por cada extremidade: a diagonal $AC$ aparece saindo de $A$ e saindo de $C$). Logo
$$d = \frac{n(n-3)}{2}. \qquad \blacksquare$$

*Outra forma:* o número de segmentos ligando 2 dos $n$ vértices é $\binom{n}{2}$; tirando os $n$ lados, $d = \binom{n}{2} - n = \frac{n(n-1)}{2} - n = \frac{n(n-3)}{2}$.` },
    { tipo: 'widget', widget: 'PoligonoRegular' },
    { tipo: 'exemplo', titulo: 'Exemplo 2 — diagonais e ângulos juntos', md: String.raw`Um polígono regular tem número de diagonais igual ao quádruplo do número de lados. Quanto mede cada um de seus ângulos internos?`, solucao: String.raw`**Passo 1 — achar $n$.** $\dfrac{n(n-3)}{2} = 4n$. Como $n > 0$, dividimos por $n$: $\dfrac{n-3}{2} = 4$, logo $n - 3 = 8$ e $n = 11$.

**Passo 2 — ângulo externo.** $e = \dfrac{360^\circ}{11}$.

**Passo 3 — ângulo interno.** $i = 180^\circ - \dfrac{360^\circ}{11} = \dfrac{1980^\circ - 360^\circ}{11} = \dfrac{1620^\circ}{11} \approx 147{,}3^\circ$.

*Checagem:* $d = 11\cdot 8/2 = 44 = 4 \cdot 11$. ✔` },
    { tipo: 'texto', titulo: 'Ladrilhando o chão: quais polígonos regulares servem?', md: String.raw`Um piso coberto com cópias de **um único** polígono regular, encaixadas vértice com vértice, sem buracos nem sobreposições, é um **ladrilhamento regular**. Ladrilhos quadrados existem em toda cozinha; colmeias usam hexágonos. E pentágonos? Experimente: não encaixam!

O motivo é uma conta simples. Em cada vértice do piso se encontram $k$ ladrilhos, e os ângulos internos deles têm que fechar uma volta:
$$k \cdot \frac{(n-2)\cdot 180^\circ}{n} = 360^\circ \iff k = \frac{2n}{n-2} = 2 + \frac{4}{n-2}.$$
Para $k$ ser inteiro, $n-2$ precisa dividir $4$: $n - 2 \in \{1, 2, 4\}$, ou seja, $n \in \{3, 4, 6\}$.

- $n = 3$: $k = 6$ triângulos por vértice;
- $n = 4$: $k = 4$ quadrados;
- $n = 6$: $k = 3$ hexágonos.

**Só triângulos equiláteros, quadrados e hexágonos regulares ladrilham o plano sozinhos.** O pentágono regular tem ângulo $108^\circ$, e $360/108$ não é inteiro.` },
    { tipo: 'quiz', pergunta: 'Qual dos polígonos regulares abaixo NÃO ladrilha o plano sozinho?', opcoes: ['Triângulo equilátero', 'Quadrado', 'Octógono regular', 'Hexágono regular'], correta: 2, explicacao: String.raw`O octógono regular tem ângulo interno $135^\circ$ e $360/135$ não é inteiro. (Octógonos ladrilham **junto com quadrados**: $135 + 135 + 90 = 360$, mas aí não é um ladrilhamento por um só polígono.)` },
    { tipo: 'texto', titulo: 'A família dos quadriláteros', md: String.raw`Entre os quadriláteros, alguns ganham nome próprio:

- **Trapézio:** tem um par de lados paralelos, chamados **bases**.
- **Paralelogramo:** os dois pares de lados opostos são paralelos.
- **Retângulo:** os quatro ângulos são retos.
- **Losango:** os quatro lados são congruentes.
- **Quadrado:** retângulo e losango ao mesmo tempo.

A hierarquia é: quadrado $\subset$ retângulo $\subset$ paralelogramo e quadrado $\subset$ losango $\subset$ paralelogramo. Todo retângulo e todo losango **são** paralelogramos (vamos provar já, com as caracterizações). Se adotarmos a definição inclusiva de trapézio ("pelo menos um par de lados paralelos"), todo paralelogramo também é trapézio; muitos livros usam "exatamente um par", então fique atento à definição do enunciado.` },
    { tipo: 'figura', svg: svgParalelogramo, legenda: 'Paralelogramo ABCD: lados opostos paralelos e congruentes, e as diagonais AC e BD se cortam no ponto médio O de ambas.' },
    { tipo: 'teorema', titulo: 'Caracterizações do paralelogramo', md: String.raw`Para um quadrilátero convexo $ABCD$, são **equivalentes**:
1. os lados opostos são paralelos ($AB \parallel CD$ e $BC \parallel AD$);
2. os lados opostos são congruentes ($AB = CD$ e $BC = AD$);
3. os ângulos opostos são congruentes ($\hat A = \hat C$ e $\hat B = \hat D$);
4. as diagonais se cortam ao meio (o ponto de encontro $O$ é médio de $AC$ e de $BD$);
5. um par de lados opostos é paralelo **e** congruente ($AB \parallel CD$ e $AB = CD$).`, prova: String.raw`Vamos provar as implicações mais usadas; as demais seguem o mesmo estilo.

**(1) ⇒ (2).** Trace a diagonal $AC$. Como $AB \parallel CD$, os ângulos $B\hat AC$ e $D\hat CA$ são alternos internos, logo iguais. Como $BC \parallel AD$, também $B\hat CA = D\hat AC$. O lado $AC$ é comum. Pelo caso **ALA**, $\triangle ABC \cong \triangle CDA$, e daí $AB = CD$ e $BC = DA$.

**(2) ⇒ (1).** Com $AB = CD$, $BC = DA$ e $AC$ comum, o caso **LLL** dá $\triangle ABC \cong \triangle CDA$. Então $B\hat AC = D\hat CA$; esses são alternos internos em relação à transversal $AC$, logo $AB \parallel CD$. Analogamente $BC \parallel AD$.

**(1) ⇒ (4).** Seja $O = AC \cap BD$. Pelos alternos internos, $O\hat AB = O\hat CD$ e $O\hat BA = O\hat DC$; e $AB = CD$ (já provado). Por **ALA**, $\triangle OAB \cong \triangle OCD$, logo $OA = OC$ e $OB = OD$.

**(4) ⇒ (1).** Se $OA = OC$ e $OB = OD$, os ângulos $A\hat OB$ e $C\hat OD$ são opostos pelo vértice. Por **LAL**, $\triangle OAB \cong \triangle OCD$, logo $O\hat AB = O\hat CD$: alternos internos iguais, então $AB \parallel CD$. O mesmo argumento com $\triangle OBC$ e $\triangle ODA$ dá $BC \parallel AD$.

**(5) ⇒ (1).** Com $AB \parallel CD$ temos $B\hat AC = D\hat CA$; com $AB = CD$ e $AC$ comum, **LAL** dá $\triangle BAC \cong \triangle DCA$, logo $B\hat CA = D\hat AC$, o que força $BC \parallel AD$.

**(1) ⇒ (3)** sai da congruência $\triangle ABC \cong \triangle CDA$ ($\hat B = \hat D$) e de $\hat A + \hat B = 180^\circ = \hat B + \hat C$ (colaterais internos). **(3) ⇒ (1):** a soma é $2\hat A + 2\hat B = 360^\circ$, então $\hat A + \hat B = 180^\circ$, colaterais suplementares, logo $AD \parallel BC$; idem para o outro par. $\blacksquare$` },
    { tipo: 'definicao', titulo: 'Retângulo, losango e quadrado pelas diagonais', md: String.raw`Seja $ABCD$ um **paralelogramo**. Então:
- $ABCD$ é **retângulo** $\iff$ as diagonais são **congruentes** ($AC = BD$);
- $ABCD$ é **losango** $\iff$ as diagonais são **perpendiculares** $\iff$ cada diagonal é **bissetriz** dos ângulos dos vértices que liga;
- $ABCD$ é **quadrado** $\iff$ diagonais congruentes **e** perpendiculares.

*Por que (retângulo):* se $AC = BD$, os triângulos $ABC$ e $BAD$ têm $AB$ comum, $BC = AD$ e $AC = BD$; por LLL, $\hat B = \hat A$. Como $\hat A + \hat B = 180^\circ$, cada um vale $90^\circ$.

*Por que (losango):* as diagonais se cortam ao meio em $O$; se $AC \perp BD$, então $BD$ é mediatriz de $AC$, logo $BA = BC$; como lados opostos já são iguais, os quatro lados são iguais.` },
    { tipo: 'atencao', md: String.raw`"Diagonais congruentes" **sozinho** não garante retângulo: o trapézio isósceles também tem diagonais congruentes! E "diagonais perpendiculares" sozinho não garante losango: a **pipa** (deltoide) também tem. Essas recíprocas só valem quando você **já sabe** que o quadrilátero é paralelogramo (ou que as diagonais se cortam ao meio).` },
    { tipo: 'quiz', pergunta: 'Qual afirmação é verdadeira para todo quadrilátero convexo?', opcoes: ['Se as diagonais são congruentes, é um retângulo.', 'Se as diagonais se cortam ao meio, é um paralelogramo.', 'Se os quatro lados são congruentes, é um quadrado.', 'Se as diagonais são perpendiculares, é um losango.'], correta: 1, explicacao: String.raw`É a caracterização (4) do paralelogramo. As outras falham: trapézio isósceles (diagonais iguais), losango não quadrado (lados iguais), pipa (diagonais perpendiculares).` },
    { tipo: 'teorema', titulo: 'Base média do triângulo', md: String.raw`Num triângulo $ABC$, sejam $M$ e $N$ os pontos médios de $AB$ e $AC$. Então
$$MN \parallel BC \qquad \text{e} \qquad MN = \frac{BC}{2}.$$
Reciprocamente, a reta que passa pelo ponto médio de um lado e é paralela a outro lado corta o terceiro lado no seu ponto médio.`, prova: String.raw`**Construção.** Prolongue $MN$ além de $N$ até um ponto $P$ com $NP = MN$.

**Passo 1.** Nos triângulos $AMN$ e $CPN$: $AN = NC$ ($N$ é médio), $MN = NP$ (construção) e $A\hat NM = C\hat NP$ (opostos pelo vértice). Por **LAL**, $\triangle AMN \cong \triangle CPN$.

**Passo 2.** Daí $CP = AM = MB$ e $N\hat CP = N\hat AM$. Esses ângulos são alternos internos para as retas $AB$ e $CP$ cortadas por $AC$, logo $CP \parallel AB$, isto é, $CP \parallel MB$.

**Passo 3.** O quadrilátero $MBCP$ tem $MB$ e $CP$ paralelos e congruentes: pela caracterização (5), é um **paralelogramo**. Logo $MP \parallel BC$ e $MP = BC$.

**Conclusão.** $MN \parallel BC$ e $MN = \dfrac{MP}{2} = \dfrac{BC}{2}$. $\blacksquare$

*A recíproca* sai da unicidade da paralela: a paralela a $BC$ por $M$ é a reta $MN$, que já sabemos passar pelo ponto médio $N$.` },
    { tipo: 'figura', svg: svgBaseMediaTri, legenda: 'A base média MN liga os pontos médios de dois lados: é paralela ao terceiro lado e mede a metade dele.' },
    { tipo: 'teorema', titulo: 'Base média do trapézio e mediana de Euler', md: String.raw`Seja $ABCD$ um trapézio de bases $AB = B$ (maior) e $CD = b$ (menor). Sejam $M$ e $N$ os pontos médios dos lados não paralelos $AD$ e $BC$, e $P$, $Q$ os pontos médios das diagonais $AC$ e $BD$. Então $M$, $P$, $Q$, $N$ são colineares, a reta é paralela às bases e
$$MN = \frac{B + b}{2} \quad (\text{base média}), \qquad PQ = \frac{B - b}{2} \quad (\text{mediana de Euler}).$$`, prova: String.raw`**Triângulo $ADC$**: $M$ é médio de $AD$ e $P$ é médio de $AC$. Pela base média do triângulo, $MP \parallel DC$ e $MP = \dfrac{b}{2}$.

**Triângulo $ACB$**: $P$ é médio de $AC$ e $N$ é médio de $CB$. Logo $PN \parallel AB$ e $PN = \dfrac{B}{2}$.

Como $AB \parallel DC$, as retas $MP$ e $PN$ são ambas paralelas às bases e passam por $P$: pela unicidade da paralela, são a **mesma reta**. Então $M, P, N$ são colineares e
$$MN = MP + PN = \frac{b}{2} + \frac{B}{2} = \frac{B+b}{2}.$$

**Para $Q$:** no triângulo $ABD$, $M$ e $Q$ são médios de $AD$ e $BD$, logo $MQ \parallel AB$ e $MQ = \dfrac{B}{2}$; então $Q$ também está na reta $MN$. Como $MP = b/2 < B/2 = MQ$,
$$PQ = MQ - MP = \frac{B}{2} - \frac{b}{2} = \frac{B-b}{2}. \qquad \blacksquare$$` },
    { tipo: 'figura', svg: svgTrapezio, legenda: 'No trapézio, MN é a base média, (B + b)/2, e PQ (entre os pontos médios das diagonais) é a mediana de Euler, (B − b)/2.' },
    { tipo: 'exemplo', titulo: 'Exemplo 3 — trapézio com bases desconhecidas', md: String.raw`Num trapézio, a base média mede $15$ cm e a mediana de Euler mede $4$ cm. Determine as bases.`, solucao: String.raw`**Montando o sistema.** $\dfrac{B+b}{2} = 15$ e $\dfrac{B-b}{2} = 4$, isto é, $B + b = 30$ e $B - b = 8$.

**Somando:** $2B = 38 \Rightarrow B = 19$. **Subtraindo:** $2b = 22 \Rightarrow b = 11$.

*Observação esperta:* $B = $ base média $+$ Euler e $b = $ base média $-$ Euler. As bases são $19$ cm e $11$ cm.` },
    { tipo: 'teorema', titulo: 'Teorema de Varignon', md: String.raw`Os pontos médios dos lados de **qualquer** quadrilátero são vértices de um **paralelogramo**. Se o quadrilátero é convexo com diagonais $d_1$ e $d_2$, esse paralelogramo tem perímetro $d_1 + d_2$ e área igual à **metade** da área do quadrilátero.`, prova: String.raw`Sejam $M, N, P, Q$ os pontos médios de $AB, BC, CD, DA$.

**No triângulo $ABC$:** $MN$ é base média, logo $MN \parallel AC$ e $MN = \dfrac{AC}{2}$.

**No triângulo $ACD$:** $QP$ é base média, logo $QP \parallel AC$ e $QP = \dfrac{AC}{2}$.

Portanto $MN$ e $QP$ são paralelos e congruentes: pela caracterização (5), $MNPQ$ é paralelogramo. Do mesmo modo $NP = MQ = \dfrac{BD}{2}$, de onde o perímetro é $2\cdot\dfrac{AC}{2} + 2\cdot\dfrac{BD}{2} = AC + BD$.

**Área (caso convexo):** o triângulo $BMN$ é semelhante a $BAC$ com razão $\tfrac12$ (veremos no próximo módulo que a área fica multiplicada por $\tfrac14$); analogamente $DPQ$ tem $\tfrac14$ da área de $DCA$. Somando, esses dois cantos somam $\tfrac14$ da área de $ABCD$; o mesmo vale para os cantos em $A$ e $C$. Sobra para o paralelogramo $1 - \tfrac14 - \tfrac14 = \tfrac12$ da área. $\blacksquare$` },
    { tipo: 'figura', svg: svgVarignon, legenda: 'Varignon: unindo os pontos médios M, N, P, Q de um quadrilátero qualquer obtém-se um paralelogramo, cujos lados são paralelos às diagonais (tracejadas) e medem metade delas.' },
    { tipo: 'widget', widget: 'Varignon' },
    { tipo: 'exemplo', titulo: 'Exemplo 4 (nível ENQ) — as pontas da estrela', md: String.raw`A estrela de cinco pontas da figura é formada pelos segmentos $AB$, $BC$, $CD$, $DE$ e $EA$ (não precisa ser regular). Prove que a soma dos ângulos das pontas, $\hat A + \hat B + \hat C + \hat D + \hat E$, é $180^\circ$.`, solucao: String.raw`**Ferramenta:** o ângulo externo de um triângulo é igual à soma dos dois ângulos internos não adjacentes.

**Passo 1 — marcar dois pontos.** O segmento $CD$ corta os dois lados da ponta $A$: seja $U = AB \cap CD$ e $V = AE \cap CD$. Forma-se o triângulo $AUV$ (sombreado).

**Passo 2 — o ângulo em $U$.** Olhe o triângulo $UBC$. Seus ângulos em $B$ e em $C$ são exatamente as pontas $\hat B$ e $\hat C$ (porque $U$ está nos segmentos $BA$ e $CD$). O ângulo $A\hat UV$ é **externo** a esse triângulo no vértice $U$ (prolongamento de $BU$ além de $U$). Logo
$$A\hat UV = \hat B + \hat C.$$

**Passo 3 — o ângulo em $V$.** Do mesmo modo, no triângulo $VED$ os ângulos em $E$ e $D$ são as pontas $\hat E$ e $\hat D$, e $A\hat VU$ é externo em $V$:
$$A\hat VU = \hat D + \hat E.$$

**Passo 4 — fechar a conta.** No triângulo $AUV$:
$$\hat A + A\hat UV + A\hat VU = 180^\circ \;\Rightarrow\; \hat A + \hat B + \hat C + \hat D + \hat E = 180^\circ. \qquad \blacksquare$$

**Conferindo na estrela regular:** cada ponta mede $36^\circ$, e $5 \cdot 36^\circ = 180^\circ$.` },
    { tipo: 'figura', svg: svgEstrela, legenda: 'Estrela de cinco pontas: o triângulo AUV (sombreado) concentra as cinco pontas — seus ângulos em U e V valem B + C e D + E.' },
    { tipo: 'dica', md: String.raw`Ferramentas que resolvem quase toda questão de polígonos do ENQ: (1) **externos somam $360^\circ$**; (2) **triangular** com diagonais; (3) **base média** sempre que aparecer "ponto médio"; (4) para provar que algo é paralelogramo, a caracterização mais rápida costuma ser "**um par de lados paralelos e congruentes**" ou "**diagonais se cortam ao meio**".` },
  ],
  pontosChave: [
    { ideia: 'Soma dos ângulos internos de um polígono convexo de n lados é (n−2)·180°, por triangulação a partir de um vértice', termos: ['(n-2)', 'n - 2', '180', 'triangul', 'angulos internos'] },
    { ideia: 'Soma dos ângulos externos de um polígono convexo é sempre 360°', termos: ['externos', '360', 'volta completa'] },
    { ideia: 'Número de diagonais n(n−3)/2: cada vértice gera n−3 diagonais, cada uma contada duas vezes', termos: ['diagonais', 'n(n-3)/2', 'n - 3', 'contada duas vezes'] },
    { ideia: 'Polígono regular: externo 360°/n; só triângulo, quadrado e hexágono regulares ladrilham o plano', termos: ['regular', '360/n', 'ladrilh', 'hexagono', 'pavimenta'] },
    { ideia: 'Caracterizações do paralelogramo: lados opostos paralelos ⇔ congruentes ⇔ ângulos opostos iguais ⇔ diagonais se cortam ao meio', termos: ['paralelogramo', 'diagonais se cortam ao meio', 'lados opostos', 'ponto medio das diagonais'] },
    { ideia: 'Retângulo: paralelogramo de diagonais congruentes; losango: paralelogramo de diagonais perpendiculares', termos: ['retangulo', 'losango', 'diagonais congruentes', 'perpendiculares'] },
    { ideia: 'Base média do triângulo é paralela ao terceiro lado e mede metade; no trapézio vale (B+b)/2 e a mediana de Euler (B−b)/2', termos: ['base media', 'metade', '(b+b)/2', 'euler', 'trapezio'] },
    { ideia: 'Teorema de Varignon: pontos médios dos lados de um quadrilátero formam um paralelogramo', termos: ['varignon', 'pontos medios', 'paralelogramo'] },
  ],
  ficha: {
    definicoes: [
      { nome: 'Polígono convexo', md: String.raw`Todo segmento entre dois de seus pontos fica nele; todos os ângulos internos $< 180^\circ$.` },
      { nome: 'Polígono regular', md: String.raw`Convexo, com todos os lados **e** todos os ângulos congruentes.` },
      { nome: 'Diagonal', md: String.raw`Segmento que une dois vértices não consecutivos.` },
      { nome: 'Paralelogramo', md: String.raw`Quadrilátero com os dois pares de lados opostos paralelos.` },
      { nome: 'Retângulo / Losango / Quadrado', md: String.raw`Quatro ângulos retos / quatro lados iguais / ambos.` },
      { nome: 'Trapézio', md: String.raw`Quadrilátero com um par de lados paralelos (bases $B$ e $b$); isósceles se os lados não paralelos são congruentes.` },
      { nome: 'Base média', md: String.raw`Segmento que une os pontos médios de dois lados (triângulo) ou dos lados não paralelos (trapézio).` },
    ],
    resultados: [
      { tipo: 'Fórmula', nome: 'Ângulos internos', md: String.raw`$S_i = (n-2)\cdot 180^\circ$.` },
      { tipo: 'Fórmula', nome: 'Ângulos externos', md: String.raw`$S_e = 360^\circ$ (qualquer $n$, polígono convexo).` },
      { tipo: 'Fórmula', nome: 'Diagonais', md: String.raw`$d = \dfrac{n(n-3)}{2}$; de cada vértice saem $n-3$.` },
      { tipo: 'Fórmula', nome: 'Polígono regular', md: String.raw`$e = \dfrac{360^\circ}{n}$, $\ i = 180^\circ - e = \dfrac{(n-2)180^\circ}{n}$.` },
      { tipo: 'Proposição', nome: 'Ladrilhamento regular', md: String.raw`Só $n = 3, 4, 6$, pois $\frac{2n}{n-2}$ precisa ser inteiro.` },
      { tipo: 'Teorema', nome: 'Paralelogramo', md: String.raw`Lados opostos paralelos $\iff$ lados opostos congruentes $\iff$ ângulos opostos congruentes $\iff$ diagonais se bissectam $\iff$ um par de lados paralelo e congruente.` },
      { tipo: 'Proposição', nome: 'Retângulo e losango', md: String.raw`Paralelogramo com diagonais iguais é retângulo; com diagonais perpendiculares é losango.` },
      { tipo: 'Teorema', nome: 'Base média do triângulo', md: String.raw`$M, N$ médios de $AB, AC \Rightarrow MN \parallel BC$, $MN = BC/2$.` },
      { tipo: 'Teorema', nome: 'Trapézio', md: String.raw`Base média $= \dfrac{B+b}{2}$; mediana de Euler (entre médios das diagonais) $= \dfrac{B-b}{2}$.` },
      { tipo: 'Propriedade', nome: 'Trapézio isósceles', md: String.raw`Ângulos de cada base iguais e diagonais congruentes.` },
      { tipo: 'Teorema', nome: 'Varignon', md: String.raw`Médios dos lados de um quadrilátero formam paralelogramo de perímetro $d_1 + d_2$ e (convexo) área metade.` },
      { tipo: 'Propriedade', nome: 'Estrela de 5 pontas', md: String.raw`A soma dos ângulos das pontas é $180^\circ$.` },
    ],
    dicas: [
      String.raw`Polígono regular: comece pelo externo $360^\circ/n$.`,
      String.raw`Viu "pontos médios"? Pense em base média (e em Varignon, se for quadrilátero).`,
      String.raw`Para provar paralelogramo, use "um par de lados paralelos e congruentes" ou "diagonais se cortam ao meio".`,
      String.raw`Em paralelogramo, ângulos consecutivos são suplementares: monte a equação $\hat A + \hat B = 180^\circ$.`,
      String.raw`Bases do trapézio: $B = $ base média $+$ Euler, $b = $ base média $-$ Euler.`,
    ],
    erros: [
      String.raw`Diagonais congruentes não implicam retângulo (trapézio isósceles); perpendiculares não implicam losango (pipa).`,
      String.raw`Losango tem lados iguais mas não é regular (a menos que seja quadrado).`,
      String.raw`$S_i$ é sempre múltiplo de $180^\circ$; se a equação der $n$ não inteiro, não existe o polígono.`,
      String.raw`Diagonais são $n(n-3)/2$, não $n(n-3)$: cada diagonal é contada duas vezes.`,
    ],
  },
  questoes: [
    { id: 'ge-pol-q01', tipo: 'mc', categoria: 'calculo', dificuldade: 1, enunciado: String.raw`A soma dos ângulos internos de um decágono convexo é:`, opcoes: [String.raw`$1080^\circ$`, String.raw`$1260^\circ$`, String.raw`$1440^\circ$`, String.raw`$1620^\circ$`, String.raw`$1800^\circ$`], correta: 2, solucao: String.raw`$S_i = (10-2)\cdot180^\circ = 1440^\circ$.` },
    { id: 'ge-pol-q02', tipo: 'num', categoria: 'calculo', dificuldade: 1, enunciado: String.raw`Quantas diagonais tem um icoságono (polígono convexo de 20 lados)?`, resposta: 170, solucao: String.raw`$d = \dfrac{20\cdot17}{2} = 170$.` },
    { id: 'ge-pol-q03', tipo: 'mc', categoria: 'calculo', dificuldade: 1, enunciado: String.raw`Cada ângulo interno de um polígono regular mede $150^\circ$. O número de lados é:`, opcoes: ['8', '10', '12', '15', '18'], correta: 2, solucao: String.raw`Externo $= 30^\circ$, então $n = 360/30 = 12$.` },
    { id: 'ge-pol-q04', tipo: 'num', categoria: 'calculo', dificuldade: 2, enunciado: String.raw`Um polígono convexo tem o número de diagonais igual ao triplo do número de lados. Quantos lados ele tem?`, resposta: 9, solucao: String.raw`$\dfrac{n(n-3)}{2} = 3n \Rightarrow n - 3 = 6 \Rightarrow n = 9$. Conferindo: $9\cdot6/2 = 27 = 3\cdot 9$.` },
    { id: 'ge-pol-q05', tipo: 'mc', categoria: 'conceito', dificuldade: 1, enunciado: 'Qual polígono regular, usado sozinho, NÃO ladrilha o plano?', opcoes: ['Triângulo equilátero', 'Quadrado', 'Pentágono regular', 'Hexágono regular', 'Todos os quatro anteriores ladrilham'], correta: 2, solucao: String.raw`O ângulo interno do pentágono regular é $108^\circ$ e $360/108 = 10/3$ não é inteiro. Os únicos são $n = 3, 4, 6$.` },
    { id: 'ge-pol-q06', tipo: 'num', categoria: 'calculo', dificuldade: 1, enunciado: String.raw`Um trapézio tem bases $18$ cm e $10$ cm. Quanto mede, em cm, sua base média?`, figura: svgTrapezio, resposta: 14, solucao: String.raw`$\dfrac{18+10}{2} = 14$ cm.` },
    { id: 'ge-pol-q07', tipo: 'num', categoria: 'calculo', dificuldade: 2, enunciado: String.raw`Num trapézio de bases $18$ cm e $10$ cm, quanto mede, em cm, o segmento que une os pontos médios das diagonais?`, resposta: 4, solucao: String.raw`Mediana de Euler: $\dfrac{18-10}{2} = 4$ cm.` },
    { id: 'ge-pol-q08', tipo: 'mc', categoria: 'calculo', dificuldade: 2, enunciado: String.raw`No paralelogramo $ABCD$ da figura, $\hat A = 3x - 20^\circ$ e $\hat B = 2x + 10^\circ$. O maior ângulo do paralelogramo mede:`, figura: svgQParalelogramo, opcoes: [String.raw`$86^\circ$`, String.raw`$90^\circ$`, String.raw`$94^\circ$`, String.raw`$100^\circ$`, String.raw`$104^\circ$`], correta: 2, solucao: String.raw`Ângulos consecutivos são suplementares: $5x - 10 = 180 \Rightarrow x = 38$. Então $\hat A = 94^\circ$ e $\hat B = 86^\circ$; o maior é $94^\circ$.` },
    { id: 'ge-pol-q09', tipo: 'mc', categoria: 'conceito', dificuldade: 2, enunciado: 'Assinale a afirmação VERDADEIRA.', opcoes: ['Todo quadrilátero com diagonais congruentes é retângulo.', 'Todo losango é quadrado.', 'Todo paralelogramo com diagonais perpendiculares é losango.', 'Todo trapézio tem diagonais congruentes.', 'Todo quadrilátero com dois lados opostos paralelos é paralelogramo.'], correta: 2, solucao: String.raw`Num paralelogramo as diagonais se cortam ao meio; se forem perpendiculares, cada uma é mediatriz da outra e os lados ficam iguais: losango. As demais falham (trapézio isósceles, losango não quadrado, trapézio escaleno, trapézio).` },
    { id: 'ge-pol-q10', tipo: 'num', categoria: 'calculo', dificuldade: 2, enunciado: String.raw`Um quadrilátero convexo tem diagonais de $10$ cm e $14$ cm. Qual o perímetro, em cm, do quadrilátero cujos vértices são os pontos médios de seus lados?`, resposta: 24, solucao: String.raw`Pelo teorema de Varignon, o paralelogramo tem lados $5$ e $7$: perímetro $2(5+7) = 24 = 10 + 14$.` },
    { id: 'ge-pol-q11', tipo: 'num', categoria: 'calculo', dificuldade: 1, enunciado: String.raw`A soma dos ângulos internos de um polígono convexo é $2340^\circ$. Quantos lados ele tem?`, resposta: 15, solucao: String.raw`$(n-2)\cdot180 = 2340 \Rightarrow n - 2 = 13 \Rightarrow n = 15$.` },
    { id: 'ge-pol-q12', tipo: 'mc', categoria: 'calculo', dificuldade: 3, enunciado: String.raw`Na estrela de cinco pontas da figura (não necessariamente regular), a soma $\hat A + \hat B + \hat C + \hat D + \hat E$ dos ângulos das pontas vale:`, figura: svgEstrela, opcoes: [String.raw`$90^\circ$`, String.raw`$180^\circ$`, String.raw`$270^\circ$`, String.raw`$360^\circ$`, String.raw`depende da estrela`], correta: 1, solucao: String.raw`Com $U = AB \cap CD$ e $V = AE \cap CD$, o teorema do ângulo externo nos triângulos $UBC$ e $VED$ dá $A\hat UV = \hat B + \hat C$ e $A\hat VU = \hat D + \hat E$. A soma dos ângulos do triângulo $AUV$ dá $\hat A + \hat B + \hat C + \hat D + \hat E = 180^\circ$.` },
    { id: 'ge-pol-q13', tipo: 'num', categoria: 'calculo', dificuldade: 2, enunciado: String.raw`As diagonais de um retângulo medem $2x + 4$ e $5x - 8$. Quanto mede cada diagonal?`, resposta: 12, solucao: String.raw`No retângulo as diagonais são congruentes: $2x + 4 = 5x - 8 \Rightarrow x = 4$; diagonal $= 12$.` },
    { id: 'ge-pol-q14', tipo: 'mc', categoria: 'calculo', dificuldade: 2, enunciado: String.raw`Em um polígono regular, o ângulo interno excede o externo em $132^\circ$. O número de diagonais desse polígono é:`, opcoes: ['90', '104', '119', '135', '152'], correta: 0, solucao: String.raw`$i + e = 180^\circ$ e $i - e = 132^\circ$ dão $e = 24^\circ$, logo $n = 360/24 = 15$. Diagonais: $\dfrac{15\cdot 12}{2} = 90$.` },
    { id: 'ge-pol-q15', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.0, enunciado: String.raw`Demonstre que a soma dos ângulos internos de um polígono convexo de $n$ lados é $(n-2)\cdot180^\circ$ e deduza que a soma dos ângulos externos é $360^\circ$.`, solucao: String.raw`Fixe o vértice $V_1$ do polígono $V_1V_2\cdots V_n$ e trace as $n-3$ diagonais $V_1V_3, \ldots, V_1V_{n-1}$; por convexidade elas são internas e não se cruzam, dividindo o polígono nos $n-2$ triângulos $V_1V_kV_{k+1}$, $k = 2, \ldots, n-1$. Os ângulos desses triângulos compõem exatamente os ângulos internos do polígono, logo $S_i = (n-2)\cdot180^\circ$. Em cada vértice interno + externo $= 180^\circ$, então $S_i + S_e = 180^\circ n$, e $S_e = 180^\circ n - (n-2)180^\circ = 360^\circ$.`, rubrica: ['0,25: constrói a triangulação a partir de um vértice, justificando que são n − 2 triângulos', '0,25: justifica que os ângulos dos triângulos compõem os ângulos internos', '0,25: conclui S_i = (n − 2)·180°', '0,25: deduz S_e = 360° usando interno + externo = 180°'] },
    { id: 'ge-pol-q16', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.25, enunciado: String.raw`Seja $ABCD$ um quadrilátero convexo cujas diagonais se intersectam em $O$.`, itens: [
      { enunciado: String.raw`(a) Prove que, se $ABCD$ é paralelogramo, então $O$ é ponto médio de $AC$ e de $BD$.`, valor: 0.5, solucao: String.raw`Como $AB \parallel CD$, os ângulos $O\hat AB = O\hat CD$ e $O\hat BA = O\hat DC$ (alternos internos). Num paralelogramo $AB = CD$ (congruência $ABC \cong CDA$ por ALA com a diagonal $AC$). Por ALA, $\triangle OAB \cong \triangle OCD$, logo $OA = OC$ e $OB = OD$.` },
      { enunciado: String.raw`(b) Prove a recíproca: se $O$ é ponto médio de ambas as diagonais, então $ABCD$ é paralelogramo.`, valor: 0.5, solucao: String.raw`$OA = OC$, $OB = OD$ e $A\hat OB = C\hat OD$ (opostos pelo vértice): por LAL, $\triangle OAB \cong \triangle OCD$, logo $O\hat AB = O\hat CD$, alternos internos iguais, e $AB \parallel CD$. Analogamente, $\triangle OBC \cong \triangle ODA$ dá $BC \parallel AD$.` },
      { enunciado: String.raw`(c) Conclua que, se além disso $AC = BD$, então $ABCD$ é retângulo.`, valor: 0.25, solucao: String.raw`Com $AB$ comum, $BC = AD$ e $AC = BD$, LLL dá $\triangle ABC \cong \triangle BAD$, logo $\hat B = \hat A$; como são consecutivos de um paralelogramo, $\hat A + \hat B = 180^\circ$, então ambos valem $90^\circ$ e os opostos também.` },
    ], solucao: String.raw`Ver itens: congruência de triângulos (ALA, LAL, LLL) com ângulos alternos internos.`, rubrica: ['(a) 0,25: identifica os ângulos alternos internos; 0,25: congruência ALA e conclusão', '(b) 0,25: congruência LAL com opostos pelo vértice; 0,25: conclui os dois pares de lados paralelos', '(c) 0,25: LLL e uso de ângulos consecutivos suplementares'] },
    { id: 'ge-pol-q17', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.0, enunciado: String.raw`Num triângulo $ABC$, $M$ e $N$ são os pontos médios de $AB$ e $AC$. Prove que $MN \parallel BC$ e $MN = BC/2$.`, figura: svgBaseMediaTri, solucao: String.raw`Prolongue $MN$ até $P$ com $NP = MN$. Os triângulos $AMN$ e $CPN$ são congruentes por LAL ($AN = NC$, $MN = NP$, ângulos opostos pelo vértice em $N$). Logo $CP = AM = MB$ e $N\hat CP = N\hat AM$, que são alternos internos, logo $CP \parallel MB$. Assim $MBCP$ tem um par de lados opostos paralelos e congruentes: é paralelogramo, e portanto $MP \parallel BC$ e $MP = BC$. Como $MN = MP/2$, segue $MN \parallel BC$ e $MN = BC/2$.`, rubrica: ['0,25: construção do ponto P (ou argumento equivalente)', '0,25: congruência LAL dos triângulos AMN e CPN', '0,25: conclui que MBCP é paralelogramo', '0,25: conclui paralelismo e MN = BC/2'] },
    { id: 'ge-pol-q18', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3, valor: 1.25, enunciado: String.raw`Seja $ABCD$ um trapézio de bases $AB = B$ e $CD = b$, com $B > b$. Sejam $M$ e $N$ os pontos médios de $AD$ e $BC$ e $P$, $Q$ os pontos médios das diagonais $AC$ e $BD$.`, itens: [
      { enunciado: String.raw`(a) Prove que $M$, $P$ e $N$ são colineares e que $MN = \dfrac{B+b}{2}$.`, valor: 0.75, solucao: String.raw`No triângulo $ADC$, $MP$ é base média: $MP \parallel DC$, $MP = b/2$. No triângulo $CAB$, $PN$ é base média: $PN \parallel AB$, $PN = B/2$. Como $AB \parallel DC$, $MP$ e $PN$ são paralelas à mesma direção e passam por $P$: são a mesma reta. Logo $M, P, N$ colineares e $MN = MP + PN = (B+b)/2$.` },
      { enunciado: String.raw`(b) Prove que $PQ = \dfrac{B-b}{2}$.`, valor: 0.5, solucao: String.raw`No triângulo $ABD$, $MQ$ é base média: $MQ \parallel AB$ e $MQ = B/2$, logo $Q$ está na reta $MN$. Como $MP = b/2 < B/2 = MQ$, $P$ fica entre $M$ e $Q$, e $PQ = MQ - MP = (B - b)/2$.` },
    ], solucao: String.raw`Aplicação repetida do teorema da base média do triângulo e da unicidade da paralela.`, rubrica: ['(a) 0,25: base média em ADC; 0,25: base média em CAB; 0,25: colinearidade via unicidade da paralela e soma', '(b) 0,25: base média em ABD; 0,25: conclusão PQ = (B − b)/2'] },
    { id: 'ge-pol-q19', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 2, valor: 1.0, enunciado: String.raw`Prove o teorema de Varignon: os pontos médios $M, N, P, Q$ dos lados $AB, BC, CD, DA$ de um quadrilátero qualquer $ABCD$ formam um paralelogramo. Mostre ainda que o perímetro desse paralelogramo é $AC + BD$.`, figura: svgVarignon, solucao: String.raw`No triângulo $ABC$, $MN$ é base média: $MN \parallel AC$ e $MN = AC/2$. No triângulo $ACD$, $QP \parallel AC$ e $QP = AC/2$. Assim $MN$ e $QP$ são paralelos e congruentes, logo $MNPQ$ é paralelogramo. Analogamente (triângulos $BCD$ e $ABD$) $NP = MQ = BD/2$. Perímetro: $2\cdot\frac{AC}{2} + 2\cdot\frac{BD}{2} = AC + BD$.`, rubrica: ['0,25: base média em ABC', '0,25: base média em ACD', '0,25: conclusão de paralelogramo (par de lados paralelos e congruentes)', '0,25: cálculo do perímetro'] },
  ],
};
