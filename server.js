const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8088;
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
};

const server = http.createServer((req, res) => {
  let file = req.url === '/' ? 'index.html' : req.url.slice(1);
  file = file.split('?')[0]; // strip query params
  try {
    const data = fs.readFileSync(path.join(__dirname, file));
    const ext = path.extname(file);
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'text/plain' });
    res.end(data);
  } catch (e) {
    res.writeHead(404);
    res.end('Not found');
  }
});

server.listen(PORT, () => {
  console.log('记账本服务已启动: http://localhost:' + PORT);
  // Also print LAN IP for mobile access
  const os = require('os');
  const nets = os.networkInterfaces();
  for (const name of Object.keys(nets)) {
    for (const net of nets[name]) {
      if (net.family === 'IPv4' && !net.internal) {
        console.log('手机访问: http://' + net.address + ':' + PORT);
      }
    }
  }
});
