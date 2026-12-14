# Especificação de conteúdo — ProfMat ENQ

Plataforma de estudo para o **ENQ (Exame Nacional de Qualificação) do PROFMAT**.
Disciplinas: Aritmética (MA14), Matemática Discreta (MA12), Geometria (MA13), Números e Funções Reais (MA11).
Público: professores de matemática da educação básica cursando o mestrado. Linguagem: português do Brasil,
clara, acolhedora, rigorosa. Partir do **básico do básico** e avançar até o nível ENQ.

**Estilo da leitura: LITERATURA FÁCIL.** Escreva como um bom professor conversando: frases curtas, intuição
antes da formalização, exemplos numéricos pequenos antes da definição geral, "por que isso importa", e só
depois o rigor (definição → teorema → prova comentada). Cada módulo sobe degrau por degrau: começa no
básico (o que é, exemplos simples), passa pelo intermediário (propriedades, técnicas) e termina no nível ENQ
(demonstrações, problemas típicos de prova). Explique cada passo das provas; nunca pule "é óbvio que".

Projeto: Vite + React (JS, ESM). Tudo em `src/`. NUNCA edite arquivos fora da sua pasta/arquivos designados.

## Estrutura de arquivos por disciplina `<d>` (aritmetica | discreta | geometria | funcoes)

```
src/content/<d>/index.js        // objeto da disciplina (importa os módulos)
src/content/<d>/m01-<slug>.js   // um arquivo por módulo (leitura + questões estáticas)
src/content/<d>/geradores.js    // geradores paramétricos de questões (aleatórias, infinitas)
src/content/<d>/enq.js          // banco de questões ESTILO ENQ (simulados / banco)
src/widgets/<d>.jsx             // componentes React interativos usados nas leituras
```

Arquivos de conteúdo (`.js`) NÃO podem usar JSX nem importar React. Podem importar de `../../lib/math.js`,
`../../lib/q.js`. Widgets (`.jsx`) podem importar React, `./kit.jsx`, `../lib/math.js`, `../components/Md.jsx`.

### `index.js`
```js
import m01 from './m01-inducao.js';
import m02 from './m02-divisibilidade.js';
export default {
  id: 'aritmetica', nome: 'Aritmética', codigo: 'MA14',
  descricao: 'Divisibilidade, primos, congruências e equações diofantinas.',
  modulos: [m01, m02 /* ... em ordem do básico ao avançado */],
};
```

### Módulo `mNN-slug.js`
```js
export default {
  id: 'divisibilidade',              // slug único dentro da disciplina
  titulo: 'Divisibilidade e divisão euclidiana',
  nivel: 1,                          // 1 = fundamentos ... 5 = nível ENQ avançado (define a posição na trilha)
  duracao: 35,                       // minutos estimados de leitura
  resumo: 'Uma frase que descreve o módulo.',
  objetivos: ['Entender ...', 'Aplicar ...'],
  secoes: [ /* leitura: ver tipos abaixo, em ordem */ ],
  pontosChave: [                     // usados para corrigir o resumo do aluno (sem IA): cada item = uma ideia
    { ideia: 'Definição de a | b: existe c inteiro com b = a·c', termos: ['divide', 'múltiplo', 'b = ac', 'existe c'] },
    // 'termos' = palavras/expressões (minúsculas, sem precisar de acento) que indicam que o aluno citou a ideia
  ],
  questoes: [ /* banco estático do módulo: ver schema de questão */ ],
  ficha: {                           // RESUMO PRONTO do módulo (aparece no fim da leitura e na aba "Cola Legal",
                                     // que é impressa em PDF). Denso, preciso, nada de enrolação. OBRIGATÓRIO.
    definicoes: [ { nome: 'Divisibilidade', md: String.raw`$a \mid b \iff \exists c \in \mathbb{Z}: b = ac$` } ],
    resultados: [                    // tipo: 'Teorema' | 'Proposição' | 'Propriedade' | 'Lema' | 'Corolário' | 'Fórmula' | 'Critério'
      { tipo: 'Teorema', nome: 'Divisão euclidiana', md: String.raw`Dados $a, b \in \mathbb{Z}$, $b \neq 0$, existem únicos $q, r$ com $a = bq + r$, $0 \le r < |b|$.` },
    ],
    dicas: [ String.raw`Para provar $a \mid b$, exiba explicitamente o $c$.` ],      // macetes para questões
    erros: [ String.raw`$a \mid bc$ não implica $a \mid b$ ou $a \mid c$ (só se $a$ for primo).` ], // pegadinhas
  },
};
```
Meta da ficha: 4–10 definições, 5–14 resultados, 3–6 dicas, 2–5 erros por módulo — tudo que um aluno
precisaria lembrar na hora da prova.

### Tipos de seção (`secoes`)
Todo texto é **Markdown + LaTeX** (`$...$` inline, `$$...$$` bloco). Use `String.raw` para não precisar
escapar barras: `md: String.raw\`A soma $\sum_{k=1}^n k = \frac{n(n+1)}{2}$.\``
⚠️ Dentro de template string NUNCA escreva `${` (vira interpolação). Escreva `$ {` ou reestruture
(ex.: `$\binom{n}{k}$` em vez de `${n \choose k}$`). Para `\{` de conjunto use `\{ ... \}` normalmente.

```js
{ tipo: 'texto', titulo: 'Opcional', md: String.raw`...` }
{ tipo: 'definicao', titulo: 'Divisibilidade', md: '...' }
{ tipo: 'teorema', titulo: 'Divisão euclidiana', md: '...', prova: '... (opcional; aparece recolhível)' }
{ tipo: 'exemplo', titulo: 'Exemplo 1', md: 'enunciado', solucao: 'solução passo a passo (recolhível)' }
{ tipo: 'dica', md: '...' }          // macete / estratégia de prova
{ tipo: 'atencao', md: '...' }       // erro comum / pegadinha do ENQ
{ tipo: 'figura', svg: '<svg viewBox="0 0 400 200">...</svg>', legenda: '...' }
{ tipo: 'widget', widget: 'NomeDoComponente', props: { /* opcional */ } }
{ tipo: 'quiz', pergunta: '...', opcoes: ['...', '...', '...', '...'], correta: 2, explicacao: '...' }
```
- **SVG**: use `stroke="currentColor"` e as variáveis CSS: `var(--accent)` (cor da disciplina),
  `var(--accent-2)`, `var(--ink)`, `var(--ink-2)` (texto secundário), `var(--muted)`, `var(--card)`.
  Assim funciona no tema claro e escuro. Fonte do SVG: deixe herdar (não defina font-family). Texto com `fill="currentColor"`.
- **Quiz no meio da leitura**: espalhe ao longo do texto (≥ 3 por módulo), logo após o conceito que testam.

### Schema de questão (módulos, geradores e ENQ)
```js
{
  id: 'ar-div-q01',                  // GLOBALMENTE único, prefixo da disciplina: ar- | md- | ge- | fn-
  tipo: 'mc' | 'num' | 'aberta',
  categoria: 'calculo' | 'conceito' | 'demonstracao',
  dificuldade: 1 | 2 | 3,            // 1 fácil, 2 médio, 3 difícil (nível ENQ)
  enunciado: String.raw`...`,
  figura: '<svg ...>',               // opcional
  // mc:
  opcoes: ['...', '...', '...', '...', '...'], correta: 0,   // 5 alternativas (como no ENQ), 4 aceitável
  // num: resposta numérica digitada pelo aluno
  resposta: 42,                      // número, ou string de fração '3/4'; aceita-se tolerancia: 0.01
  // aberta (demonstração / discursiva — para imprimir, resolver no papel e corrigir por foto):
  itens: [ { enunciado: '(a) ...', valor: 0.5, solucao: '...' } ],  // opcional; se ausente use 'valor' e 'solucao'
  valor: 1.0,                        // pontuação da questão (ENQ: objetiva 1,0; discursiva 1,25 ou soma dos itens)
  solucao: String.raw`resolução completa passo a passo`,
  rubrica: ['0,25: enuncia corretamente ...', '0,5: ...'],   // recomendado para 'aberta'
}
```
Opções de `mc` também são Markdown (podem ter `$...$`). Não use "todas as anteriores". A plataforma embaralha as alternativas das questões fixas; se a ordem importar (ex.: "nenhuma das anteriores"), use `fixarOrdem: true`.

### `geradores.js`
Geradores criam variações infinitas (questões diferentes a cada estudo). `rng` é um gerador com semente:
`rng.int(a,b)` (inteiro em [a,b]), `rng.pick(arr)`, `rng.shuffle(arr)`, `rng.sample(arr,k)`, `rng.chance(p)`,
`rng.sign()`, `rng.intExcept(a,b,[excluidos])`, `rng.float(a,b)`.
```js
import { gcd, lcm, divisors, factorTex, binom /* ... */ } from '../../lib/math.js';
import { mcOptions } from '../../lib/q.js';
export default {
  'ar-gen-resto': {
    modulo: 'divisibilidade',        // id do módulo ao qual pertence
    titulo: 'Resto da divisão euclidiana',
    categoria: 'calculo', dificuldade: 1,
    gen: (rng) => {
      const b = rng.int(3, 15), q = rng.int(-30, 80), r = rng.int(0, b - 1), a = b * q + r;
      const { opcoes, correta } = mcOptions(rng, r, [b - r, (r + 1) % b, Math.abs(a) % b, r + b]);
      return { tipo: 'mc', enunciado: String.raw`Qual o resto da divisão de $${'$'}{a}$ por $${'$'}{b}$?`, opcoes, correta,
        solucao: String.raw`...` };
    },
  },
};
```
Em geradores, para interpolar valores use template string normal com `\\` para barras do LaTeX, ou
concatenação: `'$' + a + '\\equiv ' + r + '\\pmod{' + m + '}$'`. **Garanta**: sem `NaN`, sem `undefined`,
alternativas distintas, resposta correta presente e matematicamente certa (o validador confere parte disso).
Geradores devem retornar `tipo`, `enunciado`, `solucao` e (`opcoes`+`correta`) ou `resposta`.
`mcOptions(rng, correta, [erradas], { fill: () => outraErrada })` embaralha e garante distintas; use `fill`
para completar 5 alternativas.

### `enq.js` — banco estilo ENQ
```js
export default [
  { id: 'ar-enq-001', modulo: 'congruencias', tipo: 'mc', categoria: 'calculo', dificuldade: 2,
    enunciado: '...', opcoes: [...5], correta: 3, valor: 1, solucao: '...' },
  { id: 'ar-enq-002', modulo: 'primos', tipo: 'aberta', categoria: 'demonstracao', dificuldade: 3,
    enunciado: '...', itens: [{ enunciado: '(a) ...', valor: 0.5, solucao: '...' }, { enunciado: '(b) ...', valor: 0.75, solucao: '...' }],
    valor: 1.25, rubrica: [...], solucao: 'comentário geral' },
];
```
São questões **inéditas no estilo do ENQ** (mesmo formato, temas e nível). NÃO afirme que são de provas
reais, não invente ano/número de prova. Cubra todos os módulos.

### Widgets `src/widgets/<d>.jsx`
```jsx
import React, { useState } from 'react';
import { Widget, Slider, NumIn, Btn, Row, Out, Chip, Plot, Tex } from './kit.jsx';
import { divisors } from '../lib/math.js';
function Divisores({ inicial = 36 }) {
  const [n, setN] = useState(inicial);
  return (<Widget title="Explorador de divisores" hint="Mova o controle e veja os divisores.">
    <Slider label="n" value={n} onChange={setN} min={1} max={200} />
    <Row>{divisors(n).map(d => <Chip key={d}>{d}</Chip>)}</Row>
    <Out>τ(n) = {divisors(n).length}</Out>
  </Widget>);
}
export default { Divisores /* , OutroWidget */ };
```
Kit (`src/widgets/kit.jsx`): `Widget{title,hint,wide}`, `Slider{label,value,onChange,min,max,step,fmt}`,
`NumIn{label,value,onChange}`, `Btn{onClick,kind:'primary'|'ghost'}`, `Row`, `Out{tone:'info'|'ok'|'bad'}`,
`Chip{on,tone:'ok'|'bad'|'warn',onClick}`, `Tex` (LaTeX inline: `<Tex>{'\\frac{a}{b}'}</Tex>`),
`Plot{xmin,xmax,ymin,ymax,width,height,fns:[{f,color,dash}],points:[{x,y,label,color}],segments:[{x1,y1,x2,y2,color,dash}],polys:[{pts,fill,stroke}],circles:[{x,y,r,color}]}`
(Plot aceita children como função `({sx, sy}) => <g>...</g>` para desenhar o que quiser em coordenadas).
Cores: `var(--accent)`, `var(--accent-2)`, `var(--ok)`, `var(--bad)`, `var(--warn)`, `var(--ink)`, `var(--ink-2)`, `var(--muted)`.
Para SVG livre (geometria), desenhe seu próprio `<svg>` com arrastar via onPointerDown/Move.
Widgets devem ser realmente **didáticos**: o aluno manipula e VÊ o conceito acontecendo (passo a passo,
animação, contagem, construção). Nada de CSS novo global; estilos inline são permitidos.

## Validação
`node scripts/validate.mjs <d>` — verifica schema, IDs, LaTeX (KaTeX), roda cada gerador 60× e checa
consistência. `npx esbuild src/widgets/<d>.jsx --loader:.jsx=jsx --log-level=error > /dev/null` checa
sintaxe dos widgets. Rode ambos até zerar erros.
