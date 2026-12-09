import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';

const execFileAsync = promisify(execFile);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PUBLIC_DIR = path.join(__dirname, 'public');

const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || '127.0.0.1';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
};

const ALLOWED_EDITIONS = new Set(['2015', '2018', '2021', '2024']);
const ALLOWED_OPT_LEVELS = new Set(['0', '1', '2', '3']);
const ALLOWED_MODES = new Set(['run', 'test']);

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
  });
  res.end(body);
}

async function readJsonBody(req, maxBytes = 200_000) {
  const chunks = [];
  let total = 0;
  for await (const chunk of req) {
    total += chunk.length;
    if (total > maxBytes) {
      throw new Error('Request body too large');
    }
    chunks.push(chunk);
  }
  const raw = Buffer.concat(chunks).toString('utf-8');
  return raw ? JSON.parse(raw) : {};
}

function extractErrorCodes(text) {
  const matches = text.match(/\bE\d{4}\b/g) || [];
  return [...new Set(matches)];
}

async function handleRun(req, res) {
  let body;
  try {
    body = await readJsonBody(req);
  } catch (err) {
    return sendJson(res, 400, { error: err.message });
  }

  const code = typeof body.code === 'string' ? body.code : '';
  const edition = ALLOWED_EDITIONS.has(String(body.edition)) ? String(body.edition) : '2021';
  const optLevel = ALLOWED_OPT_LEVELS.has(String(body.optLevel)) ? String(body.optLevel) : '0';
  const mode = ALLOWED_MODES.has(String(body.mode)) ? String(body.mode) : 'run';
  const denyWarnings = Boolean(body.denyWarnings);

  if (!code.trim()) {
    return sendJson(res, 400, { error: 'Please provide Rust code to compile and run.' });
  }

  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'rust-learn-'));
  const srcPath = path.join(tmpDir, 'main.rs');
  const binPath = path.join(tmpDir, 'main_bin');

  try {
    await fs.writeFile(srcPath, code, 'utf-8');

    const rustcArgs = [
      srcPath,
      '--edition',
      edition,
      '-C',
      `opt-level=${optLevel}`,
      '--color=never',
      '-o',
      binPath,
    ];

    if (mode === 'test') {
      rustcArgs.push('--test');
    }
    if (denyWarnings) {
      rustcArgs.push('-D', 'warnings');
    }

    const displayCommand = [
      'rustc',
      'main.rs',
      `--edition=${edition}`,
      `-C opt-level=${optLevel}`,
      ...(mode === 'test' ? ['--test'] : []),
      ...(denyWarnings ? ['-D warnings'] : []),
      '-o main',
    ].join(' ');

    const compileStart = performance.now();
    let compileStdout = '';
    let compileStderr = '';
    let compileOk = true;

    try {
      const result = await execFileAsync('rustc', rustcArgs, {
        cwd: tmpDir,
        timeout: 10_000,
        maxBuffer: 1024 * 1024,
      });
      compileStdout = result.stdout || '';
      compileStderr = result.stderr || '';
    } catch (err) {
      compileOk = false;
      compileStdout = err.stdout || '';
      compileStderr = err.stderr || err.message || 'Compilation failed';
    }
    const compileMs = Math.round(performance.now() - compileStart);

    if (!compileOk) {
      return sendJson(res, 200, {
        ok: false,
        stage: 'compile',
        command: displayCommand,
        compileMs,
        runMs: 0,
        compileStderr,
        stdout: '',
        stderr: '',
        exitCode: 1,
        errorCodes: extractErrorCodes(compileStderr),
      });
    }

    const runStart = performance.now();
    let stdout = '';
    let stderr = '';
    let exitCode = 0;
    let timedOut = false;

    try {
      const runArgs = mode === 'test' ? ['--nocapture'] : [];
      const result = await execFileAsync(binPath, runArgs, {
        cwd: tmpDir,
        timeout: 5_000,
        maxBuffer: 1024 * 1024,
      });
      stdout = result.stdout || '';
      stderr = result.stderr || '';
    } catch (err) {
      stdout = err.stdout || '';
      stderr = err.stderr || '';
      timedOut = Boolean(err.killed);
      exitCode = typeof err.code === 'number' ? err.code : 1;
      if (timedOut) {
        stderr += '\n[Execution timed out after 5 seconds]';
      }
    }
    const runMs = Math.round(performance.now() - runStart);

    return sendJson(res, 200, {
      ok: exitCode === 0 && !timedOut,
      stage: 'run',
      command: displayCommand,
      compileMs,
      runMs,
      compileStderr,
      stdout,
      stderr,
      exitCode,
      timedOut,
      errorCodes: extractErrorCodes(compileStderr),
    });
  } finally {
    await fs.rm(tmpDir, { recursive: true, force: true }).catch(() => {});
  }
}

async function handleExplain(reqUrl, res) {
  const code = (reqUrl.searchParams.get('code') || '').trim().toUpperCase();
  if (!/^E\d{4}$/.test(code)) {
    return sendJson(res, 400, { error: 'Invalid Rust error code. Expected format like E0382.' });
  }

  try {
    const { stdout } = await execFileAsync('rustc', ['--explain', code], {
      timeout: 5_000,
      maxBuffer: 1024 * 1024,
    });
    return sendJson(res, 200, { code, explanation: stdout });
  } catch (err) {
    return sendJson(res, 404, {
      code,
      error: err.stderr || `Could not find explanation for ${code}`,
    });
  }
}

async function handleInfo(res) {
  try {
    const { stdout } = await execFileAsync('rustc', ['--version'], { timeout: 3_000 });
    return sendJson(res, 200, {
      rustcVersion: stdout.trim(),
      editions: [...ALLOWED_EDITIONS],
      optLevels: [...ALLOWED_OPT_LEVELS],
    });
  } catch {
    return sendJson(res, 500, { error: 'rustc not found in PATH' });
  }
}

async function serveStatic(reqUrl, res) {
  let relPath = decodeURIComponent(reqUrl.pathname);
  if (relPath === '/') relPath = '/index.html';

  const safePath = path.normalize(relPath).replace(/^(\.\.[/\\])+/, '');
  const fullPath = path.join(PUBLIC_DIR, safePath);

  if (!fullPath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  try {
    const data = await fs.readFile(fullPath);
    const ext = path.extname(fullPath);
    res.writeHead(200, {
      'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
    });
    res.end(data);
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not Found');
  }
}

const server = http.createServer(async (req, res) => {
  const reqUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);

  if (req.method === 'GET' && reqUrl.pathname === '/api/info') {
    return handleInfo(res);
  }
  if (req.method === 'GET' && reqUrl.pathname === '/api/explain') {
    return handleExplain(reqUrl, res);
  }
  if (req.method === 'POST' && reqUrl.pathname === '/api/run') {
    return handleRun(req, res);
  }
  if (req.method === 'GET') {
    return serveStatic(reqUrl, res);
  }

  res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Method Not Allowed');
});

server.listen(PORT, HOST, () => {
  console.log(`🦀 Rust Web Server Interactive Guide running at http://${HOST}:${PORT}`);
});
