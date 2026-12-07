import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const appDir = resolve(fileURLToPath(new URL('..', import.meta.url)));
const root = resolve(appDir, 'dist');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml' };

createServer(async (request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url ?? '/', 'http://localhost').pathname);
    const candidate = resolve(root, `.${pathname}`);
    const safe = candidate === root || candidate.startsWith(`${root}${sep}`);
    const file = safe ? candidate : resolve(root, 'index.html');
    let body;
    try { body = await readFile(file); }
    catch { body = await readFile(resolve(root, 'index.html')); }
    const finalPath = safe ? file : resolve(root, 'index.html');
    response.writeHead(200, { 'content-type': types[extname(finalPath)] ?? 'application/octet-stream', 'cache-control': 'no-store' });
    response.end(body);
  } catch {
    response.writeHead(400);
    response.end('Invalid request');
  }
}).listen(4173, '0.0.0.0', () => process.stdout.write('Local build preview: http://127.0.0.1:4173\n'));
