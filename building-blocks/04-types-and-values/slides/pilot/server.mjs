import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const port = Number(process.env.PORT || 4173);
const root = resolve(here);
const mime = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.map': 'application/json; charset=utf-8', '.md': 'text/markdown; charset=utf-8' };
const allowed = new Map([
  ['/', 'index.html'], ['/index.html', 'index.html'],
  ['/theory.html', 'theory.html'], ['/pilot.css', 'pilot.css'],
  ['/presentation.html', 'presentation.html'], ['/presentation.css', 'presentation.css'],
  ['/slides.md', '../slides.md'],
  ['/vendor/markdown.js', 'node_modules/reveal.js/dist/plugin/markdown.js'],
  ['/vendor/notes.js', 'node_modules/reveal.js/dist/plugin/notes.js'],
  ['/vendor/reveal.js', 'node_modules/reveal.js/dist/reveal.js'],
  ['/vendor/reveal.css', 'node_modules/reveal.js/dist/reveal.css'],
  ['/vendor/theme/black.css', 'node_modules/reveal.js/dist/theme/black.css']
]);
const server = createServer(async (req, res) => {
  const route = new URL(req.url, 'http://localhost').pathname;
  const relative = allowed.get(route);
  if (!relative) { res.writeHead(404); res.end('No encontrado'); return; }
  const file = resolve(root, relative);
  // El unico archivo permitido fuera de /pilot es la fuente canonica ../slides.md.
  if (!file.startsWith(root + sep) && file !== resolve(root, '../slides.md')) {
    res.writeHead(403); res.end(); return;
  }
  try {
    const info = await stat(file);
    if (!info.isFile()) throw Error('Not a file');
    const body = await readFile(file);
    res.writeHead(200, { 'Content-Type': mime[extname(file)] ?? 'application/octet-stream',
      'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
    res.end(body);
  } catch {
    res.writeHead(404);
    res.end('Recurso ausente. Ejecuta npm install en slides/pilot.');
  }
});
server.listen(port, '127.0.0.1', () => {
  console.log('Vista 40/60: http://127.0.0.1:' + port + '/');
  console.log('Presentacion completa: http://127.0.0.1:' + port + '/presentation.html');
  console.log('Piloto float anterior: http://127.0.0.1:' + port + '/theory.html');
});
