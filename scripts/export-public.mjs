// Gera a versão pública (sem Claude) numa pasta separada, pronta para o repositório dos colegas.
// Uso: node scripts/export-public.mjs ../ProfMat-ENQ-publico
import fs from 'node:fs';
import path from 'node:path';
const dest = path.resolve(process.argv[2] || '../ProfMat-ENQ-publico');
const SKIP = new Set(['node_modules', 'dist', '.git', '.vercel', 'api', 'claude', '.env', '.env.local', 'agente', 'Abrir Euclides.cmd']);
function copy(src, dst) {
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    if (SKIP.has(e.name)) continue;
    const s = path.join(src, e.name), d = path.join(dst, e.name);
    if (e.isDirectory()) { fs.mkdirSync(d, { recursive: true }); copy(s, d); } else fs.copyFileSync(s, d);
  }
}
fs.mkdirSync(dest, { recursive: true });
// limpa o destino, preservando .git e .vercel
for (const e of fs.readdirSync(dest)) if (!['.git', '.vercel', 'node_modules'].includes(e)) fs.rmSync(path.join(dest, e), { recursive: true, force: true });
copy(process.cwd(), dest);
// package.json sem o SDK da Anthropic
const pkgPath = path.join(dest, 'package.json');
const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
delete pkg.dependencies['@anthropic-ai/sdk'];
delete pkg.scripts['export-public'];
pkg.name = 'profmat-enq-publico';
fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n');
fs.rmSync(path.join(dest, 'package-lock.json'), { force: true });
// README público
const readme = path.join(dest, 'README.md');
if (fs.existsSync(path.join(process.cwd(), 'docs', 'README-publico.md'))) fs.copyFileSync(path.join(process.cwd(), 'docs', 'README-publico.md'), readme);
fs.rmSync(path.join(dest, 'docs', 'README-publico.md'), { force: true });
console.log('Versão pública gerada em', dest);
