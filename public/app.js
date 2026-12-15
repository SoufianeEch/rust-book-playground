import { MODULES } from './lessons.js';
import { initCodeEditor } from './editor.js';
import { initAiTutor } from './ai-tutor.js';

const STORAGE_COMPLETED_KEY = 'rust_learn_completed_v2';
const STORAGE_CHALLENGES_KEY = 'rust_learn_challenges_done_v2';
const STORAGE_DRAFTS_KEY = 'rust_learn_drafts_v2';
const STORAGE_LAST_LESSON_KEY = 'rust_learn_last_lesson_v1';
const STORAGE_LESSON_WIDTH_KEY = 'rust_learn_lesson_width_v1';
const STORAGE_CONSOLE_HEIGHT_KEY = 'rust_learn_console_height_v1';
const STORAGE_THEME_KEY = 'rust_learn_theme_v1';

function normalizeChallenges(lesson) {
  if (Array.isArray(lesson.challenges) && lesson.challenges.length > 0) {
    return lesson.challenges;
  }
  return [
    {
      id: 'main',
      title: 'Challenge 1',
      kind: 'Practice',
      mode: lesson.mode || 'run',
      prompt: lesson.challenge?.prompt || '',
      hint: lesson.challenge?.hint || '',
      expectedContains: lesson.challenge?.expectedContains || [],
      starterCode: lesson.starterCode || '',
      solutionCode: lesson.solutionCode || '',
    },
  ];
}

const ALL_LESSONS = MODULES.flatMap((mod) =>
  mod.lessons.map((lesson) => ({
    ...lesson,
    moduleId: mod.id,
    moduleTitle: mod.title,
    challenges: normalizeChallenges(lesson),
  }))
);

let completedLessonIds = new Set(JSON.parse(localStorage.getItem(STORAGE_COMPLETED_KEY) || '[]'));
let completedChallengeKeys = new Set(JSON.parse(localStorage.getItem(STORAGE_CHALLENGES_KEY) || '[]'));
let drafts = JSON.parse(localStorage.getItem(STORAGE_DRAFTS_KEY) || '{}');
let collapsedModules = new Set();
let currentIndex = 0;
let currentChallengeIndex = 0;
let viewingExampleId = null;
let currentTheme = localStorage.getItem(STORAGE_THEME_KEY) || 'dark';
let editorApi = null;
const hasEnvKeyRef = { value: false };
let aiTutorApi = null;

const els = {
  sidebarToggleBtn: document.getElementById('sidebarToggleBtn'),
  sidebarCloseBtn: document.getElementById('sidebarCloseBtn'),
  sidebarBackdrop: document.getElementById('sidebarBackdrop'),
  breadcrumbLesson: document.getElementById('breadcrumbLesson'),
  themeToggleBtn: document.getElementById('themeToggleBtn'),

  lessonPane: document.getElementById('lessonPane'),
  studioPane: document.getElementById('studioPane'),
  splitVertical: document.getElementById('splitVertical'),
  splitHorizontal: document.getElementById('splitHorizontal'),

  curriculumNav: document.getElementById('curriculumNav'),
  progressText: document.getElementById('progressText'),
  progressFill: document.getElementById('progressFill'),
  rustcBadge: document.getElementById('rustcBadge'),
  resetProgressBtn: document.getElementById('resetProgressBtn'),

  lessonModuleTag: document.getElementById('lessonModuleTag'),
  lessonTimeTag: document.getElementById('lessonTimeTag'),
  lessonStatusBadge: document.getElementById('lessonStatusBadge'),
  lessonTitle: document.getElementById('lessonTitle'),
  lessonSummary: document.getElementById('lessonSummary'),
  lessonContent: document.getElementById('lessonContent'),

  challengeCountText: document.getElementById('challengeCountText'),
  challengeStepper: document.getElementById('challengeStepper'),
  challengeStepTitle: document.getElementById('challengeStepTitle'),
  challengeKindTag: document.getElementById('challengeKindTag'),
  challengePrompt: document.getElementById('challengePrompt'),
  challengeResultBadge: document.getElementById('challengeResultBadge'),
  challengeHint: document.getElementById('challengeHint'),
  toggleHintBtn: document.getElementById('toggleHintBtn'),
  loadSolutionBtn: document.getElementById('loadSolutionBtn'),
  resetCodeBtn: document.getElementById('resetCodeBtn'),

  referenceList: document.getElementById('referenceList'),
  prevLessonBtn: document.getElementById('prevLessonBtn'),
  nextLessonBtn: document.getElementById('nextLessonBtn'),

  modePill: document.getElementById('modePill'),
  compilerSettingsBtn: document.getElementById('compilerSettingsBtn'),
  compilerPopover: document.getElementById('compilerPopover'),
  modeSelect: document.getElementById('modeSelect'),
  editionSelect: document.getElementById('editionSelect'),
  optSelect: document.getElementById('optSelect'),
  denyWarningsCheck: document.getElementById('denyWarningsCheck'),
  runBtn: document.getElementById('runBtn'),

  monacoContainer: document.getElementById('monacoContainer'),
  fallbackEditorWrap: document.getElementById('fallbackEditorWrap'),
  codeEditor: document.getElementById('codeEditor'),
  lineNumbers: document.getElementById('lineNumbers'),
  commandPreview: document.getElementById('commandPreview'),

  consolePane: document.getElementById('consolePane'),
  consoleToggleBtn: document.getElementById('consoleToggleBtn'),
  consoleChevronBtn: document.getElementById('consoleChevronBtn'),
  consoleOutput: document.getElementById('consoleOutput'),
  timingInfo: document.getElementById('timingInfo'),
  errorCodesRow: document.getElementById('errorCodesRow'),

  explainModal: document.getElementById('explainModal'),
  explainBackdrop: document.getElementById('explainBackdrop'),
  explainTitle: document.getElementById('explainTitle'),
  explainBody: document.getElementById('explainBody'),
  closeExplainBtn: document.getElementById('closeExplainBtn'),
};

function applyTheme(theme) {
  currentTheme = theme === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', currentTheme);
  localStorage.setItem(STORAGE_THEME_KEY, currentTheme);
  const icon = els.themeToggleBtn.querySelector('i');
  if (icon) {
    icon.className = currentTheme === 'light' ? 'ph ph-moon' : 'ph ph-sun';
  }
  els.themeToggleBtn.title = currentTheme === 'light' ? 'Switch to dark mode' : 'Switch to light mode';
  editorApi?.setTheme(currentTheme);
}

function getChallengeKey(lesson, challenge) {
  return `${lesson.id}::${challenge.id}`;
}

function saveCompleted() {
  localStorage.setItem(STORAGE_COMPLETED_KEY, JSON.stringify([...completedLessonIds]));
  localStorage.setItem(STORAGE_CHALLENGES_KEY, JSON.stringify([...completedChallengeKeys]));
}

function saveDraft(draftKey, code) {
  drafts[draftKey] = code;
  localStorage.setItem(STORAGE_DRAFTS_KEY, JSON.stringify(drafts));
}

function getEditorCode() {
  return editorApi ? editorApi.getValue() : els.codeEditor.value;
}

function setEditorCode(code) {
  if (editorApi) {
    editorApi.setValue(code);
  } else {
    els.codeEditor.value = code;
  }
}

function setSidebarOpen(open) {
  document.body.classList.toggle('sidebar-collapsed', !open);
  els.sidebarToggleBtn.classList.toggle('active', open);
}

function toggleSidebar() {
  const isCollapsed = document.body.classList.contains('sidebar-collapsed');
  setSidebarOpen(isCollapsed);
}

function setPopoverOpen(open) {
  els.compilerPopover.classList.toggle('hidden', !open);
  els.compilerSettingsBtn.classList.toggle('active', open);
  els.compilerSettingsBtn.setAttribute('aria-expanded', String(open));
}

function updateProgressUI() {
  const total = ALL_LESSONS.length;
  const done = completedLessonIds.size;
  els.progressText.textContent = `${done} / ${total}`;
  els.progressFill.style.width = `${Math.round((done / total) * 100)}%`;
}

function renderSidebar() {
  els.curriculumNav.innerHTML = '';
  const currentLesson = ALL_LESSONS[currentIndex];

  for (const mod of MODULES) {
    const group = document.createElement('div');
    group.className = 'module-group';
    if (collapsedModules.has(mod.id)) {
      group.classList.add('collapsed');
    }

    const toggle = document.createElement('button');
    toggle.className = 'module-toggle';
    toggle.innerHTML = `<span>${mod.title}</span><i class="ph ph-caret-down"></i>`;
    toggle.addEventListener('click', () => {
      if (collapsedModules.has(mod.id)) {
        collapsedModules.delete(mod.id);
      } else {
        collapsedModules.add(mod.id);
      }
      group.classList.toggle('collapsed');
    });
    group.appendChild(toggle);

    const list = document.createElement('div');
    list.className = 'module-lessons';

    for (const lesson of mod.lessons) {
      const btn = document.createElement('button');
      btn.className = 'lesson-nav-item';
      if (lesson.id === currentLesson.id) btn.classList.add('active');

      const label = document.createElement('span');
      label.textContent = lesson.title;
      btn.appendChild(label);

      if (completedLessonIds.has(lesson.id)) {
        const icon = document.createElement('i');
        icon.className = 'ph ph-check-circle lesson-check';
        btn.appendChild(icon);
      }

      btn.addEventListener('click', () => {
        const idx = ALL_LESSONS.findIndex((l) => l.id === lesson.id);
        if (idx !== -1) {
          loadLesson(idx);
          setSidebarOpen(false);
        }
      });

      list.appendChild(btn);
    }

    group.appendChild(list);
    els.curriculumNav.appendChild(group);
  }
}

function updateCommandPreview() {
  const edition = els.editionSelect.value;
  const opt = els.optSelect.value;
  const mode = els.modeSelect.value;
  const deny = els.denyWarningsCheck.checked;

  if (viewingExampleId) {
    els.modePill.textContent = 'example';
  } else {
    els.modePill.textContent = mode === 'test' ? 'rustc --test' : `ed. ${edition}`;
  }

  const parts = ['rustc', 'main.rs', `--edition=${edition}`, `-C opt-level=${opt}`];
  if (mode === 'test') parts.push('--test');
  if (deny) parts.push('-D warnings');
  parts.push('-o main');
  els.commandPreview.textContent = parts.join(' ');
}

function renderChallengeUI() {
  const lesson = ALL_LESSONS[currentIndex];
  const challenges = lesson.challenges;
  const activeChallenge = challenges[currentChallengeIndex];

  const passedCount = challenges.filter((ch) =>
    completedChallengeKeys.has(getChallengeKey(lesson, ch))
  ).length;
  els.challengeCountText.textContent = `${passedCount} / ${challenges.length}`;

  els.challengeStepper.innerHTML = '';
  challenges.forEach((ch, idx) => {
    const key = getChallengeKey(lesson, ch);
    const done = completedChallengeKeys.has(key);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'challenge-step-btn';
    if (!viewingExampleId && idx === currentChallengeIndex) {
      btn.classList.add('active');
    }
    const iconHtml = done
      ? '<i class="ph ph-check-circle step-done"></i>'
      : `<i class="ph ph-number-circle-${idx + 1}"></i>`;
    btn.innerHTML = `${iconHtml}<span>${ch.shortLabel || `Step ${idx + 1}`}</span>`;
    btn.addEventListener('click', () => {
      loadChallenge(idx);
    });
    els.challengeStepper.appendChild(btn);
  });

  els.challengeStepTitle.textContent = activeChallenge.title;
  els.challengeKindTag.textContent = activeChallenge.kind || 'Practice';
  els.challengeKindTag.className = /http|server/i.test(activeChallenge.kind || '')
    ? 'challenge-kind-tag server'
    : 'challenge-kind-tag';

  els.challengePrompt.textContent = activeChallenge.prompt;
  els.challengeHint.textContent = activeChallenge.hint;
  els.challengeHint.classList.add('hidden');
  els.toggleHintBtn.querySelector('span').textContent = 'Hint';

  const isChDone = completedChallengeKeys.has(getChallengeKey(lesson, activeChallenge));
  if (viewingExampleId) {
    els.challengeResultBadge.className = 'result-pill';
    els.challengeResultBadge.textContent = 'Viewing example';
  } else {
    els.challengeResultBadge.className = isChDone ? 'result-pill pass' : 'result-pill';
    els.challengeResultBadge.textContent = isChDone ? 'Passed' : 'Pending';
  }
}

function loadChallenge(challengeIdx) {
  const lesson = ALL_LESSONS[currentIndex];
  currentChallengeIndex = Math.max(0, Math.min(challengeIdx, lesson.challenges.length - 1));
  viewingExampleId = null;

  const ch = lesson.challenges[currentChallengeIndex];
  const key = getChallengeKey(lesson, ch);

  els.modeSelect.value = ch.mode || lesson.mode || 'run';
  setEditorCode(drafts[key] ?? ch.starterCode);
  updateCommandPreview();
  renderChallengeUI();
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

const RUST_TOKEN_RE =
  /(\/\/[^\n]*|r#"(?:[\s\S]*?)"#|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])'|\b(?:fn|let|mut|const|struct|enum|impl|trait|for|in|if|else|match|loop|while|break|return|use|pub|type|move|where|as|dyn|self|Self|true|false)\b|\b(?:i8|i16|i32|i64|u8|u16|u32|u64|usize|isize|f32|f64|bool|char|str|String|Vec|HashMap|Option|Some|None|Result|Ok|Err|Box|Arc|Mutex|TcpListener|TcpStream|BufReader|Drop)\b|\b[a-z_][a-z0-9_]*!|\#\[[^\]]+\]|\b\d[\d_]*(?:\.\d+)?\b)/g;

function highlightRustCode(raw) {
  let out = '';
  let lastIndex = 0;
  RUST_TOKEN_RE.lastIndex = 0;
  let match;
  while ((match = RUST_TOKEN_RE.exec(raw)) !== null) {
    if (match.index > lastIndex) {
      out += escapeHtml(raw.slice(lastIndex, match.index));
    }
    const tok = match[0];
    let cls = 'tok-kw';
    if (tok.startsWith('//')) cls = 'tok-comment';
    else if (tok.startsWith('"') || tok.startsWith("'") || tok.startsWith('r#"')) cls = 'tok-str';
    else if (tok.startsWith('#[') || tok.endsWith('!')) cls = 'tok-macro';
    else if (/^\d/.test(tok)) cls = 'tok-num';
    else if (/^(?:[A-Z]|i8|i16|i32|i64|u8|u16|u32|u64|usize|isize|f32|f64|bool|char|str)$/.test(tok)) cls = 'tok-type';
    out += `<span class="${cls}">${escapeHtml(tok)}</span>`;
    lastIndex = RUST_TOKEN_RE.lastIndex;
  }
  if (lastIndex < raw.length) {
    out += escapeHtml(raw.slice(lastIndex));
  }
  return out;
}

function highlightLessonCodeBlocks() {
  const blocks = els.lessonContent.querySelectorAll('pre code');
  blocks.forEach((codeEl) => {
    if (codeEl.classList.contains('no-highlight')) return;
    const raw = codeEl.textContent || '';
    if (!raw.trim()) return;
    codeEl.innerHTML = highlightRustCode(raw);
  });
}

function wireLessonExamples(lesson) {
  const buttons = els.lessonContent.querySelectorAll('[data-example-id]');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const exId = btn.getAttribute('data-example-id');
      const example = (lesson.examples || []).find((e) => e.id === exId);
      if (!example) return;
      viewingExampleId = exId;
      els.modeSelect.value = example.mode || 'run';
      setEditorCode(example.code);
      updateCommandPreview();
      renderChallengeUI();
    });
  });
}

function loadLesson(index) {
  currentIndex = Math.max(0, Math.min(index, ALL_LESSONS.length - 1));
  const lesson = ALL_LESSONS[currentIndex];
  localStorage.setItem(STORAGE_LAST_LESSON_KEY, lesson.id);

  els.breadcrumbLesson.textContent = lesson.title;
  els.lessonModuleTag.textContent = lesson.moduleTitle;
  els.lessonTimeTag.textContent = `${lesson.estimatedMinutes} min`;
  els.lessonTitle.textContent = lesson.title;
  els.lessonSummary.textContent = lesson.summary;
  els.lessonContent.innerHTML = lesson.contentHtml;
  highlightLessonCodeBlocks();
  wireLessonExamples(lesson);

  const isLessonDone = completedLessonIds.has(lesson.id);
  els.lessonStatusBadge.classList.toggle('hidden', !isLessonDone);

  els.referenceList.innerHTML = '';
  for (const ref of lesson.references) {
    const a = document.createElement('a');
    a.href = ref.url;
    a.target = '_blank';
    a.rel = 'noreferrer';
    a.innerHTML = `<i class="ph ph-arrow-up-right"></i><span>${ref.label}</span>`;
    els.referenceList.appendChild(a);
  }

  // Default to first unfinished challenge in this lesson, or challenge 0 if all done
  const firstPending = lesson.challenges.findIndex(
    (ch) => !completedChallengeKeys.has(getChallengeKey(lesson, ch))
  );
  loadChallenge(firstPending === -1 ? 0 : firstPending);

  els.prevLessonBtn.disabled = currentIndex === 0;
  els.nextLessonBtn.disabled = currentIndex === ALL_LESSONS.length - 1;

  els.consoleOutput.className = 'console-output';
  els.consoleOutput.textContent = 'Press Ctrl+Enter or click Run to compile with rustc.';
  els.timingInfo.textContent = '';
  els.errorCodesRow.innerHTML = '';

  renderSidebar();
  updateProgressUI();

  els.lessonPane.scrollTop = 0;
}

async function openExplainModal(code) {
  els.explainTitle.textContent = `rustc --explain ${code}`;
  els.explainBody.textContent = `Loading explanation for ${code}...`;
  els.explainModal.classList.remove('hidden');

  try {
    const res = await fetch(`/api/explain?code=${encodeURIComponent(code)}`);
    const data = await res.json();
    els.explainBody.textContent = res.ok ? data.explanation : (data.error || 'Not found.');
  } catch (err) {
    els.explainBody.textContent = `Failed to query rustc --explain: ${err.message}`;
  }
}

function closeExplainModal() {
  els.explainModal.classList.add('hidden');
}

function renderErrorCodes(codes) {
  els.errorCodesRow.innerHTML = '';
  if (!codes || codes.length === 0) return;

  for (const code of codes) {
    const btn = document.createElement('button');
    btn.className = 'error-code-btn';
    btn.textContent = `Explain ${code}`;
    btn.addEventListener('click', () => openExplainModal(code));
    els.errorCodesRow.appendChild(btn);
  }
}

async function runCode() {
  const lesson = ALL_LESSONS[currentIndex];
  const activeChallenge = lesson.challenges[currentChallengeIndex];
  const code = getEditorCode();

  if (!viewingExampleId) {
    saveDraft(getChallengeKey(lesson, activeChallenge), code);
  }

  els.consolePane.classList.remove('collapsed');

  els.runBtn.disabled = true;
  els.runBtn.innerHTML = '<i class="ph ph-circle-notch"></i><span>Running</span>';
  els.consoleOutput.className = 'console-output';
  els.consoleOutput.textContent = 'Compiling with rustc...';
  els.timingInfo.textContent = '';
  els.errorCodesRow.innerHTML = '';

  try {
    const res = await fetch('/api/run', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        code,
        edition: els.editionSelect.value,
        optLevel: els.optSelect.value,
        mode: els.modeSelect.value,
        denyWarnings: els.denyWarningsCheck.checked,
      }),
    });

    const data = await res.json();
    if (!res.ok) {
      els.consoleOutput.className = 'console-output error';
      els.consoleOutput.textContent = data.error || 'Server error';
      return;
    }

    els.commandPreview.textContent = data.command;
    els.timingInfo.textContent = `${data.compileMs}ms compile · ${data.runMs}ms run`;
    renderErrorCodes(data.errorCodes);

    if (data.stage === 'compile') {
      els.consoleOutput.className = 'console-output error';
      els.consoleOutput.textContent = data.compileStderr || 'Compilation failed.';
      if (!viewingExampleId) {
        els.challengeResultBadge.className = 'result-pill fail';
        els.challengeResultBadge.textContent = 'Compile error';
      }
      return;
    }

    const parts = [];
    if (data.compileStderr && data.compileStderr.trim()) {
      parts.push(`${data.compileStderr.trim()}\n`);
    }
    if (data.stdout) {
      parts.push(data.stdout);
    }
    if (data.stderr) {
      parts.push(data.stderr);
    }
    if (parts.length === 0) {
      parts.push('(No output)');
    }

    els.consoleOutput.className = data.ok ? 'console-output success' : 'console-output error';
    els.consoleOutput.textContent = parts.join('\n');

    if (viewingExampleId) {
      els.challengeResultBadge.className = data.ok ? 'result-pill pass' : 'result-pill fail';
      els.challengeResultBadge.textContent = data.ok ? 'Example ran' : `Exit ${data.exitCode}`;
      return;
    }

    const expected = activeChallenge.expectedContains || [];
    const combinedOutput = `${data.stdout || ''}\n${data.stderr || ''}`;
    const missing = expected.filter((needle) => !combinedOutput.includes(needle));

    if (data.ok && missing.length === 0) {
      const chKey = getChallengeKey(lesson, activeChallenge);
      completedChallengeKeys.add(chKey);

      const allPassed = lesson.challenges.every((ch) =>
        completedChallengeKeys.has(getChallengeKey(lesson, ch))
      );
      if (allPassed) {
        completedLessonIds.add(lesson.id);
        els.lessonStatusBadge.classList.remove('hidden');
      }

      saveCompleted();
      renderChallengeUI();
      els.challengeResultBadge.className = 'result-pill pass';
      const hasNextStep = currentChallengeIndex < lesson.challenges.length - 1;
      els.challengeResultBadge.textContent = hasNextStep
        ? `Passed (Try Step ${currentChallengeIndex + 2})`
        : 'Passed';
      renderSidebar();
      updateProgressUI();
    } else if (!data.ok) {
      els.challengeResultBadge.className = 'result-pill fail';
      els.challengeResultBadge.textContent = `Exit ${data.exitCode}`;
    } else {
      els.challengeResultBadge.className = 'result-pill fail';
      els.challengeResultBadge.textContent = 'Output does not match yet';
    }
  } catch (err) {
    els.consoleOutput.className = 'console-output error';
    els.consoleOutput.textContent = `Network error: ${err.message}`;
  } finally {
    els.runBtn.disabled = false;
    els.runBtn.innerHTML = '<i class="ph ph-play"></i><span>Run</span><kbd>⌃↵</kbd>';
  }
}

async function fetchInfo() {
  try {
    const res = await fetch('/api/info');
    if (!res.ok) return;
    const data = await res.json();
    if (data.rustcVersion) {
      els.rustcBadge.textContent = data.rustcVersion;
    }
    hasEnvKeyRef.value = Boolean(data.hasEnvGroqKey);
    aiTutorApi?.updateKeyStatus();
  } catch {
    els.rustcBadge.textContent = 'rustc offline';
  }
}

/* ==================== Resizable Split Panes ==================== */
function initSplitResizers() {
  const savedLessonWidth = localStorage.getItem(STORAGE_LESSON_WIDTH_KEY);
  if (savedLessonWidth) {
    document.documentElement.style.setProperty('--lesson-width', savedLessonWidth);
  }
  const savedConsoleHeight = localStorage.getItem(STORAGE_CONSOLE_HEIGHT_KEY);
  if (savedConsoleHeight) {
    document.documentElement.style.setProperty('--console-height', savedConsoleHeight);
  }

  els.splitVertical.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    els.splitVertical.classList.add('dragging');
    document.body.classList.add('is-resizing');
    els.splitVertical.setPointerCapture(e.pointerId);

    const onMove = (ev) => {
      const totalWidth = window.innerWidth;
      const pct = Math.max(24, Math.min(72, (ev.clientX / totalWidth) * 100));
      const val = `${pct.toFixed(2)}%`;
      document.documentElement.style.setProperty('--lesson-width', val);
      localStorage.setItem(STORAGE_LESSON_WIDTH_KEY, val);
      editorApi?.layout();
    };

    const onUp = () => {
      els.splitVertical.classList.remove('dragging');
      document.body.classList.remove('is-resizing');
      els.splitVertical.removeEventListener('pointermove', onMove);
      els.splitVertical.removeEventListener('pointerup', onUp);
      els.splitVertical.removeEventListener('pointercancel', onUp);
    };

    els.splitVertical.addEventListener('pointermove', onMove);
    els.splitVertical.addEventListener('pointerup', onUp);
    els.splitVertical.addEventListener('pointercancel', onUp);
  });

  els.splitVertical.addEventListener('dblclick', () => {
    document.documentElement.style.setProperty('--lesson-width', '48%');
    localStorage.removeItem(STORAGE_LESSON_WIDTH_KEY);
    editorApi?.layout();
  });

  els.splitHorizontal.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    els.consolePane.classList.remove('collapsed');
    els.splitHorizontal.classList.add('dragging');
    document.body.classList.add('is-resizing-h');
    els.splitHorizontal.setPointerCapture(e.pointerId);

    const studioRect = els.studioPane.getBoundingClientRect();

    const onMove = (ev) => {
      const maxH = Math.max(180, studioRect.height - 160);
      const nextH = Math.max(80, Math.min(maxH, studioRect.bottom - ev.clientY));
      const val = `${Math.round(nextH)}px`;
      document.documentElement.style.setProperty('--console-height', val);
      localStorage.setItem(STORAGE_CONSOLE_HEIGHT_KEY, val);
      editorApi?.layout();
    };

    const onUp = () => {
      els.splitHorizontal.classList.remove('dragging');
      document.body.classList.remove('is-resizing-h');
      els.splitHorizontal.removeEventListener('pointermove', onMove);
      els.splitHorizontal.removeEventListener('pointerup', onUp);
      els.splitHorizontal.removeEventListener('pointercancel', onUp);
    };

    els.splitHorizontal.addEventListener('pointermove', onMove);
    els.splitHorizontal.addEventListener('pointerup', onUp);
    els.splitHorizontal.addEventListener('pointercancel', onUp);
  });

  els.splitHorizontal.addEventListener('dblclick', () => {
    els.consolePane.classList.remove('collapsed');
    document.documentElement.style.setProperty('--console-height', '220px');
    localStorage.removeItem(STORAGE_CONSOLE_HEIGHT_KEY);
    editorApi?.layout();
  });
}

// Theme, Sidebar & Popover Events
els.themeToggleBtn.addEventListener('click', () => {
  applyTheme(currentTheme === 'light' ? 'dark' : 'light');
});

els.sidebarToggleBtn.addEventListener('click', toggleSidebar);
els.sidebarCloseBtn.addEventListener('click', () => setSidebarOpen(false));
els.sidebarBackdrop.addEventListener('click', () => setSidebarOpen(false));

els.compilerSettingsBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  const isHidden = els.compilerPopover.classList.contains('hidden');
  setPopoverOpen(isHidden);
});

document.addEventListener('click', (e) => {
  if (!els.compilerPopover.contains(e.target) && !els.compilerSettingsBtn.contains(e.target)) {
    setPopoverOpen(false);
  }
});

// Console Toggle
const toggleConsole = () => {
  els.consolePane.classList.toggle('collapsed');
  setTimeout(() => editorApi?.layout(), 50);
};
els.consoleToggleBtn.addEventListener('click', toggleConsole);
els.consoleChevronBtn.addEventListener('click', toggleConsole);

// Compiler Events
els.runBtn.addEventListener('click', runCode);
els.modeSelect.addEventListener('change', updateCommandPreview);
els.editionSelect.addEventListener('change', updateCommandPreview);
els.optSelect.addEventListener('change', updateCommandPreview);
els.denyWarningsCheck.addEventListener('change', updateCommandPreview);

// Challenge & Navigation Events
els.toggleHintBtn.addEventListener('click', () => {
  const hidden = els.challengeHint.classList.toggle('hidden');
  els.toggleHintBtn.querySelector('span').textContent = hidden ? 'Hint' : 'Hide hint';
});

els.loadSolutionBtn.addEventListener('click', () => {
  const lesson = ALL_LESSONS[currentIndex];
  const ch = lesson.challenges[currentChallengeIndex];
  viewingExampleId = null;
  els.modeSelect.value = ch.mode || lesson.mode || 'run';
  setEditorCode(ch.solutionCode);
  saveDraft(getChallengeKey(lesson, ch), ch.solutionCode);
  updateCommandPreview();
  renderChallengeUI();
});

els.resetCodeBtn.addEventListener('click', () => {
  const lesson = ALL_LESSONS[currentIndex];
  const ch = lesson.challenges[currentChallengeIndex];
  viewingExampleId = null;
  els.modeSelect.value = ch.mode || lesson.mode || 'run';
  setEditorCode(ch.starterCode);
  saveDraft(getChallengeKey(lesson, ch), ch.starterCode);
  updateCommandPreview();
  renderChallengeUI();
});

els.prevLessonBtn.addEventListener('click', () => loadLesson(currentIndex - 1));
els.nextLessonBtn.addEventListener('click', () => loadLesson(currentIndex + 1));

els.resetProgressBtn.addEventListener('click', () => {
  completedLessonIds.clear();
  completedChallengeKeys.clear();
  drafts = {};
  localStorage.removeItem(STORAGE_COMPLETED_KEY);
  localStorage.removeItem(STORAGE_CHALLENGES_KEY);
  localStorage.removeItem(STORAGE_DRAFTS_KEY);
  loadLesson(0);
});

// Modal & Keyboard Shortcuts
els.closeExplainBtn.addEventListener('click', closeExplainModal);
els.explainBackdrop.addEventListener('click', closeExplainModal);

document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b') {
    e.preventDefault();
    toggleSidebar();
  } else if (e.key === 'Escape') {
    closeExplainModal();
    setPopoverOpen(false);
    setSidebarOpen(false);
    aiTutorApi?.closePanel();
  }
});

// Initialize App & Monaco Editor
async function bootstrap() {
  applyTheme(currentTheme);
  initSplitResizers();
  aiTutorApi = initAiTutor({
    getCurrentLessonTitle: () => ALL_LESSONS[currentIndex]?.title || '',
    hasEnvKeyRef,
  });
  fetchInfo();

  const savedId = localStorage.getItem(STORAGE_LAST_LESSON_KEY);
  const initialIdx = Math.max(0, ALL_LESSONS.findIndex((l) => l.id === savedId));
  loadLesson(initialIdx);

  const activeLesson = ALL_LESSONS[currentIndex];
  const activeCh = activeLesson.challenges[currentChallengeIndex];
  const initialCode = drafts[getChallengeKey(activeLesson, activeCh)] ?? activeCh.starterCode;

  editorApi = await initCodeEditor({
    container: els.monacoContainer,
    fallbackWrap: els.fallbackEditorWrap,
    textarea: els.codeEditor,
    lineNumbers: els.lineNumbers,
    initialValue: initialCode,
    initialTheme: currentTheme,
    onChange: (val) => {
      if (viewingExampleId) return;
      const lesson = ALL_LESSONS[currentIndex];
      const ch = lesson.challenges[currentChallengeIndex];
      saveDraft(getChallengeKey(lesson, ch), val);
    },
    onRun: runCode,
  });

  const curLesson = ALL_LESSONS[currentIndex];
  const curCh = curLesson.challenges[currentChallengeIndex];
  if (!viewingExampleId) {
    editorApi.setValue(drafts[getChallengeKey(curLesson, curCh)] ?? curCh.starterCode);
  }
}

bootstrap();
