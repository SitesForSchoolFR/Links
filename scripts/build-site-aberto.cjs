// Gera o HTML único a partir dos arquivos separados, sem carregar recursos externos.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = name => fs.readFileSync(path.join(root, 'site-aberto', name), 'utf8');
let html = read('index.html').replace('<link rel="stylesheet" href="style.css">', `<style>\n${read('style.css')}\n</style>`);
html = html.replace('data-code-url="../links-for-me-completo.html"', 'data-code-url="./links-for-me-completo.html"');
let scripts = '';
for (const file of ['links.js', 'unblockers.js', 'app.js']) {
  const source = read(file);
  if (/<\/script/i.test(source)) throw new Error(`Tag script de fechamento em ${file}`);
  const tag = `<script defer src="${file}"></script>`;
  if (!html.includes(tag)) throw new Error(`Script não encontrado: ${file}`);
  html = html.replace(tag, '');
  scripts += `<script>\n${source}\n</script>`;
}
if (!html.includes('</body>')) throw new Error('Fechamento body não encontrado');
html = html.replace('</body>', `${scripts}</body>`);
fs.writeFileSync(path.join(root, 'links-for-me-completo.html'), html);
