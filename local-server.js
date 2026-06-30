const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');
const twelvedata = require('./api/twelvedata');
const keyStatus = require('./api/key-status');
const saveKey = require('./api/save-key');
const clearKey = require('./api/clear-key');

const PORT = process.env.PORT || 5177;
const MIME = { '.html': 'text/html', '.css': 'text/css', '.js': 'application/javascript', '.json': 'application/json' };

function makeRes(res) {
  res.status = (code) => { res.statusCode = code; return res; };
  res.json = (obj) => { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(obj)); };
  return res;
}

http.createServer(async (req, res) => {
  const parsed = url.parse(req.url, true);
  req.query = parsed.query;
  res = makeRes(res);
  if (parsed.pathname === '/api/twelvedata') return twelvedata(req, res);
  if (parsed.pathname === '/api/key-status') return keyStatus(req, res);
  if (parsed.pathname === '/api/save-key') return saveKey(req, res);
  if (parsed.pathname === '/api/clear-key') return clearKey(req, res);
  let filePath = parsed.pathname === '/' ? 'public/index.html' : path.join('public', parsed.pathname);
  if (!fs.existsSync(filePath)) filePath = 'public/index.html';
  res.setHeader('Content-Type', MIME[path.extname(filePath)] || 'text/plain');
  fs.createReadStream(filePath).pipe(res);
}).listen(PORT, () => console.log(`QUPOTEX running at http://127.0.0.1:${PORT}`));
