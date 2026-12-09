import { MODULES } from './lessons.js';
import { initCodeEditor } from './editor.js';
import { initAiTutor } from './ai-tutor.js';

const STORAGE_COMPLETED_KEY = 'rust_learn_completed_v1';
const STORAGE_DRAFTS_KEY = 'rust_learn_drafts_v1';
const STORAGE_LAST_LESSON_KEY = 'rust_learn_last_lesson_v1';
const STORAGE_LESSON_WIDTH_KEY = 'rust_learn_lesson_width_v1';
const STORAGE_CONSOLE_HEIGHT_KEY = 'rust_learn_console_height_v1';

const ALL_LESSONS = MODULES.flatMap((mod) =>
  mod.lessons.map((lesson) => ({ ...lesson, moduleId: mod.id, moduleTitle: mod.title }))
);

let completedIds = new Set(JSON.parse(localStorage.getItem(STORAGE_COMPLETED_KEY) || '[]'));
let drafts = JSON.parse(localStorage.getItem(STORAGE_DRAFTS_KEY) || '{}');
let collapsedModules = new Set();
let currentIndex = 0;
let editorApi = null;
const hasEnvKeyRef = { value: false };
let aiTutorApi = null;

const els = {
  sidebarToggleBtn: document.getElementById('sidebarToggleBtn'),
  sidebarCloseBtn: document.getElementById('sidebarCloseBtn'),
  sidebarBackdrop: document.getElementById('sidebarBackdrop'),
  breadcrumbLesson: document.getElementById('breadcrumbLesson'),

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

function saveCompleted() {
  localStorage.setItem(STORAGE_COMPLETED_KEY, JSON.stringify([...completedIds]));
}

function saveDraft(lessonId, code) {
  drafts[lessonId] = code;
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
  const done = completedIds.size;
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

      if (completedIds.has(lesson.id)) {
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

  els.modePill.textContent = mode === 'test' ? 'rustc --test' : `ed. ${edition}`;

  const parts = ['rustc', 'main.rs', `--edition=${edition}`, `-C opt-level=${opt}`];
  if (mode === 'test') parts.push('--test');
  if (deny) parts.push('-D warnings');
  parts.push('-o main');
  els.commandPreview.textContent = parts.join(' ');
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

  const isDone = completedIds.has(lesson.id);
  els.lessonStatusBadge.classList.toggle('hidden', !isDone);

  els.challengePrompt.textContent = lesson.challenge.prompt;
  els.challengeHint.textContent = lesson.challenge.hint;
  els.challengeHint.classList.add('hidden');
  els.toggleHintBtn.querySelector('span').textContent = 'Hint';

  els.challengeResultBadge.className = isDone ? 'result-pill pass' : 'result-pill';
  els.challengeResultBadge.textContent = isDone ? 'Passed' : 'Pending';

  els.referenceList.innerHTML = '';
  for (const ref of lesson.references) {
    const a = document.createElement('a');
    a.href = ref.url;
    a.target = '_blank';
    a.rel = 'noreferrer';
    a.innerHTML = `<i class="ph ph-arrow-up-right"></i><span>${ref.label}</span>`;
    els.referenceList.appendChild(a);
  }

  els.modeSelect.value = lesson.mode || 'run';
  setEditorCode(drafts[lesson.id] ?? lesson.starterCode);
  updateCommandPreview();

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
  const code = getEditorCode();
  saveDraft(lesson.id, code);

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
      els.challengeResultBadge.className = 'result-pill fail';
      els.challengeResultBadge.textContent = 'Compile error';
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

    const expected = lesson.challenge.expectedContains || [];
    const combinedOutput = `${data.stdout || ''}\n${data.stderr || ''}`;
    const missing = expected.filter((needle) => !combinedOutput.includes(needle));

    if (data.ok && missing.length === 0) {
      completedIds.add(lesson.id);
      saveCompleted();
      els.challengeResultBadge.className = 'result-pill pass';
      els.challengeResultBadge.textContent = 'Passed';
      els.lessonStatusBadge.classList.remove('hidden');
      renderSidebar();
      updateProgressUI();
    } else if (!data.ok) {
      els.challengeResultBadge.className = 'result-pill fail';
      els.challengeResultBadge.textContent = `Exit ${data.exitCode}`;
    } else {
      els.challengeResultBadge.className = 'result-pill fail';
      els.challengeResultBadge.textContent = 'Not matching yet';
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

  // Vertical resizer (Lesson <-> Studio)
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

  // Horizontal resizer (Editor <-> Console)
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

// Sidebar & Popover Events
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
  setEditorCode(lesson.solutionCode);
  saveDraft(lesson.id, lesson.solutionCode);
});

els.resetCodeBtn.addEventListener('click', () => {
  const lesson = ALL_LESSONS[currentIndex];
  setEditorCode(lesson.starterCode);
  saveDraft(lesson.id, lesson.starterCode);
});

els.prevLessonBtn.addEventListener('click', () => loadLesson(currentIndex - 1));
els.nextLessonBtn.addEventListener('click', () => loadLesson(currentIndex + 1));

els.resetProgressBtn.addEventListener('click', () => {
  completedIds.clear();
  drafts = {};
  localStorage.removeItem(STORAGE_COMPLETED_KEY);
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
  initSplitResizers();
  aiTutorApi = initAiTutor({
    getCurrentLessonTitle: () => ALL_LESSONS[currentIndex]?.title || '',
    hasEnvKeyRef,
  });
  fetchInfo();

  const savedId = localStorage.getItem(STORAGE_LAST_LESSON_KEY);
  const initialIdx = Math.max(0, ALL_LESSONS.findIndex((l) => l.id === savedId));
  const initialLesson = ALL_LESSONS[initialIdx];
  const initialCode = drafts[initialLesson.id] ?? initialLesson.starterCode;

  loadLesson(initialIdx);

  editorApi = await initCodeEditor({
    container: els.monacoContainer,
    fallbackWrap: els.fallbackEditorWrap,
    textarea: els.codeEditor,
    lineNumbers: els.lineNumbers,
    initialValue: initialCode,
    onChange: (val) => {
      const active = ALL_LESSONS[currentIndex];
      saveDraft(active.id, val);
    },
    onRun: runCode,
  });

  // Sync in case user navigated while Monaco was loading
  const active = ALL_LESSONS[currentIndex];
  editorApi.setValue(drafts[active.id] ?? active.starterCode);
}

bootstrap();
