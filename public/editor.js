const RUST_COMPLETIONS = [
  // Keywords & Snippets
  { label: 'fn', kind: 'Snippet', insertText: 'fn ${1:name}(${2}) {\n    ${3}\n}', detail: 'Function definition', snippet: true },
  { label: 'fn ->', kind: 'Snippet', insertText: 'fn ${1:name}(${2}) -> ${3:ReturnType} {\n    ${4}\n}', detail: 'Function with return type', snippet: true },
  { label: 'let', kind: 'Snippet', insertText: 'let ${1:name} = ${2:value};', detail: 'Immutable variable binding', snippet: true },
  { label: 'let mut', kind: 'Snippet', insertText: 'let mut ${1:name} = ${2:value};', detail: 'Mutable variable binding', snippet: true },
  { label: 'const', kind: 'Snippet', insertText: 'const ${1:NAME}: ${2:usize} = ${3:0};', detail: 'Constant binding', snippet: true },
  { label: 'struct', kind: 'Snippet', insertText: 'struct ${1:Name} {\n    ${2:field}: ${3:Type},\n}', detail: 'Struct definition', snippet: true },
  { label: 'enum', kind: 'Snippet', insertText: 'enum ${1:Name} {\n    ${2:Variant},\n}', detail: 'Enum definition', snippet: true },
  { label: 'impl', kind: 'Snippet', insertText: 'impl ${1:Type} {\n    ${2}\n}', detail: 'Implementation block', snippet: true },
  { label: 'trait', kind: 'Snippet', insertText: 'trait ${1:Name} {\n    fn ${2:method}(&self);\n}', detail: 'Trait definition', snippet: true },
  { label: 'match', kind: 'Snippet', insertText: 'match ${1:expr} {\n    ${2:pattern} => ${3:value},\n    _ => ${4:todo!()},\n}', detail: 'Pattern match expression', snippet: true },
  { label: 'if let', kind: 'Snippet', insertText: 'if let Some(${1:val}) = ${2:expr} {\n    ${3}\n}', detail: 'Conditional pattern destructuring', snippet: true },
  { label: 'for', kind: 'Snippet', insertText: 'for ${1:item} in ${2:iter} {\n    ${3}\n}', detail: 'For loop', snippet: true },
  { label: 'while', kind: 'Keyword', insertText: 'while ${1:cond} {\n    ${2}\n}', detail: 'While loop', snippet: true },
  { label: 'loop', kind: 'Keyword', insertText: 'loop {\n    ${1}\n}', detail: 'Infinite loop', snippet: true },
  { label: '#[derive(Debug)]', kind: 'Snippet', insertText: '#[derive(Debug)]', detail: 'Derive Debug formatting' },
  { label: '#[test]', kind: 'Snippet', insertText: '#[test]\nfn ${1:test_name}() {\n    assert_eq!(${2:left}, ${3:right});\n}', detail: 'Unit test function', snippet: true },

  // Macros
  { label: 'println!', kind: 'Function', insertText: 'println!("${1:{}}", ${2});', detail: 'Print to stdout with newline', snippet: true },
  { label: 'eprintln!', kind: 'Function', insertText: 'eprintln!("${1:{}}", ${2});', detail: 'Print to stderr with newline', snippet: true },
  { label: 'format!', kind: 'Function', insertText: 'format!("${1:{}}", ${2})', detail: 'Create formatted String', snippet: true },
  { label: 'vec!', kind: 'Function', insertText: 'vec![${1}]', detail: 'Create a Vec<T>', snippet: true },
  { label: 'assert_eq!', kind: 'Function', insertText: 'assert_eq!(${1:left}, ${2:right});', detail: 'Assert two values are equal', snippet: true },
  { label: 'assert!', kind: 'Function', insertText: 'assert!(${1:cond});', detail: 'Assert condition is true', snippet: true },
  { label: 'dbg!', kind: 'Function', insertText: 'dbg!(${1:expr})', detail: 'Print debug value & return it', snippet: true },
  { label: 'todo!', kind: 'Function', insertText: 'todo!()', detail: 'Placeholder for unfinished code' },

  // Core & Web Server Types
  { label: 'String', kind: 'Struct', insertText: 'String', detail: 'Owned UTF-8 heap string' },
  { label: 'String::from', kind: 'Function', insertText: 'String::from("${1}")', detail: 'Create String from &str', snippet: true },
  { label: 'String::new', kind: 'Function', insertText: 'String::new()', detail: 'Create empty String' },
  { label: 'Vec', kind: 'Struct', insertText: 'Vec', detail: 'Growable heap array' },
  { label: 'Vec::new', kind: 'Function', insertText: 'Vec::new()', detail: 'Create empty Vec' },
  { label: 'HashMap', kind: 'Struct', insertText: 'HashMap', detail: 'std::collections::HashMap<K, V>' },
  { label: 'HashMap::new', kind: 'Function', insertText: 'HashMap::new()', detail: 'Create empty HashMap' },
  { label: 'Option', kind: 'Enum', insertText: 'Option<${1:T}>', detail: 'Some(T) | None', snippet: true },
  { label: 'Result', kind: 'Enum', insertText: 'Result<${1:T}, ${2:E}>', detail: 'Ok(T) | Err(E)', snippet: true },
  { label: 'Some', kind: 'EnumMember', insertText: 'Some(${1:val})', detail: 'Option::Some variant', snippet: true },
  { label: 'None', kind: 'EnumMember', insertText: 'None', detail: 'Option::None variant' },
  { label: 'Ok', kind: 'EnumMember', insertText: 'Ok(${1:val})', detail: 'Result::Ok variant', snippet: true },
  { label: 'Err', kind: 'EnumMember', insertText: 'Err(${1:err})', detail: 'Result::Err variant', snippet: true },

  // Networking & Concurrency (Web Server)
  { label: 'TcpListener::bind', kind: 'Function', insertText: 'TcpListener::bind("${1:127.0.0.1:7878}")', detail: 'Bind TCP socket listener', snippet: true },
  { label: 'TcpStream', kind: 'Struct', insertText: 'TcpStream', detail: 'std::net::TcpStream' },
  { label: 'BufReader::new', kind: 'Function', insertText: 'BufReader::new(${1:&stream})', detail: 'Buffered reader for I/O', snippet: true },
  { label: 'Arc::new', kind: 'Function', insertText: 'Arc::new(${1:val})', detail: 'Atomic reference-counted pointer', snippet: true },
  { label: 'Arc::clone', kind: 'Function', insertText: 'Arc::clone(&${1:arc})', detail: 'Clone Arc pointer cheaply', snippet: true },
  { label: 'Mutex::new', kind: 'Function', insertText: 'Mutex::new(${1:val})', detail: 'Mutual exclusion lock', snippet: true },
  { label: 'mpsc::channel', kind: 'Function', insertText: 'mpsc::channel()', detail: 'Create (Sender, Receiver) channel' },
  { label: 'thread::spawn', kind: 'Function', insertText: 'thread::spawn(move || {\n    ${1}\n})', detail: 'Spawn an OS thread', snippet: true },

  // Common Methods
  { label: 'unwrap', kind: 'Method', insertText: 'unwrap()', detail: 'Extract Ok/Some or panic' },
  { label: 'unwrap_or', kind: 'Method', insertText: 'unwrap_or(${1:default})', detail: 'Extract value or fallback', snippet: true },
  { label: 'expect', kind: 'Method', insertText: 'expect("${1:msg}")', detail: 'Extract value or panic with message', snippet: true },
  { label: 'clone', kind: 'Method', insertText: 'clone()', detail: 'Duplicate value' },
  { label: 'to_string', kind: 'Method', insertText: 'to_string()', detail: 'Convert to owned String' },
  { label: 'as_str', kind: 'Method', insertText: 'as_str()', detail: 'Borrow as &str slice' },
  { label: 'as_bytes', kind: 'Method', insertText: 'as_bytes()', detail: 'Borrow as &[u8] byte slice' },
  { label: 'trim', kind: 'Method', insertText: 'trim()', detail: 'Strip leading/trailing whitespace' },
  { label: 'to_lowercase', kind: 'Method', insertText: 'to_lowercase()', detail: 'Lowercase String' },
  { label: 'split_whitespace', kind: 'Method', insertText: 'split_whitespace()', detail: 'Iterate whitespace-separated tokens' },
  { label: 'split_once', kind: 'Method', insertText: "split_once('${1::}')", detail: 'Split string on first delimiter', snippet: true },
  { label: 'lines', kind: 'Method', insertText: 'lines()', detail: 'Iterate over lines of &str' },
  { label: 'filter', kind: 'Method', insertText: 'filter(|${1:x}| ${2})', detail: 'Filter iterator items', snippet: true },
  { label: 'map', kind: 'Method', insertText: 'map(|${1:x}| ${2})', detail: 'Transform iterator items', snippet: true },
  { label: 'filter_map', kind: 'Method', insertText: 'filter_map(|${1:x}| ${2})', detail: 'Filter and map Option items', snippet: true },
  { label: 'collect', kind: 'Method', insertText: 'collect()', detail: 'Collect iterator into collection' },
  { label: 'push', kind: 'Method', insertText: 'push(${1:item})', detail: 'Append element to Vec', snippet: true },
  { label: 'insert', kind: 'Method', insertText: 'insert(${1:key}, ${2:val})', detail: 'Insert key/value into HashMap', snippet: true },
  { label: 'lock', kind: 'Method', insertText: 'lock().unwrap()', detail: 'Acquire MutexGuard' },
  { label: 'write_all', kind: 'Method', insertText: 'write_all(${1:bytes})', detail: 'Write entire buffer to stream', snippet: true },
  { label: 'read_line', kind: 'Method', insertText: 'read_line(&mut ${1:buf})', detail: 'Read line into String buffer', snippet: true },
];

function defineRustThemes(monaco) {
  monaco.editor.defineTheme('rust-studio-dark', {
    base: 'vs-dark',
    inherit: true,
    rules: [
      { token: '', foreground: 'eceef2', background: '111318' },
      { token: 'comment', foreground: '5c6475', fontStyle: 'italic' },
      { token: 'keyword', foreground: 'f07142', fontStyle: 'medium' },
      { token: 'keyword.type', foreground: '6cb6ff' },
      { token: 'type', foreground: '6cb6ff' },
      { token: 'type.identifier', foreground: '6cb6ff' },
      { token: 'string', foreground: '8bd49c' },
      { token: 'string.escape', foreground: 'e5c07b' },
      { token: 'number', foreground: 'e5c07b' },
      { token: 'number.float', foreground: 'e5c07b' },
      { token: 'operator', foreground: 'b3bac8' },
      { token: 'delimiter', foreground: '8a93a5' },
      { token: 'attribute', foreground: 'c792ea' },
      { token: 'meta', foreground: 'c792ea' },
      { token: 'identifier', foreground: 'eceef2' },
    ],
    colors: {
      'editor.background': '#111318',
      'editor.foreground': '#eceef2',
      'editor.lineHighlightBackground': '#171a22',
      'editor.lineHighlightBorder': '#00000000',
      'editorLineNumber.foreground': '#3e4452',
      'editorLineNumber.activeForeground': '#8a93a5',
      'editorCursor.foreground': '#e85d2a',
      'editor.selectionBackground': '#e85d2a33',
      'editor.inactiveSelectionBackground': '#ffffff12',
      'editorIndentGuide.background1': '#ffffff0c',
      'editorIndentGuide.activeBackground1': '#ffffff1e',
      'editorSuggestWidget.background': '#171a22',
      'editorSuggestWidget.border': '#ffffff1c',
      'editorSuggestWidget.selectedBackground': '#e85d2a29',
      'editorSuggestWidget.foreground': '#eceef2',
      'editorSuggestWidget.highlightForeground': '#f07142',
      'editorWidget.background': '#171a22',
      'editorWidget.border': '#ffffff1c',
      'scrollbarSlider.background': '#ffffff14',
      'scrollbarSlider.hoverBackground': '#ffffff24',
    },
  });

  monaco.editor.defineTheme('rust-studio-light', {
    base: 'vs',
    inherit: true,
    rules: [
      { token: '', foreground: '161920', background: 'f3f4f6' },
      { token: 'comment', foreground: '767e8f', fontStyle: 'italic' },
      { token: 'keyword', foreground: 'c93f12', fontStyle: 'medium' },
      { token: 'keyword.type', foreground: '0550ae' },
      { token: 'type', foreground: '0550ae' },
      { token: 'type.identifier', foreground: '0550ae' },
      { token: 'string', foreground: '116329' },
      { token: 'string.escape', foreground: '953800' },
      { token: 'number', foreground: '953800' },
      { token: 'number.float', foreground: '953800' },
      { token: 'operator', foreground: '3e4554' },
      { token: 'delimiter', foreground: '505766' },
      { token: 'attribute', foreground: '6639ba' },
      { token: 'meta', foreground: '6639ba' },
      { token: 'identifier', foreground: '161920' },
    ],
    colors: {
      'editor.background': '#f3f4f6',
      'editor.foreground': '#161920',
      'editor.lineHighlightBackground': '#e9ecf1',
      'editor.lineHighlightBorder': '#00000000',
      'editorLineNumber.foreground': '#9aa1b2',
      'editorLineNumber.activeForeground': '#3e4554',
      'editorCursor.foreground': '#d64919',
      'editor.selectionBackground': '#d6491928',
      'editor.inactiveSelectionBackground': '#0f172a10',
      'editorIndentGuide.background1': '#0f172a12',
      'editorIndentGuide.activeBackground1': '#0f172a28',
      'editorSuggestWidget.background': '#ffffff',
      'editorSuggestWidget.border': '#0f172a22',
      'editorSuggestWidget.selectedBackground': '#d649191a',
      'editorSuggestWidget.foreground': '#161920',
      'editorSuggestWidget.highlightForeground': '#c93f12',
      'editorWidget.background': '#ffffff',
      'editorWidget.border': '#0f172a22',
      'scrollbarSlider.background': '#0f172a1c',
      'scrollbarSlider.hoverBackground': '#0f172a30',
    },
  });
}

function registerRustCompletions(monaco) {
  monaco.languages.registerCompletionItemProvider('rust', {
    triggerCharacters: ['.', ':', '#'],
    provideCompletionItems(model, position) {
      const word = model.getWordUntilPosition(position);
      const range = {
        startLineNumber: position.lineNumber,
        endLineNumber: position.lineNumber,
        startColumn: word.startColumn,
        endColumn: word.endColumn,
      };

      const suggestions = RUST_COMPLETIONS.map((item) => ({
        label: item.label,
        kind: monaco.languages.CompletionItemKind[item.kind] ?? monaco.languages.CompletionItemKind.Text,
        insertText: item.insertText,
        insertTextRules: item.snippet
          ? monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet
          : undefined,
        detail: item.detail,
        range,
      }));

      return { suggestions };
    },
  });
}

function createFallbackEditor({ textarea, lineNumbers, onChange, onRun }) {
  const updateLineNumbers = () => {
    const count = textarea.value.split('\n').length;
    const nums = [];
    for (let i = 1; i <= count; i++) nums.push(i);
    lineNumbers.textContent = nums.join('\n');
  };

  textarea.addEventListener('input', () => {
    updateLineNumbers();
    onChange(textarea.value);
  });

  textarea.addEventListener('scroll', () => {
    lineNumbers.scrollTop = textarea.scrollTop;
  });

  textarea.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      onRun();
      return;
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      const s = textarea.selectionStart;
      const end = textarea.selectionEnd;
      textarea.value = `${textarea.value.slice(0, s)}    ${textarea.value.slice(end)}`;
      textarea.selectionStart = textarea.selectionEnd = s + 4;
      updateLineNumbers();
      onChange(textarea.value);
    }
  });

  return {
    getValue: () => textarea.value,
    setValue: (val) => {
      textarea.value = val;
      updateLineNumbers();
    },
    layout: () => {},
    setTheme: () => {},
  };
}

export function initCodeEditor({ container, fallbackWrap, textarea, lineNumbers, initialValue, initialTheme = 'dark', onChange, onRun }) {
  return new Promise((resolve) => {
    const useFallback = () => {
      container.classList.add('hidden');
      fallbackWrap.classList.remove('hidden');
      const fb = createFallbackEditor({ textarea, lineNumbers, onChange, onRun });
      fb.setValue(initialValue);
      resolve(fb);
    };

    if (typeof window.require !== 'function') {
      useFallback();
      return;
    }

    const fallbackTimer = setTimeout(useFallback, 4500);

    try {
      window.require.config({
        paths: { vs: 'https://cdn.jsdelivr.net/npm/monaco-editor@0.52.2/min/vs' },
      });

      window.require(['vs/editor/editor.main'], (monaco) => {
        clearTimeout(fallbackTimer);
        defineRustThemes(monaco);
        registerRustCompletions(monaco);

        let suppressChange = false;
        const editor = monaco.editor.create(container, {
          value: initialValue,
          language: 'rust',
          theme: initialTheme === 'light' ? 'rust-studio-light' : 'rust-studio-dark',
          fontFamily: "'IBM Plex Mono', ui-monospace, monospace",
          fontSize: 13,
          lineHeight: 22,
          fontLigatures: false,
          tabSize: 4,
          insertSpaces: true,
          minimap: { enabled: false },
          scrollBeyondLastLine: false,
          smoothScrolling: true,
          cursorBlinking: 'smooth',
          cursorSmoothCaretAnimation: 'on',
          renderLineHighlight: 'line',
          overviewRulerLanes: 0,
          hideCursorInOverviewRuler: true,
          overviewRulerBorder: false,
          padding: { top: 16, bottom: 16 },
          lineNumbers: 'on',
          lineNumbersMinChars: 4,
          lineDecorationsWidth: 14,
          glyphMargin: false,
          folding: false,
          bracketPairColorization: { enabled: true },
          autoClosingBrackets: 'always',
          autoClosingQuotes: 'always',
          suggestOnTriggerCharacters: true,
          quickSuggestions: { other: true, comments: false, strings: false },
          wordBasedSuggestions: 'currentDocument',
          automaticLayout: true,
          scrollbar: {
            verticalScrollbarSize: 6,
            horizontalScrollbarSize: 6,
          },
        });

        editor.onDidChangeModelContent(() => {
          if (!suppressChange) {
            onChange(editor.getValue());
          }
        });

        editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () => {
          onRun();
        });

        // Remeasure once IBM Plex Mono finishes loading so line numbers & cursor align crisply
        if (document.fonts && document.fonts.ready) {
          document.fonts.ready.then(() => {
            monaco.editor.remeasureFonts();
            editor.layout();
          });
        }

        resolve({
          getValue: () => editor.getValue(),
          setValue: (val) => {
            suppressChange = true;
            editor.setValue(val);
            editor.setScrollTop(0);
            suppressChange = false;
          },
          layout: () => editor.layout(),
          setTheme: (theme) => {
            monaco.editor.setTheme(theme === 'light' ? 'rust-studio-light' : 'rust-studio-dark');
          },
        });
      }, () => {
        clearTimeout(fallbackTimer);
        useFallback();
      });
    } catch {
      clearTimeout(fallbackTimer);
      useFallback();
    }
  });
}
