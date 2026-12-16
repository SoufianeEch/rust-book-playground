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
  const binName = process.platform === 'win32' ? 'main_bin.exe' : 'main_bin';
  const binPath = path.join(tmpDir, binName);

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
      // Spawn failures (e.g. binary rotated/locked/not found) have no stdout/stderr,
      // so surface the system error instead of showing a silent "(No output)".
      if (!stdout && !stderr && err.message) {
        stderr = err.message;
      }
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
      hasEnvGroqKey: Boolean(process.env.GROQ_API_KEY),
    });
  } catch {
    return sendJson(res, 500, { error: 'rustc not found in PATH' });
  }
}

async function handleGroqModels(req, res) {
  let body;
  try {
    body = await readJsonBody(req);
  } catch (err) {
    return sendJson(res, 400, { error: err.message });
  }

  const apiKey = (typeof body.apiKey === 'string' && body.apiKey.trim()) || process.env.GROQ_API_KEY || '';
  if (!apiKey) {
    return sendJson(res, 401, { error: 'Missing Groq API key.' });
  }

  try {
    const groqRes = await fetch('https://api.groq.com/openai/v1/models', {
      headers: { Authorization: `Bearer ${apiKey}` },
    });
    const data = await groqRes.json();
    if (!groqRes.ok) {
      return sendJson(res, groqRes.status, {
        error: data?.error?.message || `Groq API error (${groqRes.status})`,
      });
    }

    const excluded = /whisper|tts|playai|guard|prompt-guard|safeguard|orpheus/i;
    const models = (data?.data || [])
      .map((m) => m.id)
      .filter((id) => typeof id === 'string' && !excluded.test(id))
      .sort();

    return sendJson(res, 200, { models });
  } catch (err) {
    return sendJson(res, 502, { error: `Failed to fetch Groq models: ${err.message}` });
  }
}

async function handleAskAI(req, res) {
  let body;
  try {
    body = await readJsonBody(req);
  } catch (err) {
    return sendJson(res, 400, { error: err.message });
  }

  const apiKey = (typeof body.apiKey === 'string' && body.apiKey.trim()) || process.env.GROQ_API_KEY || '';
  if (!apiKey) {
    return sendJson(res, 401, {
      error: 'Missing Groq API key. Add your key in the AI panel or set GROQ_API_KEY in your environment.',
    });
  }

  const selectedText = typeof body.selectedText === 'string' ? body.selectedText.trim() : '';
  const question = typeof body.question === 'string' ? body.question.trim() : '';
  const lessonTitle = typeof body.lessonTitle === 'string' ? body.lessonTitle.trim() : '';
  const model = typeof body.model === 'string' && body.model.trim()
    ? body.model.trim()
    : 'llama-3.3-70b-versatile';

  if (!selectedText && !question) {
    return sendJson(res, 400, { error: 'Highlight some text or enter a question.' });
  }

  const systemPrompt = [
    'You are a patient, clear Rust & web server tutor embedded inside an interactive Rust learning guide.',
    'Explain concepts step by step for a complete beginner learning Rust from scratch to build a web server.',
    'Keep answers clear and direct (2-5 sentences or a brief bullet list + tiny Rust snippet if helpful) so the learner can quickly continue their lesson.',
    'Write in natural human prose. Never use em-dashes or " -- " between phrases.',
    'Use plain markdown (`inline code`, ```rust blocks, **bold**).',
  ].join(' ');

  const userPromptParts = [];
  if (lessonTitle) userPromptParts.push(`Current lesson: ${lessonTitle}`);
  if (selectedText) userPromptParts.push(`Highlighted text:\n"""\n${selectedText.slice(0, 1500)}\n"""`);
  userPromptParts.push(`Question: ${question || 'Explain this clearly and briefly.'}`);

  try {
    const groqRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.3,
        max_tokens: 550,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPromptParts.join('\n\n') },
        ],
      }),
    });

    const data = await groqRes.json();
    if (!groqRes.ok) {
      const msg = data?.error?.message || `Groq API error (${groqRes.status})`;
      return sendJson(res, groqRes.status, { error: msg });
    }

    const answer = data?.choices?.[0]?.message?.content?.trim() || 'No response returned.';
    return sendJson(res, 200, { answer, model });
  } catch (err) {
    return sendJson(res, 502, { error: `Failed to reach Groq API: ${err.message}` });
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
  if (req.method === 'POST' && reqUrl.pathname === '/api/ask') {
    return handleAskAI(req, res);
  }
  if (req.method === 'POST' && reqUrl.pathname === '/api/groq-models') {
    return handleGroqModels(req, res);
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
