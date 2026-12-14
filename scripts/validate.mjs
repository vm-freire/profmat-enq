// Valida o conteúdo de uma (ou todas) disciplina(s).
// Uso: node scripts/validate.mjs [aritmetica|discreta|geometria|funcoes]
import katex from 'katex';
import { pathToFileURL } from 'node:url';
import fs from 'node:fs';
import path from 'node:path';
import { makeRng } from '../src/lib/rng.js';

const ALL = ['aritmetica', 'discreta', 'geometria', 'funcoes'];
const PREFIX = { aritmetica: 'ar-', discreta: 'md-', geometria: 'ge-', funcoes: 'fn-' };
const which = process.argv[2] ? [process.argv[2]] : ALL;
let errors = 0, warns = 0;
const err = (m) => { errors++; console.log('  ✗ ' + m); };
const warn = (m) => { warns++; if (process.env.VERBOSE) console.log('  ! ' + m); };

function checkTex(s, where) {
  if (typeof s !== 'string') return;
  if (/undefined|NaN|\[object Object\]/.test(s)) err(`${where}: contém undefined/NaN/[object Object]: ${s.slice(0, 90)}`);
  const parts = [];
  s.replace(/\$\$([\s\S]+?)\$\$/g, (_, m) => { parts.push(m); return ''; })
    .replace(/(^|[^\\$])\$([^$\n]+?)\$/g, (_, p, m) => { parts.push(m); return ''; });
  for (const p of parts) {
    try { katex.renderToString(p, { throwOnError: true, strict: 'ignore' }); }
    catch (e) { err(`${where}: LaTeX inválido "${p.slice(0, 70)}" → ${String(e.message).slice(0, 90)}`); }
  }
  const dollars = (s.replace(/\\\$/g, '').match(/\$/g) || []).length;
  if (dollars % 2) err(`${where}: número ímpar de $ (LaTeX não fechado): ${s.slice(0, 80)}`);
}

function checkQuestion(q, where, ids, d, { generated = false } = {}) {
  if (!generated) {
    if (!q.id) err(`${where}: questão sem id`);
    else {
      if (ids.has(q.id)) err(`${where}: id duplicado ${q.id}`);
      ids.add(q.id);
      if (!q.id.startsWith(PREFIX[d])) err(`${where}: id ${q.id} sem prefixo ${PREFIX[d]}`);
    }
    if (!['calculo', 'conceito', 'demonstracao'].includes(q.categoria)) err(`${where}: categoria inválida ${q.categoria}`);
    if (![1, 2, 3].includes(q.dificuldade)) err(`${where}: dificuldade inválida ${q.dificuldade}`);
  }
  if (!['mc', 'num', 'aberta'].includes(q.tipo)) err(`${where}: tipo inválido ${q.tipo}`);
  checkTex(q.enunciado, where + '.enunciado');
  if (!q.enunciado || q.enunciado.length < 8) err(`${where}: enunciado vazio`);
  checkTex(q.solucao, where + '.solucao');
  if (q.tipo === 'mc') {
    if (!Array.isArray(q.opcoes) || q.opcoes.length < 4) err(`${where}: mc com menos de 4 opções`);
    else {
      if (new Set(q.opcoes.map((o) => String(o).trim())).size !== q.opcoes.length) err(`${where}: opções repetidas ${JSON.stringify(q.opcoes)}`);
      q.opcoes.forEach((o, i) => checkTex(String(o), `${where}.opcoes[${i}]`));
      if (!(Number.isInteger(q.correta) && q.correta >= 0 && q.correta < q.opcoes.length)) err(`${where}: correta fora do intervalo (${q.correta})`);
    }
  }
  if (q.tipo === 'num') {
    if (q.resposta === undefined || q.resposta === null || q.resposta === '') err(`${where}: num sem resposta`);
    else if (typeof q.resposta === 'number' && !isFinite(q.resposta)) err(`${where}: resposta não finita`);
  }
  if (q.tipo === 'aberta') {
    if (!q.solucao && !(q.itens && q.itens.every((i) => i.solucao))) err(`${where}: aberta sem solução`);
    (q.itens || []).forEach((it, i) => { checkTex(it.enunciado, `${where}.itens[${i}]`); checkTex(it.solucao, `${where}.itens[${i}].sol`); });
  }
  if (!generated && !q.solucao && !(q.itens && q.itens.length)) warn(`${where}: sem solução`);
}

async function load(p) { return (await import(pathToFileURL(p).href)).default; }

for (const d of which) {
  console.log(`\n▶ ${d}`);
  const dir = path.resolve('src/content', d);
  const ids = new Set();
  let disc;
  try { disc = await load(path.join(dir, 'index.js')); } catch (e) { err(`index.js não carrega: ${e.message}`); continue; }
  if (!disc || !Array.isArray(disc.modulos)) { err('index.js sem modulos'); continue; }
  const modIds = new Set();
  let nSec = 0, nQuiz = 0, nWidget = 0, nQ = 0, nGen = 0, nEnq = 0;
  const widgetNames = new Set();
  const wfile = path.resolve('src/widgets', d + '.jsx');
  if (fs.existsSync(wfile)) {
    const src = fs.readFileSync(wfile, 'utf8');
    const m = src.match(/export default\s*\{([\s\S]*?)\}\s*;?\s*$/);
    if (m) m[1].split(',').map((s) => s.trim().split(':')[0].trim()).filter(Boolean).forEach((n) => widgetNames.add(n));
  }
  for (const m of disc.modulos) {
    const w = `${d}/${m.id}`;
    if (!m.id || modIds.has(m.id)) err(`${w}: id de módulo ausente/duplicado`);
    modIds.add(m.id);
    if (!m.titulo) err(`${w}: sem título`);
    if (!(m.nivel >= 1 && m.nivel <= 5)) err(`${w}: nivel inválido`);
    if (!Array.isArray(m.secoes) || !m.secoes.length) { err(`${w}: sem seções`); continue; }
    m.secoes.forEach((s, i) => {
      nSec++;
      const sw = `${w}.secoes[${i}](${s.tipo})`;
      if (!['texto', 'definicao', 'teorema', 'exemplo', 'dica', 'atencao', 'figura', 'widget', 'quiz'].includes(s.tipo)) err(`${sw}: tipo desconhecido`);
      ['md', 'prova', 'solucao', 'pergunta', 'explicacao', 'legenda'].forEach((k) => checkTex(s[k], `${sw}.${k}`));
      if (s.tipo === 'quiz') {
        nQuiz++;
        if (!Array.isArray(s.opcoes) || s.opcoes.length < 2 || !(s.correta >= 0 && s.correta < s.opcoes.length)) err(`${sw}: quiz malformado`);
        (s.opcoes || []).forEach((o, k) => checkTex(o, `${sw}.op${k}`));
      }
      if (s.tipo === 'widget') {
        nWidget++;
        if (widgetNames.size && !widgetNames.has(s.widget)) err(`${sw}: widget "${s.widget}" não exportado em src/widgets/${d}.jsx`);
      }
      if (s.tipo === 'figura' && !/^\s*<svg/.test(s.svg || '')) err(`${sw}: figura sem <svg>`);
    });
    if (!m.pontosChave || m.pontosChave.length < 3) warn(`${w}: poucos pontosChave`);
    if (!m.ficha || !(m.ficha.definicoes || []).length || !(m.ficha.resultados || []).length) err(`${w}: ficha (resumo pronto) ausente ou vazia`);
    else {
      m.ficha.definicoes.forEach((x, i) => checkTex(x.md, `${w}.ficha.def[${i}]`));
      m.ficha.resultados.forEach((x, i) => { checkTex(x.md, `${w}.ficha.res[${i}]`); if (!x.tipo) err(`${w}.ficha.res[${i}] sem tipo`); });
      (m.ficha.dicas || []).forEach((x, i) => checkTex(x, `${w}.ficha.dica[${i}]`));
      (m.ficha.erros || []).forEach((x, i) => checkTex(x, `${w}.ficha.erro[${i}]`));
    }
    (m.questoes || []).forEach((q, i) => { nQ++; checkQuestion(q, `${w}.questoes[${i}]`, ids, d); });
  }
  // geradores
  if (fs.existsSync(path.join(dir, 'geradores.js'))) {
    let gens;
    try { gens = await load(path.join(dir, 'geradores.js')); } catch (e) { err(`geradores.js não carrega: ${e.message}`); gens = {}; }
    for (const [gid, g] of Object.entries(gens || {})) {
      nGen++;
      if (!gid.startsWith(PREFIX[d])) err(`gerador ${gid} sem prefixo`);
      if (!modIds.has(g.modulo)) err(`gerador ${gid}: módulo "${g.modulo}" inexistente`);
      if (typeof g.gen !== 'function') { err(`gerador ${gid}: gen não é função`); continue; }
      if (!['calculo', 'conceito', 'demonstracao'].includes(g.categoria)) err(`gerador ${gid}: categoria inválida`);
      const seen = new Set();
      for (let k = 0; k < 60; k++) {
        let q;
        try { q = g.gen(makeRng(`v-${gid}-${k}`)); } catch (e) { err(`gerador ${gid} seed ${k}: exceção ${e.message}`); break; }
        const before = errors;
        checkQuestion(q, `gerador ${gid}#${k}`, ids, d, { generated: true });
        seen.add(q.enunciado);
        if (errors > before + 3) break;
      }
      if (seen.size < 5) err(`gerador ${gid}: pouca variação (${seen.size} enunciados distintos em 60)`);
    }
  } else err('geradores.js ausente');
  if (fs.existsSync(path.join(dir, 'enq.js'))) {
    let enq;
    try { enq = await load(path.join(dir, 'enq.js')); } catch (e) { err(`enq.js não carrega: ${e.message}`); enq = []; }
    (enq || []).forEach((q, i) => {
      nEnq++;
      checkQuestion(q, `enq[${i}]`, ids, d);
      if (!modIds.has(q.modulo)) err(`enq[${i}] ${q.id}: módulo "${q.modulo}" inexistente`);
      if (!(q.valor > 0)) err(`enq[${i}] ${q.id}: sem valor`);
    });
  } else err('enq.js ausente');
  console.log(`  módulos ${disc.modulos.length} · seções ${nSec} · quizzes ${nQuiz} · widgets ${nWidget} · questões ${nQ} · geradores ${nGen} · ENQ ${nEnq}`);
}
console.log(`\n${errors ? '✗' : '✓'} ${errors} erro(s), ${warns} aviso(s)`);
process.exit(errors ? 1 : 0);
