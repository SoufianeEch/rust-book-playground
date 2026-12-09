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
        <p>If you have never written Rust before, start right here. Unlike Python or JavaScript, Rust does not run your code line by line through an interpreter. Instead, a compiler program named <code>rustc</code> reads your <code>.rs</code> source file, checks it for mistakes, and translates it directly into machine code that your computer processor runs natively.</p>

        <h3>Line-by-Line Syntax Breakdown</h3>
        <p>Let us look at the classic first program from Chapter 1.2 of <em>The Rust Programming Language</em> (often called The Rust Book):</p>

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

        <p>Every character here has a specific job:</p>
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
              <td>Short for <strong>function</strong>. It tells Rust you are defining a named block of runnable code.</td>
            </tr>
            <tr>
              <td><code>main</code></td>
              <td><code>main</code> is a special name. In every executable Rust program, <code>fn main()</code> is always the very first code that runs.</td>
            </tr>
            <tr>
              <td><code>()</code></td>
              <td>Parentheses list the inputs (parameters) to the function. Empty <code>()</code> means <code>main</code> takes zero inputs.</td>
            </tr>
            <tr>
              <td><code>{ ... }</code></td>
              <td>Curly brackets wrap the body of the function. Rust requires curly brackets around all function bodies.</td>
            </tr>
            <tr>
              <td><code>println!</code></td>
              <td>Prints text to the screen followed by a new line. Notice the exclamation mark <code>!</code> at the end: in Rust, <code>!</code> means you are calling a <strong>macro</strong> rather than an ordinary function. Macros generate code at compile time, which allows <code>println!</code> to accept any number of values and check your <code>{}</code> placeholders before the program ever runs.</td>
            </tr>
            <tr>
              <td><code>"Hello"</code></td>
              <td>Double quotes create a text string. (Single quotes like <code>'a'</code> are strictly for a single character, never a whole word.)</td>
            </tr>
            <tr>
              <td><code>{}</code></td>
              <td>Inside a <code>println!</code> string, empty curly braces act as a fill-in-the-blank slot. Rust replaces <code>{}</code> with the value after the comma, such as <code>7</code>.</td>
            </tr>
            <tr>
              <td><code>;</code></td>
              <td>A semicolon marks the end of a statement. Almost every action line in Rust ends with <code>;</code>.</td>
            </tr>
          </tbody>
        </table>

        <h3>How rustc Compiles Your File</h3>
        <p>When you click <strong>Run</strong> on the right, this playground saves your code to <code>main.rs</code> and runs the official compiler:</p>
        <pre><code>rustc main.rs --edition=2021 -C opt-level=0 -o main</code></pre>
        <ul>
          <li><code>--edition=2021</code> selects the Rust language edition (you can inspect or change flags using the sliders icon above the editor).</li>
          <li><code>-C opt-level=0</code> compiles quickly with zero optimizations for fast learning feedback. In real releases, <code>-C opt-level=3</code> produces maximum speed binaries.</li>
          <li><code>-o main</code> names the output executable binary <code>main</code>, which is then executed immediately.</li>
        </ul>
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
        <p>Chapter 3 of The Rust Book introduces how Rust stores values in variables. Coming from other languages, one rule surprises beginners right away: <strong>variables in Rust are immutable (unchangeable) by default.</strong></p>

        <h3>1. Creating Variables with <code>let</code> and <code>let mut</code></h3>
        <p>When you write <code>let x = 5;</code>, you bind the name <code>x</code> to the value <code>5</code>. If you later write <code>x = 6;</code>, <code>rustc</code> stops and refuses to compile. Why? Because if one part of your code assumes a value never changes, another part cannot accidentally overwrite it.</p>
        <p>When you actually want a variable to change, you add the keyword <code>mut</code> (short for mutable) right after <code>let</code>:</p>
        <pre><code>let mut x = 5;
x = 6; // Works!</code></pre>

        <h3>2. Shadowing vs. <code>mut</code></h3>
        <p>Rust also lets you declare a new variable with the same name as a previous variable by writing <code>let</code> again. The Rust Book calls this <strong>shadowing</strong>. Unlike <code>mut</code>, shadowing even lets you change the data type (for example, turning a string <code>"   "</code> into its numeric length <code>3</code>).</p>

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

        <h3>3. Constants (<code>const</code>)</h3>
        <p>Constants are values that are permanently immutable and known before the program runs. You declare them with <code>const</code> instead of <code>let</code>, write their names in <code>SCREAMING_SNAKE_CASE</code>, and you <strong>must</strong> write their data type after a colon (like <code>const MAX_USERS: u32 = 100;</code>).</p>

        <h3>4. Rust's Core Data Types</h3>
        <p>Rust is statically typed, meaning the compiler must know the type of every variable at compile time. Often Rust infers the type automatically, or you can write it explicitly as <code>let name: Type = value;</code>.</p>
        <table class="syntax-table">
          <thead>
            <tr>
              <th>Category</th>
              <th>Common Types</th>
              <th>Plain-English Explanation</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Signed Integers</td>
              <td><code>i8</code>, <code>i16</code>, <code>i32</code>, <code>i64</code></td>
              <td>Whole numbers that can be negative or positive. <code>i32</code> is Rust's default integer type.</td>
            </tr>
            <tr>
              <td>Unsigned Integers</td>
              <td><code>u8</code>, <code>u16</code>, <code>u32</code>, <code>u64</code>, <code>usize</code></td>
              <td>Whole numbers <code>0</code> and above (never negative). <code>u8</code> is a single byte (0 to 255). <code>u16</code> goes from 0 to 65,535 (the exact range of network port numbers). <code>usize</code> matches your CPU pointer size and is used for collection lengths and array indexes.</td>
            </tr>
            <tr>
              <td>Decimals &amp; Booleans</td>
              <td><code>f64</code>, <code>bool</code>, <code>char</code></td>
              <td><code>f64</code> stores decimal numbers like <code>3.14</code>. <code>bool</code> is <code>true</code> or <code>false</code>. <code>char</code> is one character in single quotes like <code>'R'</code>.</td>
            </tr>
            <tr>
              <td>Tuples</td>
              <td><code>(i32, bool)</code></td>
              <td>Groups a fixed number of values of mixed types. Access items by dot and position index: <code>pair.0</code>, <code>pair.1</code>, or unpack them with <code>let (a, b) = pair;</code>.</td>
            </tr>
            <tr>
              <td>Arrays</td>
              <td><code>[i32; 4]</code></td>
              <td>Fixed-size list where every item has the same type. Read items with square brackets starting at zero: <code>arr[0]</code>.</td>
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
        <p>In Chapters 3.3 and 3.5 of The Rust Book, you learn how to organize code into functions and make decisions with <code>if</code> and loops. One particular rule in Chapter 3.3 is essential to feeling comfortable reading Rust: <strong>Statements versus Expressions</strong>.</p>

        <h3>1. Function Parameters and Return Types</h3>
        <p>When you define a function that takes inputs, Rust requires you to write the type of every parameter after a colon. If the function gives back an answer, you write an arrow <code>-&gt;</code> followed by the return type:</p>
        <pre><code>fn plus_one(x: i32) -&gt; i32 {
    x + 1
}</code></pre>

        <h3>2. The Semicolon Rule: Statements vs. Expressions</h3>
        <p>Look closely at <code>x + 1</code> above. Why is there <strong>no semicolon</strong> at the end of that line?</p>
        <ul>
          <li>A <strong>statement</strong> performs an action and does <em>not</em> produce a value (for example, <code>let y = 6;</code>).</li>
          <li>An <strong>expression</strong> evaluates to a value (for example, <code>5 + 6</code>, or a block <code>{ ... }</code>).</li>
          <li><strong>Crucial rule:</strong> In Rust, the final expression inside a function or block is automatically returned <em>only if it has no semicolon</em>. If you put a semicolon at the end (<code>x + 1;</code>), you turn that expression into a statement that returns nothing (written <code>()</code> in Rust, called the unit type), and <code>rustc</code> will tell you the return type does not match! You can still use <code>return x + 1;</code> early in a function, but omitting the semicolon on the last line is idiomatic Rust.</li>
        </ul>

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

        <h3>3. <code>if / else</code> Conditions</h3>
        <p>In Rust, <code>if</code> checks a boolean condition (no parentheses needed around the condition):</p>
        <ul>
          <li>The condition <strong>must</strong> be a real <code>bool</code> (<code>true</code> or <code>false</code>). Unlike JavaScript or C, Rust will not automatically treat the number <code>1</code> as <code>true</code>; you write <code>if count != 0</code> explicitly.</li>
          <li>Because <code>if / else</code> is an expression, you can assign its result directly to a <code>let</code> variable, as long as both branches produce the exact same type!</li>
        </ul>

        <h3>4. Three Kinds of Loops: <code>loop</code>, <code>while</code>, and <code>for</code></h3>
        <table class="syntax-table">
          <thead>
            <tr>
              <th>Loop</th>
              <th>When to use it</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>for item in collection</code></td>
              <td>The safest and most common loop in Rust. Works on arrays <code>for n in [10, 20, 30]</code> and number ranges like <code>1..4</code> (1, 2, 3) or <code>1..=4</code> (1, 2, 3, 4).</td>
            </tr>
            <tr>
              <td><code>while condition</code></td>
              <td>Keeps repeating as long as a boolean condition remains <code>true</code>.</td>
            </tr>
            <tr>
              <td><code>loop { ... }</code></td>
              <td>Repeats forever until your code hits <code>break;</code>. Useful for server loops that wait continuously for incoming clients.</td>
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
