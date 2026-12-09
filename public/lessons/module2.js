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
        <p>Chapter 4 of The Rust Book covers <strong>Ownership</strong>, the single most distinctive feature of Rust. Most languages manage memory in one of two ways: either a background Garbage Collector pauses your program to clean up unused memory (Java, Go, JavaScript, Python), or the programmer has to allocate and free memory manually, risking crashes and security bugs (C, C++).</p>
        <p>Rust uses a third approach: memory is managed through a set of ownership rules checked at compile time by <code>rustc</code>. When your program runs, those checks add zero runtime slowdown.</p>

        <h3>1. Stack vs. Heap (Why <code>i32</code> and <code>String</code> Behave Differently)</h3>
        <ul>
          <li><strong>The Stack</strong> stores values whose exact size is fixed and known at compile time, like <code>i32</code>, <code>bool</code>, or hardcoded string literals like <code>"hello"</code>. Copying a 4-byte integer on the stack is instant.</li>
          <li><strong>The Heap</strong> stores data that can grow, shrink, or comes from user input at runtime (such as text typed by a user or read from a network socket). Rust's growable text type is <code>String</code>, created with <code>String::from("hello")</code>.</li>
        </ul>

        <h3>2. The Three Rules of Ownership</h3>
        <ol>
          <li>Every value in Rust has a variable called its <strong>owner</strong>.</li>
          <li>There can only be <strong>one owner at a time</strong>.</li>
          <li>When the owner goes out of scope (reaches the closing <code>}</code> of its block), Rust automatically frees (drops) the memory.</li>
        </ol>

        <h3>3. What Is a "Move"?</h3>
        <p>Watch what happens when you assign one <code>String</code> variable to another:</p>
        <pre><code>let s1 = String::from("hello");
let s2 = s1; // Ownership of the heap text MOVES from s1 to s2!
// println!("{}", s1); // Compile Error E0382: value borrowed here after move</code></pre>
        <p>Why did <code>s1</code> become invalid? If both <code>s1</code> and <code>s2</code> owned the same heap memory, then at the closing <code>}</code> Rust would try to free that exact memory <em>twice</em> (a dangerous bug called a double free). Instead, Rust invalidates <code>s1</code> as soon as ownership transfers to <code>s2</code>.</p>
        <p>The exact same move happens when you pass a <code>String</code> into a function: <code>takes_ownership(s1);</code> moves <code>s1</code> into the function parameter!</p>

        <h3>4. Keeping Access: Returning Ownership or Calling <code>.clone()</code></h3>
        <p>Before learning references in the next lesson, The Rust Book shows two basic ways to keep using heap data:</p>
        <ul>
          <li>Call <code>s1.clone()</code> to explicitly duplicate the heap data so both variables own their own independent copy.</li>
          <li>Or have a function return the <code>String</code> back out so the caller regains ownership.</li>
        </ul>

        <div class="example-box">
          <div class="example-head">
            <span class="example-label">Example: Stack Copy vs. Heap Clone</span>
            <button class="try-example-btn" type="button" data-example-id="ex-copy-vs-move">
              <i class="ph ph-play"></i> Load in editor
            </button>
          </div>
          <pre><code>let x = 5;
let y = x; // i32 implements Copy: x is still valid

let s1 = String::from("hello");
let s2 = s1.clone(); // Explicit heap copy: both s1 and s2 are valid</code></pre>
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
        <p>Cloning a <code>String</code> every time you call a helper function would waste memory and slow your program down. Chapters 4.2 and 4.3 of The Rust Book solve this cleanly with <strong>References</strong> and <strong>Slices</strong>.</p>

        <h3>1. Borrowing with <code>&amp;</code> (Shared References)</h3>
        <p>An ampersand <code>&amp;</code> creates a <strong>reference</strong>, which lets you refer to a value without taking ownership of it. The Rust Book calls the action of creating a reference <strong>borrowing</strong> (just like in real life: if someone owns a book, you can borrow it to read it, and when you finish, they still own it).</p>
        <pre><code>let s1 = String::from("hello");
let len = calculate_length(&amp;s1); // Pass &amp;s1 instead of s1
println!("{} is {} bytes", s1, len); // s1 is STILL valid here!</code></pre>

        <h3>2. Mutable References (<code>&amp;mut</code>) and the Golden Rule</h3>
        <p>Regular references (<code>&amp;T</code>) are read-only. If a function needs to modify borrowed data, the variable must be <code>let mut</code>, you pass <code>&amp;mut s</code>, and the parameter type is <code>&amp;mut String</code>.</p>
        <p>To prevent data corruption bugs at compile time, Rust enforces <strong>one golden borrowing rule</strong> at any given moment in a scope:</p>
        <ul>
          <li>You can have <strong>any number of read-only references</strong> (<code>&amp;T</code>) at the same time, <strong>OR</strong></li>
          <li>You can have <strong>at most one mutable reference</strong> (<code>&amp;mut T</code>), with zero other readers or writers active at the same time.</li>
        </ul>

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

        <h3>3. String Slices (<code>&amp;str</code>) vs. <code>String</code></h3>
        <p>Beginners often wonder: why does Rust have both <code>String</code> and <code>&amp;str</code>? Here is the exact difference:</p>
        <table class="syntax-table">
          <thead>
            <tr>
              <th>Type</th>
              <th>What it is &amp; when to use it</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>String</code></td>
              <td><strong>Owned</strong>, growable UTF-8 text stored on the heap. Use it when a struct or variable needs to own or modify the text.</td>
            </tr>
            <tr>
              <td><code>&amp;str</code></td>
              <td><strong>Borrowed string slice</strong>: a lightweight read-only view pointing to part (or all) of some UTF-8 text. String literals like <code>"hello"</code> are already <code>&amp;str</code>, and <code>&amp;my_string</code> automatically works wherever <code>&amp;str</code> is expected! That is why The Rust Book recommends taking <code>s: &amp;str</code> instead of <code>s: &amp;String</code> in function parameters.</td>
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
