export const MODULE_2 = {
  id: 'ownership',
  title: 'Module 2: Ownership, Borrowing & Slices (Ch. 4)',
  lessons: [
    {
      id: 'ownership-moves',
      title: '4. Ownership, Stack vs. Heap & Moves',
      estimatedMinutes: 15,
      references: [
        { label: 'The Rust Book: Ch. 4.1 What is Ownership?', url: 'https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html' },
        { label: 'rustc Error Index: E0382 (Use after move)', url: 'https://doc.rust-lang.org/error_codes/E0382.html' },
      ],
      summary: 'Understand why Rust needs no garbage collector: the Stack vs. the Heap, the String type, the 3 rules of ownership, moves, and .clone().',
      examples: [
        {
          id: 'ex-copy-vs-move',
          code: `fn main() {
    // 1. Simple numbers live on the Stack and are automatically copied:
    let x = 5;
    let y = x;
    println!("Both numbers still work: x = {}, y = {}", x, y);

    // 2. Growable Strings live on the Heap. Assigning moves ownership,
    //    unless we explicitly ask for a deep copy with .clone():
    let s1 = String::from("hello");
    let s2 = s1.clone();
    println!("s1 = {}, s2 = {}", s1, s2);
}
`,
        },
      ],
      contentHtml: `
        <div class="tldr-box">
          <span class="tldr-label">What You'll Learn</span>
          <ul>
            <li>Why Stack values (<code>i32</code>) copy while Heap values (<code>String</code>) move.</li>
            <li>The 3 Ownership rules that eliminate garbage collection.</li>
            <li>How to fix error <code>E0382</code> using <code>.clone()</code>.</li>
          </ul>
        </div>

        <p>Chapter 4 of The Rust Book introduces <strong>Ownership</strong>. Instead of a garbage collector or manual memory freeing, <code>rustc</code> checks three ownership rules at compile time with zero runtime cost.</p>

        <div class="callout">
          <strong>The Three Rules of Ownership</strong>
          1. Every value has a single variable called its <strong>owner</strong>.<br>
          2. There can only be <strong>one owner at a time</strong>.<br>
          3. When the owner leaves scope (reaches <code>}</code>), the value is automatically freed.
        </div>

        <h3>Stack vs. Heap</h3>
        <ul>
          <li><strong>Stack:</strong> Fixed-size values known at compile time (<code>i32</code>, <code>bool</code>, <code>char</code>). Copying them is instant.</li>
          <li><strong>Heap:</strong> Growable runtime data like <code>String::from("hello")</code>.</li>
        </ul>

        <h3>What Is a Move?</h3>
        <p>Assigning a <code>String</code> to another variable (or passing it to a function) <strong>moves</strong> ownership instead of copying heap memory. Using the old variable triggers error <code>E0382</code>.</p>

        <div class="compare-grid">
          <div class="compare-card bad">
            <div class="compare-head"><i class="ph ph-x-circle"></i> Won't compile (E0382)</div>
            <pre><code>let s1 = String::from("hi");
let s2 = s1;
println!("{}", s1); // Moved!</code></pre>
          </div>
          <div class="compare-card good">
            <div class="compare-head"><i class="ph ph-check-circle"></i> Compiles</div>
            <pre><code>let s1 = String::from("hi");
let s2 = s1.clone();
println!("{} {}", s1, s2);</code></pre>
          </div>
        </div>

        <div class="example-box">
          <div class="example-head">
            <span class="example-label">Example: Stack Copy vs. Heap Clone</span>
            <button class="try-example-btn" type="button" data-example-id="ex-copy-vs-move">
              <i class="ph ph-play"></i> Load in editor
            </button>
          </div>
          <pre><code>let x = 5;
let y = x; // i32 copies automatically

let s1 = String::from("hello");
let s2 = s1.clone(); // Explicit heap copy</code></pre>
        </div>

        <div class="recap-box">
          <span class="tldr-label">Quick Recap</span>
          <ul>
            <li>Numbers copy; heap types like <code>String</code> move ownership.</li>
            <li>Use <code>.clone()</code> when you explicitly want two independent heap copies.</li>
          </ul>
        </div>
      `,
      challenges: [
        {
          id: 'c1-fix-move',
          shortLabel: '1. Basics',
          title: 'Challenge 1: See Error E0382, Then Fix It with .clone()',
          kind: 'Basics',
          prompt: 'First click Run to see error E0382 (and click the Explain E0382 button in the output bar!). Then use .clone() when creating second_word so both variables print: First: Ferris, Second: Ferris',
          hint: 'Change "let second_word = first_word;" to "let second_word = first_word.clone();".',
          expectedContains: ['First: Ferris, Second: Ferris'],
          starterCode: `fn main() {
    let first_word = String::from("Ferris");
    let second_word = first_word;

    println!("First: {}, Second: {}", first_word, second_word);
}
`,
          solutionCode: `fn main() {
    let first_word = String::from("Ferris");
    let second_word = first_word.clone();

    println!("First: {}, Second: {}", first_word, second_word);
}
`,
        },
        {
          id: 'c2-grow-string',
          shortLabel: '2. Practice',
          title: 'Challenge 2: Grow a Mutable String on the Heap',
          kind: 'Practice',
          prompt: 'Unlike hardcoded literals, a mutable String can grow using .push_str("..."). Append " world" to message and print: Greeting: hello world',
          hint: 'Call message.push_str(" world"); before the println! line.',
          expectedContains: ['Greeting: hello world'],
          starterCode: `fn main() {
    let mut message = String::from("hello");
    // Append " world" using message.push_str(...)

    println!("Greeting: {}", message);
}
`,
          solutionCode: `fn main() {
    let mut message = String::from("hello");
    message.push_str(" world");

    println!("Greeting: {}", message);
}
`,
        },
        {
          id: 'c3-server-move',
          shortLabel: '3. HTTP Server',
          title: 'Challenge 3: Keep Ownership After Logging a Request Path',
          kind: 'HTTP Server',
          prompt: 'In this starter code, passing path into audit_log(path) moves ownership away, breaking handle_route(path) on the next line. Pass a clone into audit_log so both lines run.',
          hint: 'Call audit_log(path.clone()); so path still owns its String for handle_route(path).',
          expectedContains: ['[AUDIT] /index.html', '[ROUTE] Serving /index.html'],
          starterCode: `fn audit_log(route: String) {
    println!("[AUDIT] {}", route);
}

fn handle_route(route: String) {
    println!("[ROUTE] Serving {}", route);
}

fn main() {
    let path = String::from("/index.html");
    audit_log(path);
    handle_route(path);
}
`,
          solutionCode: `fn audit_log(route: String) {
    println!("[AUDIT] {}", route);
}

fn handle_route(route: String) {
    println!("[ROUTE] Serving {}", route);
}

fn main() {
    let path = String::from("/index.html");
    audit_log(path.clone());
    handle_route(path);
}
`,
        },
      ],
    },
    {
      id: 'borrowing-slices',
      title: '5. References, Borrowing & String Slices',
      estimatedMinutes: 15,
      references: [
        { label: 'The Rust Book: Ch. 4.2 References and Borrowing', url: 'https://doc.rust-lang.org/book/ch04-02-references-and-borrowing.html' },
        { label: 'The Rust Book: Ch. 4.3 The Slice Type', url: 'https://doc.rust-lang.org/book/ch04-03-slices.html' },
      ],
      summary: 'Let functions read or modify data without taking ownership using & and &mut, and view parts of a String without copying memory using &str slices.',
      examples: [
        {
          id: 'ex-borrow',
          code: `// &String means this function BORROWS s without taking ownership
fn calculate_length(s: &String) -> usize {
    s.len()
} // s goes out of scope, but because it does not own the String, nothing is freed!

// &mut String borrows s mutably so we can edit it in place
fn add_exclamation(s: &mut String) {
    s.push_str("!");
}

fn main() {
    let mut greeting = String::from("Hello");
    let len = calculate_length(&greeting);
    println!("'{}' has length {}", greeting, len);

    add_exclamation(&mut greeting);
    println!("After edit: {}", greeting);
}
`,
        },
        {
          id: 'ex-slices',
          code: `fn main() {
    let phrase = String::from("hello rust");

    // A string slice (&str) points to a range of bytes inside phrase:
    let first: &str = &phrase[0..5];  // bytes 0, 1, 2, 3, 4 -> "hello"
    let second: &str = &phrase[6..10]; // bytes 6, 7, 8, 9   -> "rust"

    println!("first='{}', second='{}'", first, second);
}
`,
        },
      ],
      contentHtml: `
        <div class="tldr-box">
          <span class="tldr-label">What You'll Learn</span>
          <ul>
            <li>How to borrow data read-only with <code>&amp;T</code> and mutably with <code>&amp;mut T</code>.</li>
            <li>The golden borrowing rule that prevents data races.</li>
            <li>The difference between owned <code>String</code> and borrowed <code>&amp;str</code> slices.</li>
          </ul>
        </div>

        <div class="callout analogy">
          <strong>Mental Model: Borrowing a Book</strong>
          If a friend owns a book, you can borrow it to read without taking ownership. When you finish, they still own it. In Rust, creating a reference with <code>&amp;</code> is called <strong>borrowing</strong>.
        </div>

        <h3>Shared (<code>&amp;T</code>) vs. Mutable (<code>&amp;mut T</code>) References</h3>
        <p>Pass <code>&amp;val</code> to let a function read a value without moving it. Pass <code>&amp;mut val</code> (on a <code>let mut</code> variable) to let a function edit it in place.</p>

        <div class="callout pitfall">
          <strong>The Golden Borrowing Rule</strong>
          In any scope, you can have <strong>many read-only <code>&amp;T</code> references</strong> at once, OR <strong>only one <code>&amp;mut T</code> reference</strong>, never both at the same time.
        </div>

        <div class="example-box">
          <div class="example-head">
            <span class="example-label">Example: Read-Only (&amp;) and Mutable (&amp;mut) Borrowing</span>
            <button class="try-example-btn" type="button" data-example-id="ex-borrow">
              <i class="ph ph-play"></i> Load in editor
            </button>
          </div>
          <pre><code>let len = calculate_length(&amp;greeting);
add_exclamation(&amp;mut greeting);</code></pre>
        </div>

        <h3><code>String</code> vs. <code>&amp;str</code> (String Slices)</h3>
        <table class="syntax-table">
          <thead>
            <tr>
              <th>Type</th>
              <th>When to use it</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>String</code></td>
              <td><strong>Owned</strong>, growable heap text. Use when a struct or variable owns or edits the text.</td>
            </tr>
            <tr>
              <td><code>&amp;str</code></td>
              <td><strong>Borrowed slice</strong> viewing part or all of some text with zero copying. Prefer <code>&amp;str</code> in function parameters because both <code>"literals"</code> and <code>&amp;String</code> work automatically.</td>
            </tr>
          </tbody>
        </table>

        <div class="example-box">
          <div class="example-head">
            <span class="example-label">Example: Slicing a String with &amp;phrase[start..end]</span>
            <button class="try-example-btn" type="button" data-example-id="ex-slices">
              <i class="ph ph-play"></i> Load in editor
            </button>
          </div>
          <pre><code>let first: &amp;str = &amp;phrase[0..5];</code></pre>
        </div>

        <div class="recap-box">
          <span class="tldr-label">Quick Recap</span>
          <ul>
            <li>Borrow read-only with <code>&amp;x</code>; borrow mutably with <code>&amp;mut x</code>.</li>
            <li>Prefer <code>&amp;str</code> over <code>&amp;String</code> for read-only text parameters.</li>
          </ul>
        </div>
      `,
      challenges: [
        {
          id: 'c1-borrow-read',
          shortLabel: '1. Basics',
          title: 'Challenge 1: Borrow Instead of Moving',
          kind: 'Basics',
          prompt: 'Change print_length so it borrows a &str reference instead of taking ownership of String, and pass &word in main so both lines print.',
          hint: 'Change "fn print_length(s: String)" to "fn print_length(s: &str)", and call "print_length(&word);" in main.',
          expectedContains: ['Length: 4', 'Still own: Rust'],
          starterCode: `fn print_length(s: String) {
    println!("Length: {}", s.len());
}

fn main() {
    let word = String::from("Rust");
    print_length(word);
    println!("Still own: {}", word);
}
`,
          solutionCode: `fn print_length(s: &str) {
    println!("Length: {}", s.len());
}

fn main() {
    let word = String::from("Rust");
    print_length(&word);
    println!("Still own: {}", word);
}
`,
        },
        {
          id: 'c2-mut-borrow',
          shortLabel: '2. Practice',
          title: 'Challenge 2: Modify Text Through a Mutable Reference',
          kind: 'Practice',
          prompt: 'Complete append_world(text: &mut String) so it appends " world" in place, printing: Result: hello world',
          hint: 'Inside append_world, write: text.push_str(" world"); and in main pass &mut s.',
          expectedContains: ['Result: hello world'],
          starterCode: `fn append_world(text: &mut String) {
    // Push " world" onto text
}

fn main() {
    let mut s = String::from("hello");
    append_world(&mut s);
    println!("Result: {}", s);
}
`,
          solutionCode: `fn append_world(text: &mut String) {
    text.push_str(" world");
}

fn main() {
    let mut s = String::from("hello");
    append_world(&mut s);
    println!("Result: {}", s);
}
`,
        },
        {
          id: 'c3-http-slice',
          shortLabel: '3. HTTP Server',
          title: 'Challenge 3: Slice an HTTP Request Line Without Copying',
          kind: 'HTTP Server',
          prompt: 'The first line of an HTTP request looks like "GET /hello HTTP/1.1". Complete extract_path(line: &str) -> &str using line.split_whitespace() so it returns the second word ("/hello") as a borrowed &str slice.',
          hint: 'parts.next() gets the first word ("GET"). Calling parts.next().unwrap_or("/") a second time gets the second word ("/hello")!',
          expectedContains: ['Requested path: /hello'],
          starterCode: `fn extract_path(line: &str) -> &str {
    // split_whitespace() yields each word separated by spaces
    let mut parts = line.split_whitespace();
    let _method = parts.next(); // Skips "GET"
    // Return the next word from parts, or "/" if missing:
    ""
}

fn main() {
    let request_line = String::from("GET /hello HTTP/1.1");
    let path = extract_path(&request_line);
    println!("Requested path: {}", path);
}
`,
          solutionCode: `fn extract_path(line: &str) -> &str {
    let mut parts = line.split_whitespace();
    let _method = parts.next();
    parts.next().unwrap_or("/")
}

fn main() {
    let request_line = String::from("GET /hello HTTP/1.1");
    let path = extract_path(&request_line);
    println!("Requested path: {}", path);
}
`,
        },
      ],
    },
  ],
};
