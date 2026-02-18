const http = require('http');
const fs = require('fs');
const path = require('path');

const root = path.resolve(process.cwd());
const port = Number(process.env.PORT || 4173);

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.map': 'application/json; charset=utf-8'
};

function send(res, statusCode, body, contentType = 'text/plain; charset=utf-8') {
  res.writeHead(statusCode, {
    'Content-Type': contentType,
    'Cache-Control': 'no-store'
  });
  res.end(body);
}

function resolveRequestPath(urlPathname) {
  const safePath = decodeURIComponent(String(urlPathname || '/')).replace(/\\/g, '/');
  const requested = safePath === '/' ? '/index.html' : safePath;
  const normalized = path.normalize(requested).replace(/^\.\.(\/|\\|$)/, '');
  const fullPath = path.resolve(root, `.${normalized.startsWith('/') ? normalized : `/${normalized}`}`);
  if (!fullPath.startsWith(root)) return null;
  return fullPath;
}

function servePath(fullPath, res) {
  fs.stat(fullPath, (statErr, stats) => {
    if (statErr) {
      send(res, 404, 'Not found');
      return;
    }

    if (stats.isDirectory()) {
      const indexPath = path.join(fullPath, 'index.html');
      fs.readFile(indexPath, (indexErr, content) => {
        if (indexErr) {
          send(res, 404, 'Not found');
          return;
        }
        send(res, 200, content, mimeTypes['.html']);
      });
      return;
    }

    fs.readFile(fullPath, (readErr, content) => {
      if (readErr) {
        send(res, 500, 'Internal server error');
        return;
      }
      const ext = path.extname(fullPath).toLowerCase();
      send(res, 200, content, mimeTypes[ext] || 'application/octet-stream');
    });
  });
}

const server = http.createServer((req, res) => {
  const requestUrl = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  const fullPath = resolveRequestPath(requestUrl.pathname);
  if (!fullPath) {
    send(res, 403, 'Forbidden');
    return;
  }
  servePath(fullPath, res);
});

server.listen(port, '127.0.0.1', () => {
  process.stdout.write(`[static-server] Serving ${root} on http://127.0.0.1:${port}\n`);
});

process.on('SIGINT', () => server.close(() => process.exit(0)));
process.on('SIGTERM', () => server.close(() => process.exit(0)));
