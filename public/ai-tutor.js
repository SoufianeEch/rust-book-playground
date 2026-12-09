const STORAGE_GROQ_KEY = 'rust_learn_groq_key_v1';
const STORAGE_GROQ_MODEL = 'rust_learn_groq_model_v1';

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function renderSimpleMarkdown(md) {
  const codeBlocks = [];
  let text = md.replace(/```[\w-]*\n?([\s\S]*?)```/g, (_, code) => {
    const idx = codeBlocks.length;
    codeBlocks.push(`<pre><code>${escapeHtml(code.trimEnd())}</code></pre>`);
    return `@@CODEBLOCK_${idx}@@`;
  });

  text = escapeHtml(text);
  text = text.replace(/`([^`]+)`/g, '<code>$1</code>');
  text = text.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

  const paragraphs = text
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block) => {
      if (block.startsWith('@@CODEBLOCK_') && block.endsWith('@@')) {
        return block;
      }
      return `<p>${block.replace(/\n/g, '<br>')}</p>`;
    })
    .join('');

  return paragraphs.replace(/@@CODEBLOCK_(\d+)@@/g, (_, i) => codeBlocks[Number(i)] || '');
}

export function initAiTutor({ getCurrentLessonTitle, hasEnvKeyRef }) {
  const els = {
    aiToggleBtn: document.getElementById('aiToggleBtn'),
    quickAskPopup: document.getElementById('quickAskPopup'),
    quickAskQuote: document.getElementById('quickAskQuote'),
    quickAskForm: document.getElementById('quickAskForm'),
    quickAskInput: document.getElementById('quickAskInput'),
    quickAskSendBtn: document.getElementById('quickAskSendBtn'),
    quickAskAnswerWrap: document.getElementById('quickAskAnswerWrap'),
    quickAskAnswer: document.getElementById('quickAskAnswer'),
    quickAskExpandBtn: document.getElementById('quickAskExpandBtn'),

    aiPanel: document.getElementById('aiPanel'),
    aiClearHistoryBtn: document.getElementById('aiClearHistoryBtn'),
    aiKeyToggleBtn: document.getElementById('aiKeyToggleBtn'),
    aiCloseBtn: document.getElementById('aiCloseBtn'),
    aiKeyDrawer: document.getElementById('aiKeyDrawer'),
    groqKeyInput: document.getElementById('groqKeyInput'),
    groqModelSelect: document.getElementById('groqModelSelect'),
    aiKeyStatus: document.getElementById('aiKeyStatus'),
    saveGroqKeyBtn: document.getElementById('saveGroqKeyBtn'),
    aiContextWrap: document.getElementById('aiContextWrap'),
    aiContextText: document.getElementById('aiContextText'),
    aiClearContextBtn: document.getElementById('aiClearContextBtn'),
    aiResponseBody: document.getElementById('aiResponseBody'),
    aiForm: document.getElementById('aiForm'),
    aiQuestionInput: document.getElementById('aiQuestionInput'),
    aiSendBtn: document.getElementById('aiSendBtn'),
    lessonPane: document.getElementById('lessonPane'),
    consoleOutput: document.getElementById('consoleOutput'),
  };

  let activeSelectionText = '';
  let quickSelectionText = '';
  let quickHasAnswered = false;
  let chatHistory = [];

  // Restore saved key & model
  const savedKey = localStorage.getItem(STORAGE_GROQ_KEY) || '';
  const savedModel = localStorage.getItem(STORAGE_GROQ_MODEL) || 'llama-3.3-70b-versatile';
  els.groqKeyInput.value = savedKey;
  els.groqModelSelect.value = savedModel;

  function hasKey() {
    return Boolean(els.groqKeyInput.value.trim() || hasEnvKeyRef.value);
  }

  function updateKeyStatus(customText) {
    if (customText) {
      els.aiKeyStatus.textContent = customText;
      return;
    }
    if (els.groqKeyInput.value.trim()) {
      els.aiKeyStatus.textContent = 'Key saved in browser';
    } else if (hasEnvKeyRef.value) {
      els.aiKeyStatus.textContent = 'Using GROQ_API_KEY env var';
    } else {
      els.aiKeyStatus.textContent = 'Enter your Groq key (gsk_...)';
    }
  }

  async function loadGroqModels() {
    if (!hasKey()) return;
    updateKeyStatus('Loading your Groq models...');
    try {
      const res = await fetch('/api/groq-models', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ apiKey: els.groqKeyInput.value.trim() }),
      });
      const data = await res.json();
      if (!res.ok || !Array.isArray(data.models) || data.models.length === 0) {
        updateKeyStatus(data.error || 'Could not load models');
        return;
      }

      const current = localStorage.getItem(STORAGE_GROQ_MODEL) || els.groqModelSelect.value;
      els.groqModelSelect.innerHTML = '';
      for (const id of data.models) {
        const opt = document.createElement('option');
        opt.value = id;
        opt.textContent = id;
        els.groqModelSelect.appendChild(opt);
      }

      if (data.models.includes(current)) {
        els.groqModelSelect.value = current;
      } else {
        els.groqModelSelect.value = data.models[0];
        localStorage.setItem(STORAGE_GROQ_MODEL, data.models[0]);
      }
      updateKeyStatus(`Loaded ${data.models.length} available models`);
    } catch (err) {
      updateKeyStatus(`Error loading models: ${err.message}`);
    }
  }

  function setContext(text) {
    activeSelectionText = text.trim();
    if (activeSelectionText) {
      els.aiContextText.textContent = activeSelectionText;
      els.aiContextWrap.classList.remove('hidden');
    } else {
      els.aiContextText.textContent = '';
      els.aiContextWrap.classList.add('hidden');
    }
  }

  function renderChatHistory() {
    if (chatHistory.length === 0) {
      els.aiResponseBody.innerHTML =
        '<p class="ai-placeholder">Highlight any text in the lesson or output to ask quickly — or type a question below.</p>';
      return;
    }

    els.aiResponseBody.innerHTML = chatHistory
      .map((msg) => {
        if (msg.role === 'user') {
          const quoteHtml = msg.quote
            ? `<div class="chat-msg-quote">${escapeHtml(msg.quote)}</div>`
            : '';
          return `<div class="chat-msg user">${quoteHtml}<div>${escapeHtml(msg.text)}</div></div>`;
        }
        return `<div class="chat-msg assistant">${renderSimpleMarkdown(msg.text)}</div>`;
      })
      .join('');

    els.aiResponseBody.scrollTop = els.aiResponseBody.scrollHeight;
  }

  function openPanel() {
    hideQuickPopup();
    els.aiPanel.classList.remove('hidden');
    els.aiToggleBtn.classList.add('active');
    updateKeyStatus();
    renderChatHistory();
    if (!hasKey()) {
      els.aiKeyDrawer.classList.remove('hidden');
    }
  }

  function closePanel() {
    els.aiPanel.classList.add('hidden');
    els.aiToggleBtn.classList.remove('active');
  }

  function setPersistentHighlight(range) {
    if (typeof CSS !== 'undefined' && CSS.highlights && typeof Highlight !== 'undefined') {
      CSS.highlights.set('ai-selection', new Highlight(range.cloneRange()));
    }
  }

  function clearPersistentHighlight() {
    if (typeof CSS !== 'undefined' && CSS.highlights) {
      CSS.highlights.delete('ai-selection');
    }
  }

  function hideQuickPopup() {
    clearPersistentHighlight();
    els.quickAskPopup.classList.add('hidden');
    els.quickAskAnswerWrap.classList.add('hidden');
    els.quickAskInput.value = '';
    quickHasAnswered = false;
    quickSelectionText = '';
  }

  function openFullChatFromQuick() {
    if (quickSelectionText) {
      setContext(quickSelectionText);
    }
    openPanel();
    els.aiQuestionInput.focus();
  }

  async function requestGroq({ selectedText, question }) {
    const res = await fetch('/api/ask', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        selectedText,
        question,
        lessonTitle: getCurrentLessonTitle(),
        apiKey: els.groqKeyInput.value.trim(),
        model: els.groqModelSelect.value,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      const err = new Error(data.error || 'Request failed');
      err.status = res.status;
      throw err;
    }
    return data.answer;
  }

  // Ask from the Quick Inline Popup
  async function askFromQuickPopup(questionText) {
    const q = questionText.trim() || 'Explain this clearly and briefly.';
    if (!hasKey()) {
      setContext(quickSelectionText);
      openPanel();
      els.aiKeyDrawer.classList.remove('hidden');
      els.groqKeyInput.focus();
      return;
    }

    els.quickAskSendBtn.disabled = true;
    els.quickAskAnswerWrap.classList.remove('hidden');
    els.quickAskAnswer.innerHTML = '<p class="ai-placeholder">Thinking...</p>';
    quickHasAnswered = true;

    try {
      const answer = await requestGroq({
        selectedText: quickSelectionText,
        question: q,
      });

      els.quickAskAnswer.innerHTML = renderSimpleMarkdown(answer);
      chatHistory.push({ role: 'user', text: q, quote: quickSelectionText });
      chatHistory.push({ role: 'assistant', text: answer });
      setContext(quickSelectionText);
    } catch (err) {
      els.quickAskAnswer.innerHTML = `<p class="ai-error">${escapeHtml(err.message)}</p>`;
    } finally {
      els.quickAskSendBtn.disabled = false;
    }
  }

  // Ask from the Full AI Panel
  async function askFromPanel(questionText) {
    const q = questionText.trim() || 'Explain this clearly and briefly.';
    openPanel();
    if (!hasKey()) {
      els.aiKeyDrawer.classList.remove('hidden');
      els.groqKeyInput.focus();
      return;
    }

    chatHistory.push({ role: 'user', text: q, quote: activeSelectionText });
    renderChatHistory();

    const loadingEl = document.createElement('div');
    loadingEl.className = 'chat-msg assistant';
    loadingEl.innerHTML = '<p class="ai-placeholder">Thinking with Groq...</p>';
    els.aiResponseBody.appendChild(loadingEl);
    els.aiResponseBody.scrollTop = els.aiResponseBody.scrollHeight;

    els.aiSendBtn.disabled = true;
    try {
      const answer = await requestGroq({
        selectedText: activeSelectionText,
        question: q,
      });
      chatHistory.push({ role: 'assistant', text: answer });
      renderChatHistory();
    } catch (err) {
      loadingEl.innerHTML = `<p class="ai-error">${escapeHtml(err.message)}</p>`;
      if (err.status === 401) {
        els.aiKeyDrawer.classList.remove('hidden');
      }
    } finally {
      els.aiSendBtn.disabled = false;
    }
  }

  // Detect text selection inside Lesson Pane or Console Output
  document.addEventListener('mouseup', (e) => {
    if (els.quickAskPopup.contains(e.target) || els.aiPanel.contains(e.target)) {
      return;
    }

    setTimeout(() => {
      const sel = window.getSelection();
      const text = sel ? sel.toString().trim() : '';
      if (!text || text.length < 2 || sel.rangeCount === 0) {
        return;
      }

      const range = sel.getRangeAt(0);
      const container = range.commonAncestorContainer;
      const inLesson = els.lessonPane.contains(container);
      const inConsole = els.consoleOutput.contains(container);

      if (!inLesson && !inConsole) {
        return;
      }

      const rect = range.getBoundingClientRect();
      if (rect.width === 0 && rect.height === 0) {
        return;
      }

      quickSelectionText = text;
      quickHasAnswered = false;
      setPersistentHighlight(range);
      els.quickAskQuote.textContent = `"${text}"`;
      els.quickAskAnswerWrap.classList.add('hidden');
      els.quickAskInput.value = '';

      const popupW = Math.min(360, window.innerWidth - 24);
      const left = Math.max(12, Math.min(window.innerWidth - popupW - 12, rect.left + rect.width / 2 - popupW / 2));
      const top = Math.min(window.innerHeight - 90, rect.bottom + 10);

      els.quickAskPopup.style.left = `${left}px`;
      els.quickAskPopup.style.top = `${top}px`;
      els.quickAskPopup.classList.remove('hidden');
    }, 10);
  });

  // Dismiss quick popup when clicking outside
  document.addEventListener('mousedown', (e) => {
    if (!els.quickAskPopup.contains(e.target) && !els.quickAskPopup.classList.contains('hidden')) {
      hideQuickPopup();
    }
  });

  // Quick Popup Form Submit
  els.quickAskForm.addEventListener('submit', (e) => {
    e.preventDefault();
    askFromQuickPopup(els.quickAskInput.value);
  });

  // Clicking the quick input AGAIN after an answer opens the full AI panel with chat history
  els.quickAskInput.addEventListener('focus', () => {
    if (quickHasAnswered) {
      openFullChatFromQuick();
    }
  });
  els.quickAskInput.addEventListener('click', () => {
    if (quickHasAnswered) {
      openFullChatFromQuick();
    }
  });
  els.quickAskExpandBtn.addEventListener('click', openFullChatFromQuick);

  // Topbar sparkle button toggles full AI panel
  els.aiToggleBtn.addEventListener('click', () => {
    if (els.aiPanel.classList.contains('hidden')) {
      openPanel();
      els.aiQuestionInput.focus();
    } else {
      closePanel();
    }
  });

  els.aiCloseBtn.addEventListener('click', closePanel);
  els.aiClearHistoryBtn.addEventListener('click', () => {
    chatHistory = [];
    renderChatHistory();
  });

  els.aiKeyToggleBtn.addEventListener('click', () => {
    const opening = els.aiKeyDrawer.classList.contains('hidden');
    els.aiKeyDrawer.classList.toggle('hidden');
    updateKeyStatus();
    if (opening && hasKey()) {
      loadGroqModels();
    }
  });

  els.saveGroqKeyBtn.addEventListener('click', async () => {
    localStorage.setItem(STORAGE_GROQ_KEY, els.groqKeyInput.value.trim());
    localStorage.setItem(STORAGE_GROQ_MODEL, els.groqModelSelect.value);
    await loadGroqModels();
  });

  els.groqModelSelect.addEventListener('change', () => {
    localStorage.setItem(STORAGE_GROQ_MODEL, els.groqModelSelect.value);
  });

  els.aiClearContextBtn.addEventListener('click', () => setContext(''));

  // Quick prompt chips in full panel
  document.querySelectorAll('.ai-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const prompt = chip.getAttribute('data-prompt') || '';
      if (prompt) askFromPanel(prompt);
    });
  });

  // Full panel form submit
  els.aiForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = els.aiQuestionInput.value.trim();
    if (!q && !activeSelectionText) return;
    els.aiQuestionInput.value = '';
    askFromPanel(q || 'Explain this clearly and briefly.');
  });

  if (savedKey) {
    loadGroqModels();
  }

  return {
    closePanel: () => {
      closePanel();
      hideQuickPopup();
    },
    updateKeyStatus,
    loadGroqModels,
  };
}
