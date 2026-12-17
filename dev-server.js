'use strict';

/**
 * Local development server for Aarav's Typing Speed Tester.
 * Serves static frontend assets and executes /api/* Vercel handlers locally,
 * reloading prompts/prompts.js on every API call so prompt edits apply immediately.
 */

const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT_DIR = __dirname;
const PORT = Number(process.env.PORT) || 3000;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon'
};

function loadDotEnv() {
  const envPath = path.join(ROOT_DIR, '.env');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIndex = trimmed.indexOf('=');
    if (eqIndex <= 0) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    let value = trimmed.slice(eqIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!process.env[key]) {
      process.env[key] = value;
    }
  }
}

function reloadFreshHandler(handlerRelativePath) {
  const promptsPath = require.resolve(path.join(ROOT_DIR, 'prompts', 'prompts.js'));
  const geminiPath = require.resolve(path.join(ROOT_DIR, 'api', '_gemini.js'));
  const handlerPath = require.resolve(path.join(ROOT_DIR, handlerRelativePath));

  delete require.cache[promptsPath];
  delete require.cache[geminiPath];
  delete require.cache[handlerPath];

  return require(handlerPath);
}

loadDotEnv();

const server = http.createServer(async (req, res) => {
  const reqUrl = new URL(req.url || '/', `http://localhost:${PORT}`);
  const pathname = decodeURIComponent(reqUrl.pathname);

  if (pathname === '/api/coach') {
    const handler = reloadFreshHandler('api/coach.js');
    return handler(req, res);
  }

  if (pathname === '/api/generate-passage') {
    const handler = reloadFreshHandler('api/generate-passage.js');
    return handler(req, res);
  }

  // Keep server-only directories/files unreachable from the frontend
  if (
    pathname.startsWith('/prompts/') ||
    pathname.startsWith('/api/') ||
    pathname.startsWith('/.env') ||
    pathname.startsWith('/.git') ||
    pathname === '/dev-server.js'
  ) {
    res.statusCode = 404;
    res.end('Not found');
    return;
  }

  const relativePath = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
  const resolvedPath = path.resolve(ROOT_DIR, relativePath);

  if (!resolvedPath.startsWith(ROOT_DIR)) {
    res.statusCode = 403;
    res.end('Forbidden');
    return;
  }

  fs.stat(resolvedPath, (statErr, stats) => {
    if (statErr || !stats.isFile()) {
      res.statusCode = 404;
      res.end('Not found');
      return;
    }

    const ext = path.extname(resolvedPath).toLowerCase();
    res.setHeader('Content-Type', MIME_TYPES[ext] || 'application/octet-stream');
    fs.createReadStream(resolvedPath).pipe(res);
  });
});

server.listen(PORT, () => {
  console.log(`Aarav's Typing Speed Tester local server running at http://localhost:${PORT}`);
});
