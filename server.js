// Standalone local server: serves tracker.html and saves data to data/progress.json.
// No dependencies. Run: node server.js  ->  http://localhost:4000
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 4000;
const ROOT = __dirname;
const DATA_DIR = path.join(ROOT, 'data');
const DATA_FILE = path.join(DATA_DIR, 'progress.json');
const BACKUP_DIR = path.join(DATA_DIR, 'backups');
fs.mkdirSync(BACKUP_DIR, { recursive: true });

function send(res, code, body, type) {
  res.writeHead(code, { 'Content-Type': type || 'application/json', 'Cache-Control': 'no-store' });
  res.end(body);
}

http.createServer((req, res) => {
  const url = req.url.split('?')[0];
  if (url === '/api/data' && req.method === 'GET') {
    if (!fs.existsSync(DATA_FILE)) return send(res, 200, 'null');
    return send(res, 200, fs.readFileSync(DATA_FILE));
  }
  if (url === '/api/data' && req.method === 'PUT') {
    let body = '';
    req.on('data', (c) => { body += c; if (body.length > 5e6) req.destroy(); });
    req.on('end', () => {
      try {
        JSON.parse(body);
        const tmp = DATA_FILE + '.tmp';
        fs.writeFileSync(tmp, body);
        fs.renameSync(tmp, DATA_FILE);
        const day = new Date().toISOString().slice(0, 10);
        fs.copyFileSync(DATA_FILE, path.join(BACKUP_DIR, `progress-${day}.json`));
        send(res, 200, '{"ok":true}');
      } catch (e) { send(res, 400, '{"ok":false}'); }
    });
    return;
  }
  if (url === '/' || url === '/tracker.html') {
    return send(res, 200, fs.readFileSync(path.join(ROOT, 'tracker.html')), 'text/html; charset=utf-8');
  }
  if (url === '/config.js' && fs.existsSync(path.join(ROOT, 'config.js'))) {
    return send(res, 200, fs.readFileSync(path.join(ROOT, 'config.js')), 'application/javascript');
  }
  send(res, 404, '{"error":"not found"}');
}).listen(PORT, '127.0.0.1', () => console.log(`Career Sprint running at http://localhost:${PORT}`));
