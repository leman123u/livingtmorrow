/* Zero-dependency server: serves the prebuilt site in ./dist on http://localhost:3000
   Usage:  node server.js          (or: npm start)
   Change the port:  PORT=4000 node server.js  (Windows: set PORT=4000 && node server.js) */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), 'dist');
const port = Number(process.env.PORT) || 3000;
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.woff': 'font/woff', '.png': 'image/png', '.json': 'application/json', '.ico': 'image/x-icon' };

if (!fs.existsSync(path.join(root, 'index.html'))) {
  console.error('\n  The "dist" folder is missing. Run "npm install" then "npm run build" first (or use "npm run dev").\n');
  process.exit(1);
}

http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (p.endsWith('/')) p += 'index.html';
  const file = path.normalize(path.join(root, p));
  if (!file.startsWith(root)) { res.writeHead(403); return res.end('Forbidden'); }
  fs.readFile(file, (err, data) => {
    if (err) {
      fs.readFile(path.join(root, 'index.html'), (e2, html) => { res.writeHead(e2 ? 404 : 200, { 'Content-Type': types['.html'] }); res.end(e2 ? 'Not found' : html); });
      return;
    }
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' });
    res.end(data);
  });
}).listen(port, () => {
  console.log(`\n  LIVING TOMORROW is running at  http://localhost:${port}\n  Press Ctrl+C to stop.\n`);
});
