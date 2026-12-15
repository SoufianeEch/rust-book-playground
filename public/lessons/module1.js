export const MODULE_1 = {
  id: 'foundations',
  title: 'Module 1: First Steps & Syntax (Ch. 1 & 3)',
  lessons: [
    {
      id: 'hello-rustc',
      title: '1. Anatomy of a Rust Program & rustc',
      estimatedMinutes: 10,
      references: [
        { label: 'The Rust Book: Ch. 1.2 Hello, World!', url: 'https://doc.rust-lang.org/book/ch01-02-hello-world.html' },
        { label: 'rustc Book: What is rustc?', url: 'https://doc.rust-lang.org/stable/rustc/what-is-rustc.html' },
        { label: 'rustc Book: Command-line Arguments', url: 'https://doc.rust-lang.org/stable/rustc/command-line-arguments.html' },
      ],
      summary: 'Read your very first lines of Rust line by line, learn what every symbol means, and see how rustc turns text into a real executable program.',
      examples: [
        {
          id: 'ex-hello',
          code: `// Lines starting with two slashes are comments. rustc ignores them.
fn main() {
    println!("Hello, world!");
    println!("My lucky number is {}", 7);
}
`,
        },
      ],
      contentHtml: `
        <div class="tldr-box">
          <span class="tldr-label">What You'll Learn</span>
          <ul>
            <li>How <code>rustc</code> compiles a <code>.rs</code> file into a native binary.</li>
            <li>What every symbol in <code>fn main()</code> and <code>println!</code> means.</li>
            <li>How <code>{}</code> placeholders insert values into printed text.</li>
          </ul>
        </div>

        <p>Unlike Python or JavaScript, Rust does not run line by line through an interpreter. A compiler named <code>rustc</code> reads your <code>.rs</code> file, checks it for mistakes, and turns it directly into fast machine code.</p>

        <h3>Line-by-Line Syntax Breakdown</h3>
        <p>Here is the classic first program from Chapter 1.2 of <em>The Rust Programming Language</em>:</p>

        <div class="example-box">
          <div class="example-head">
            <span class="example-label">Example: Hello World &amp; Placeholders</span>
            <button class="try-example-btn" type="button" data-example-id="ex-hello">
              <i class="ph ph-play"></i> Load in editor
            </button>
          </div>
          <pre><code>fn main() {
    println!("Hello, world!");
    println!("My lucky number is {}", 7);
}</code></pre>
        </div>

        <p>Every symbol here has one clear job:</p>
        <table class="syntax-table">
          <thead>
            <tr>
              <th>Syntax</th>
              <th>What it means</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>fn</code></td>
              <td>Short for <strong>function</strong>. Starts a named block of runnable code.</td>
            </tr>
            <tr>
              <td><code>main</code></td>
              <td>A special entry-point name. <code>fn main()</code> is always the first code that runs.</td>
            </tr>
            <tr>
              <td><code>()</code></td>
              <td>Lists function inputs (parameters). Empty <code>()</code> means zero inputs.</td>
            </tr>
            <tr>
              <td><code>{ ... }</code></td>
              <td>Curly brackets wrap the body of the function.</td>
            </tr>
            <tr>
              <td><code>println!</code></td>
              <td>Prints a line of text. The <code>!</code> marks a <strong>macro</strong> (not a normal function), so Rust checks your <code>{}</code> placeholders at compile time.</td>
            </tr>
            <tr>
              <td><code>"Hello"</code></td>
              <td>Double quotes create text. Single quotes like <code>'a'</code> are only for one character.</td>
            </tr>
            <tr>
              <td><code>{}</code></td>
              <td>A placeholder slot inside <code>println!</code> replaced by the value after the comma.</td>
            </tr>
            <tr>
              <td><code>;</code></td>
              <td>Marks the end of a statement.</td>
            </tr>
          </tbody>
        </table>

        <h3>How rustc Compiles Your File</h3>
        <p>When you click <strong>Run</strong>, this playground saves your code to <code>main.rs</code> and invokes:</p>
        <pre><code class="no-highlight">rustc main.rs --edition=2021 -C opt-level=0 -o main</code></pre>
        <ul>
          <li><code>--edition=2021</code> selects the Rust language edition.</li>
          <li><code>-C opt-level=0</code> compiles fast with zero optimizations (use <code>3</code> for release speed).</li>
          <li><code>-o main</code> names the compiled binary executable.</li>
        </ul>

        <div class="recap-box">
          <span class="tldr-label">Quick Recap</span>
          <ul>
            <li>Every executable starts at <code>fn main() { ... }</code>.</li>
            <li>Use <code>println!("text {}", value);</code> with <code>!</code> and a trailing <code>;</code>.</li>
          </ul>
        </div>
      `,
      challenges: [
        {
          id: 'c1-greeting',
          shortLabel: '1. Basics',
          title: 'Challenge 1: Print Your First Line',
          kind: 'Basics',
          prompt: 'Use println! inside main() to print the exact sentence: Hello, Rust!',
          hint: 'Write println!("Hello, Rust!"); inside the curly braces of fn main(). Remember the exclamation mark and the semicolon at the end.',
          expectedContains: ['Hello, Rust!'],
          starterCode: `fn main() {
    // Write your println! statement on the next line:
    
}
`,
          solutionCode: `fn main() {
    println!("Hello, Rust!");
}
`,
        },
        {
          id: 'c2-placeholders',
          shortLabel: '2. Practice',
          title: 'Challenge 2: Fill in Placeholders with {}',
          kind: 'Practice',
          prompt: 'Use {} placeholders inside println! to print: I have 3 apples and 5 oranges',
          hint: 'You can use two {} slots in one string: println!("I have {} apples and {} oranges", 3, 5);',
          expectedContains: ['I have 3 apples and 5 oranges'],
          starterCode: `fn main() {
    // Print "I have 3 apples and 5 oranges" using {} placeholders for 3 and 5
    println!("I have {} apples", 3);
}
`,
          solutionCode: `fn main() {
    println!("I have {} apples and {} oranges", 3, 5);
}
`,
        },
        {
          id: 'c3-server-banner',
          shortLabel: '3. HTTP Server',
          title: 'Challenge 3: Print a Web Server Startup Log',
          kind: 'HTTP Server',
          prompt: 'When a web server starts, it logs the address and port it listens on. Use println! with two {} placeholders ("127.0.0.1" and 8080) to print: Server listening on 127.0.0.1:8080',
          hint: 'Write println!("Server listening on {}:{}", "127.0.0.1", 8080);',
          expectedContains: ['Server listening on 127.0.0.1:8080'],
          starterCode: `fn main() {
    // Use {}:{} placeholders with "127.0.0.1" and 8080
    println!("Starting server...");
}
`,
          solutionCode: `fn main() {
    println!("Starting server...");
    println!("Server listening on {}:{}", "127.0.0.1", 8080);
}
`,
        },
      ],
    },
    {
      id: 'variables-types',
      title: '2. Variables, Mutability & Data Types',
      estimatedMinutes: 12,
      references: [
        { label: 'The Rust Book: Ch. 3.1 Variables and Mutability', url: 'https://doc.rust-lang.org/book/ch03-01-variables-and-mutability.html' },
        { label: 'The Rust Book: Ch. 3.2 Data Types', url: 'https://doc.rust-lang.org/book/ch03-02-data-types.html' },
      ],
      summary: 'Learn how let, mut, shadowing, constants, and basic types (integers, floats, booleans, tuples, and arrays) work in Rust.',
      examples: [
        {
          id: 'ex-vars',
          code: `fn main() {
    // Immutable variable (cannot be reassigned)
    let apples = 5;

    // Mutable variable (can be changed because of "mut")
    let mut score = 10;
    score = score + 5;

    // Shadowing: creating a brand new variable with the same name using "let"
    let spaces = "   ";
    let spaces = spaces.len(); // Changed from text to a number!

    println!("apples: {}, score: {}, spaces: {}", apples, score, spaces);
}
`,
        },
        {
          id: 'ex-types',
          code: `const MAX_POINTS: u32 = 100_000;

fn main() {
    let temperature: i32 = -4;       // Signed integer (can be negative)
    let age: u8 = 25;                // Unsigned 8-bit integer (0 to 255)
    let price: f64 = 19.99;          // 64-bit floating point decimal
    let is_ready: bool = true;       // Boolean (true or false)
    let grade: char = 'A';           // Single Unicode character (single quotes!)

    // Tuple: fixed group of values that can have different types
    let person: (&str, u8) = ("Alice", 25);
    println!("Name: {}, Age: {}", person.0, person.1);

    // Array: fixed-length list where every item has the exact same type
    let primes: [i32; 3] = [2, 3, 5];
    println!("First prime: {}, Max: {}", primes[0], MAX_POINTS);
    println!("temp={}, age={}, price={}, ready={}, grade={}", temperature, age, price, is_ready, grade);
}
`,
        },
      ],
      contentHtml: `
        <div class="tldr-box">
          <span class="tldr-label">What You'll Learn</span>
          <ul>
            <li>Why variables are immutable by default and when to add <code>mut</code>.</li>
            <li>How shadowing and <code>const</code> differ from mutable variables.</li>
            <li>Core scalar types (<code>i32</code>, <code>u16</code>, <code>usize</code>, <code>bool</code>), tuples, and arrays.</li>
          </ul>
        </div>

        <p>In Chapter 3 of The Rust Book, one rule stands out right away: <strong>variables in Rust are immutable (unchangeable) by default.</strong> If you want a variable to change later, you opt in explicitly with <code>mut</code>.</p>

        <div class="compare-grid">
          <div class="compare-card bad">
            <div class="compare-head"><i class="ph ph-x-circle"></i> Won't compile</div>
            <pre><code>let x = 5;
x = 6; // Error: immutable!</code></pre>
          </div>
          <div class="compare-card good">
            <div class="compare-head"><i class="ph ph-check-circle"></i> Compiles</div>
            <pre><code>let mut x = 5;
x = 6; // Allowed with mut</code></pre>
          </div>
        </div>

        <h3>Shadowing vs. <code>mut</code></h3>
        <p>Writing <code>let</code> again with the same variable name creates a brand new variable, called <strong>shadowing</strong>. Unlike <code>mut</code>, shadowing even lets you change the data type (for example, turning <code>"   "</code> into its length <code>3</code>).</p>

        <div class="example-box">
          <div class="example-head">
            <span class="example-label">Example: let, let mut, and Shadowing</span>
            <button class="try-example-btn" type="button" data-example-id="ex-vars">
              <i class="ph ph-play"></i> Load in editor
            </button>
          </div>
          <pre><code>let mut score = 10;
score = score + 5; // Mutating the same variable

let spaces = "   ";
let spaces = spaces.len(); // Shadowing with a new let</code></pre>
        </div>

        <h3>Constants (<code>const</code>)</h3>
        <p>Constants are permanently immutable values known at compile time. Write them in <code>SCREAMING_SNAKE_CASE</code> and always include a type annotation, like <code>const MAX_USERS: u32 = 100;</code>.</p>

        <h3>Core Data Types</h3>
        <p>Rust is statically typed, so <code>rustc</code> knows every variable's type before running. You can let Rust infer the type, or annotate it as <code>let name: Type = value;</code>.</p>
        <table class="syntax-table">
          <thead>
            <tr>
              <th>Type</th>
              <th>What it stores</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>i32</code>, <code>i64</code></td>
              <td>Signed whole numbers (negative or positive). <code>i32</code> is the default.</td>
            </tr>
            <tr>
              <td><code>u8</code>, <code>u16</code>, <code>usize</code></td>
              <td>Unsigned whole numbers (<code>0</code> and up). <code>u16</code> (0 to 65,535) fits TCP ports; <code>usize</code> is used for lengths and array indexes.</td>
            </tr>
            <tr>
              <td><code>f64</code>, <code>bool</code>, <code>char</code></td>
              <td>Decimals (<code>3.14</code>), booleans (<code>true</code>/<code>false</code>), and single characters (<code>'A'</code>).</td>
            </tr>
            <tr>
              <td><code>(&amp;str, u8)</code></td>
              <td><strong>Tuple</strong>: fixed group of mixed types. Access with <code>pair.0</code>, <code>pair.1</code>.</td>
            </tr>
            <tr>
              <td><code>[i32; 3]</code></td>
              <td><strong>Array</strong>: fixed-size list of one type. Access with <code>arr[0]</code>.</td>
            </tr>
          </tbody>
        </table>

        <div class="example-box">
          <div class="example-head">
            <span class="example-label">Example: Scalar Types, Tuples &amp; Arrays</span>
            <button class="try-example-btn" type="button" data-example-id="ex-types">
              <i class="ph ph-play"></i> Load in editor
            </button>
          </div>
          <pre><code>let person: (&amp;str, u8) = ("Alice", 25);
let primes: [i32; 3] = [2, 3, 5];</code></pre>
        </div>

        <div class="recap-box">
          <span class="tldr-label">Quick Recap</span>
          <ul>
            <li><code>let x = 5;</code> is immutable; <code>let mut x = 5;</code> can be reassigned.</li>
            <li><code>const NAME: Type = val;</code> requires an explicit type.</li>
            <li>Tuples use dot indexes (<code>t.0</code>); arrays use brackets (<code>a[0]</code>).</li>
          </ul>
        </div>
      `,
      challenges: [
        {
          id: 'c1-mut',
          shortLabel: '1. Basics',
          title: 'Challenge 1: Fix an Immutable Variable',
          kind: 'Basics',
          prompt: 'Run the starter code to see rustc report an immutability error. Then make cups_of_coffee mutable so it increases from 1 to 2 and prints: Cups of coffee: 2',
          hint: 'Change "let cups_of_coffee = 1;" to "let mut cups_of_coffee = 1;".',
          expectedContains: ['Cups of coffee: 2'],
          starterCode: `fn main() {
    let cups_of_coffee = 1;
    cups_of_coffee = cups_of_coffee + 1;
    println!("Cups of coffee: {}", cups_of_coffee);
}
`,
          solutionCode: `fn main() {
    let mut cups_of_coffee = 1;
    cups_of_coffee = cups_of_coffee + 1;
    println!("Cups of coffee: {}", cups_of_coffee);
}
`,
        },
        {
          id: 'c2-tuples-arrays',
          shortLabel: '2. Practice',
          title: 'Challenge 2: Unpack a Tuple and Index an Array',
          kind: 'Practice',
          prompt: 'Given the tuple book = ("The Rust Book", 20) and array ratings = [5, 4, 5], print: Title: The Rust Book, Chapters: 20, First rating: 5',
          hint: 'Use book.0 for the title, book.1 for the chapter count, and ratings[0] for the first item in the array.',
          expectedContains: ['Title: The Rust Book, Chapters: 20, First rating: 5'],
          starterCode: `fn main() {
    let book: (&str, u32) = ("The Rust Book", 20);
    let ratings: [i32; 3] = [5, 4, 5];

    // Replace the blanks using book.0, book.1, and ratings[0]
    println!("Title: {}, Chapters: {}, First rating: {}", "TODO", 0, 0);
}
`,
          solutionCode: `fn main() {
    let book: (&str, u32) = ("The Rust Book", 20);
    let ratings: [i32; 3] = [5, 4, 5];

    println!("Title: {}, Chapters: {}, First rating: {}", book.0, book.1, ratings[0]);
}
`,
        },
        {
          id: 'c3-server-config',
          shortLabel: '3. HTTP Server',
          title: 'Challenge 3: Server Port Constant & Connection Counter',
          kind: 'HTTP Server',
          prompt: 'Define a constant PORT of type u16 equal to 7878. Inside main, create a mutable counter active_clients: usize starting at 0, add 1 to it, and print: Port: 7878 | Active clients: 1',
          hint: 'Write "const PORT: u16 = 7878;" at the top, and "let mut active_clients: usize = 0;" inside main, then "active_clients += 1;".',
          expectedContains: ['Port: 7878 | Active clients: 1'],
          starterCode: `// 1. Define const PORT: u16 = 7878;

fn main() {
    // 2. Create a mutable active_clients: usize starting at 0 and add 1
    let active_clients: usize = 0;

    println!("Port: {} | Active clients: {}", 0, active_clients);
}
`,
          solutionCode: `const PORT: u16 = 7878;

fn main() {
    let mut active_clients: usize = 0;
    active_clients += 1;

    println!("Port: {} | Active clients: {}", PORT, active_clients);
}
`,
        },
      ],
    },
    {
      id: 'functions-control-flow',
      title: '3. Functions, Expressions & Control Flow',
      estimatedMinutes: 14,
      references: [
        { label: 'The Rust Book: Ch. 3.3 Functions', url: 'https://doc.rust-lang.org/book/ch03-03-how-functions-work.html' },
        { label: 'The Rust Book: Ch. 3.5 Control Flow', url: 'https://doc.rust-lang.org/book/ch03-05-control-flow.html' },
      ],
      summary: 'Write your own functions, learn the crucial difference between statements and expressions (when to omit the semicolon!), and use if/else and loops.',
      examples: [
        {
          id: 'ex-fn-expr',
          code: `// Parameters MUST list their types: a: i32, b: i32
// The arrow -> i32 declares the type of value returned
fn add(a: i32, b: i32) -> i32 {
    a + b // Notice: NO semicolon here! That makes this the returned value.
}

fn main() {
    let sum = add(4, 6);
    println!("4 + 6 = {}", sum);
}
`,
        },
        {
          id: 'ex-control',
          code: `fn main() {
    let temperature = 28;

    // In Rust, "if" does NOT need parentheses around the condition.
    // Because "if / else" is an expression, it can return a value into a variable!
    let weather = if temperature > 25 {
        "warm"
    } else {
        "cool"
    };
    println!("Today is {}", weather);

    // A "for" loop over a range: 1..=3 means 1, 2, and 3 (inclusive)
    for step in 1..=3 {
        println!("Step {}", step);
    }
}
`,
        },
      ],
      contentHtml: `
        <div class="tldr-box">
          <span class="tldr-label">What You'll Learn</span>
          <ul>
            <li>How to write function parameters and return types with <code>-&gt;</code>.</li>
            <li>Why omitting the final semicolon <code>;</code> returns a value.</li>
            <li>How <code>if / else</code> expressions and <code>for</code>, <code>while</code>, and <code>loop</code> work.</li>
          </ul>
        </div>

        <h3>Function Parameters &amp; Return Types</h3>
        <p>Every parameter in a Rust function must declare its type after a colon. If the function returns a value, write <code>-&gt;</code> followed by the return type.</p>

        <div class="example-box">
          <div class="example-head">
            <span class="example-label">Example: Function Parameters &amp; Expression Return</span>
            <button class="try-example-btn" type="button" data-example-id="ex-fn-expr">
              <i class="ph ph-play"></i> Load in editor
            </button>
          </div>
          <pre><code>fn add(a: i32, b: i32) -&gt; i32 {
    a + b // No semicolon means return a + b
}</code></pre>
        </div>

        <h3>The Semicolon Rule: Statements vs. Expressions</h3>
        <p>A <strong>statement</strong> performs an action and returns nothing (<code>()</code>). An <strong>expression</strong> evaluates to a value. In Rust, the final expression in a block is automatically returned <em>only when it has no trailing semicolon</em>.</p>

        <div class="compare-grid">
          <div class="compare-card bad">
            <div class="compare-head"><i class="ph ph-x-circle"></i> Won't compile</div>
            <pre><code>fn plus_one(x: i32) -&gt; i32 {
    x + 1; // Semicolon returns ()!
}</code></pre>
          </div>
          <div class="compare-card good">
            <div class="compare-head"><i class="ph ph-check-circle"></i> Compiles</div>
            <pre><code>fn plus_one(x: i32) -&gt; i32 {
    x + 1  // Returns i32
}</code></pre>
          </div>
        </div>

        <h3><code>if / else</code> Expressions &amp; Loops</h3>
        <p>In Rust, <code>if</code> conditions do not need parentheses and must evaluate to a real <code>bool</code>. Because <code>if / else</code> is an expression, you can assign its result directly to a <code>let</code> variable.</p>

        <table class="syntax-table">
          <thead>
            <tr>
              <th>Loop</th>
              <th>When to use it</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>for x in 1..=4</code></td>
              <td>Safest and most common loop. <code>1..4</code> is 1, 2, 3; <code>1..=4</code> includes 4.</td>
            </tr>
            <tr>
              <td><code>while cond</code></td>
              <td>Repeats while a boolean condition stays <code>true</code>.</td>
            </tr>
            <tr>
              <td><code>loop { ... }</code></td>
              <td>Repeats forever until <code>break;</code>. Used for server accept loops.</td>
            </tr>
          </tbody>
        </table>

        <div class="example-box">
          <div class="example-head">
            <span class="example-label">Example: if/else Expressions &amp; for Ranges</span>
            <button class="try-example-btn" type="button" data-example-id="ex-control">
              <i class="ph ph-play"></i> Load in editor
            </button>
          </div>
          <pre><code>let weather = if temperature &gt; 25 { "warm" } else { "cool" };
for step in 1..=3 {
    println!("Step {}", step);
}</code></pre>
        </div>

        <div class="recap-box">
          <span class="tldr-label">Quick Recap</span>
          <ul>
            <li>Function signature: <code>fn name(param: Type) -&gt; ReturnType { expr }</code>.</li>
            <li>No semicolon on the final expression returns it.</li>
            <li><code>for n in 1..=5</code> loops inclusively from 1 through 5.</li>
          </ul>
        </div>
      `,
      challenges: [
        {
          id: 'c1-square',
          shortLabel: '1. Basics',
          title: 'Challenge 1: Write a Function That Doubles a Number',
          kind: 'Basics',
          prompt: 'Complete the function double(n: i32) -> i32 so it returns n multiplied by 2 (remember: no semicolon on the returned expression!), printing: Double 7 is 14',
          hint: 'Inside fn double(n: i32) -> i32, write: n * 2 (without a semicolon).',
          expectedContains: ['Double 7 is 14'],
          starterCode: `fn double(n: i32) -> i32 {
    // Return n * 2 without a trailing semicolon
    0
}

fn main() {
    println!("Double 7 is {}", double(7));
}
`,
          solutionCode: `fn double(n: i32) -> i32 {
    n * 2
}

fn main() {
    println!("Double 7 is {}", double(7));
}
`,
        },
        {
          id: 'c2-even-loop',
          shortLabel: '2. Practice',
          title: 'Challenge 2: Sum Numbers with a for Loop and if',
          kind: 'Practice',
          prompt: 'Loop over the numbers 1..=6 (1 through 6 inclusive). Add only the even numbers (where n % 2 == 0) to sum, and print: Even sum: 12',
          hint: 'Inside "for n in 1..=6", write: if n % 2 == 0 { sum += n; }',
          expectedContains: ['Even sum: 12'],
          starterCode: `fn main() {
    let mut sum = 0;

    for n in 1..=6 {
        // Add n to sum only when n % 2 == 0
    }

    println!("Even sum: {}", sum);
}
`,
          solutionCode: `fn main() {
    let mut sum = 0;

    for n in 1..=6 {
        if n % 2 == 0 {
            sum += n;
        }
    }

    println!("Even sum: {}", sum);
}
`,
        },
        {
          id: 'c3-http-status',
          shortLabel: '3. HTTP Server',
          title: 'Challenge 3: Classify HTTP Status Codes',
          kind: 'HTTP Server',
          prompt: 'Web servers send numeric status codes like 200 or 404. Complete status_text(code: u16) -> &\'static str using if / else if / else so 200 returns "OK", 404 returns "Not Found", and anything else returns "Server Error".',
          hint: 'Write: if code == 200 { "OK" } else if code == 404 { "Not Found" } else { "Server Error" }',
          expectedContains: ['200: OK', '404: Not Found', '500: Server Error'],
          starterCode: `// &'static str is the type of a hardcoded string literal like "OK"
fn status_text(code: u16) -> &'static str {
    if code == 200 {
        "OK"
    } else {
        // Add an "else if code == 404" branch and an "else" fallback
        "TODO"
    }
}

fn main() {
    for code in [200, 404, 500] {
        println!("{}: {}", code, status_text(code));
    }
}
`,
          solutionCode: `fn status_text(code: u16) -> &'static str {
    if code == 200 {
        "OK"
    } else if code == 404 {
        "Not Found"
    } else {
        "Server Error"
    }
}

fn main() {
    for code in [200, 404, 500] {
        println!("{}: {}", code, status_text(code));
    }
}
`,
        },
      ],
    },
  ],
};
