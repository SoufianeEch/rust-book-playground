export const MODULE_3 = {
  id: 'types-errors',
  title: 'Module 3: Structs, Enums, Collections & Errors (Ch. 5, 6, 8 & 9)',
  lessons: [
    {
      id: 'structs-methods',
      title: '6. Structs & Methods (impl)',
      estimatedMinutes: 14,
      references: [
        { label: 'The Rust Book: Ch. 5.1 Defining and Instantiating Structs', url: 'https://doc.rust-lang.org/book/ch05-01-defining-structs.html' },
        { label: 'The Rust Book: Ch. 5.2 An Example Program Using Structs', url: 'https://doc.rust-lang.org/book/ch05-02-example-structs.html' },
        { label: 'The Rust Book: Ch. 5.3 Method Syntax', url: 'https://doc.rust-lang.org/book/ch05-03-method-syntax.html' },
      ],
      summary: 'Create your own custom data types with named fields using struct, print them with #[derive(Debug)], and attach methods with impl.',
      examples: [
        {
          id: 'ex-rectangle',
          code: `// #[derive(Debug)] lets us print this struct using {:?} in println!
#[derive(Debug)]
struct Rectangle {
    width: u32,
    height: u32,
}

impl Rectangle {
    // Associated function (no self parameter), called with Rectangle::square(10)
    fn square(size: u32) -> Self {
        Self {
            width: size,
            height: size,
        }
    }

    // Method (first parameter is &self), called with rect.area()
    fn area(&self) -> u32 {
        self.width * self.height
    }
}

fn main() {
    let rect = Rectangle { width: 30, height: 50 };
    let sq = Rectangle::square(10);

    println!("rect is {:?}", rect);
    println!("rect area: {}, square area: {}", rect.area(), sq.area());
}
`,
        },
      ],
      contentHtml: `
        <div class="tldr-box">
          <span class="tldr-label">What You'll Learn</span>
          <ul>
            <li>How to group named fields into a custom <code>struct</code>.</li>
            <li>How <code>#[derive(Debug)]</code> and <code>{:?}</code> print structs.</li>
            <li>How <code>impl</code> attaches methods (<code>&amp;self</code>) and constructors (<code>Self</code>).</li>
          </ul>
        </div>

        <p>Chapter 5 of The Rust Book introduces <strong>structs</strong>. Unlike tuples where you memorize <code>.0</code> and <code>.1</code>, a <code>struct</code> gives your type a clear name and names every field.</p>

        <h3>Defining &amp; Printing a <code>struct</code></h3>
        <pre><code>#[derive(Debug)]
struct Rectangle {
    width: u32,
    height: u32,
}</code></pre>
        <p>Read fields with dot notation (<code>rect.width</code>). To modify any field, mark the whole variable <code>let mut</code>.</p>

        <div class="callout pitfall">
          <strong>Common Pitfall: Printing Custom Structs</strong>
          <code>println!("{}", rect);</code> fails on a new struct. Add <code>#[derive(Debug)]</code> above the struct and use <code>{:?}</code> instead!
        </div>

        <h3>Methods &amp; Constructors with <code>impl</code></h3>
        <table class="syntax-table">
          <thead>
            <tr>
              <th>Inside <code>impl</code></th>
              <th>How it works</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>fn area(&amp;self) -&gt; u32</code></td>
              <td><strong>Method:</strong> borrows the instance (<code>rect.area()</code>). Use <code>&amp;mut self</code> to edit fields.</td>
            </tr>
            <tr>
              <td><code>fn new(...) -&gt; Self</code></td>
              <td><strong>Associated function:</strong> no <code>self</code> parameter. Called with <code>::</code> like <code>Rectangle::square(10)</code>.</td>
            </tr>
          </tbody>
        </table>

        <div class="example-box">
          <div class="example-head">
            <span class="example-label">Example: The Rust Book's Rectangle Struct</span>
            <button class="try-example-btn" type="button" data-example-id="ex-rectangle">
              <i class="ph ph-play"></i> Load in editor
            </button>
          </div>
          <pre><code>let rect = Rectangle { width: 30, height: 50 };
println!("rect area: {}", rect.area());</code></pre>
        </div>

        <div class="recap-box">
          <span class="tldr-label">Quick Recap</span>
          <ul>
            <li>Define fields with <code>struct Name { field: Type }</code>.</li>
            <li>Attach methods in <code>impl Name { fn m(&amp;self) { ... } }</code>.</li>
          </ul>
        </div>
      `,
      challenges: [
        {
          id: 'c1-book-struct',
          shortLabel: '1. Basics',
          title: 'Challenge 1: Create and Read a Struct Instance',
          kind: 'Basics',
          prompt: 'Create an instance of Book with title: String::from("Rust in Action") and pages: 456, then print: Rust in Action has 456 pages',
          hint: 'Write: let b = Book { title: String::from("Rust in Action"), pages: 456 }; and print b.title and b.pages.',
          expectedContains: ['Rust in Action has 456 pages'],
          starterCode: `struct Book {
    title: String,
    pages: u32,
}

fn main() {
    // Create a Book instance and print "<title> has <pages> pages"
}
`,
          solutionCode: `struct Book {
    title: String,
    pages: u32,
}

fn main() {
    let b = Book {
        title: String::from("Rust in Action"),
        pages: 456,
    };
    println!("{} has {} pages", b.title, b.pages);
}
`,
        },
        {
          id: 'c2-rect-method',
          shortLabel: '2. Practice',
          title: 'Challenge 2: Add a Method Using &self',
          kind: 'Practice',
          prompt: 'Inside impl Rectangle, complete perimeter(&self) -> u32 so it returns 2 * (self.width + self.height), printing: Perimeter: 26',
          hint: 'Replace 0 inside perimeter(&self) with 2 * (self.width + self.height)',
          expectedContains: ['Perimeter: 26'],
          starterCode: `struct Rectangle {
    width: u32,
    height: u32,
}

impl Rectangle {
    fn perimeter(&self) -> u32 {
        // Return 2 * (self.width + self.height)
        0
    }
}

fn main() {
    let r = Rectangle { width: 5, height: 8 };
    println!("Perimeter: {}", r.perimeter());
}
`,
          solutionCode: `struct Rectangle {
    width: u32,
    height: u32,
}

impl Rectangle {
    fn perimeter(&self) -> u32 {
        2 * (self.width + self.height)
    }
}

fn main() {
    let r = Rectangle { width: 5, height: 8 };
    println!("Perimeter: {}", r.perimeter());
}
`,
        },
        {
          id: 'c3-http-response-struct',
          shortLabel: '3. HTTP Server',
          title: 'Challenge 3: Format an HttpResponse Struct with format!',
          kind: 'HTTP Server',
          prompt: 'The format! macro works just like println!, except it returns a new String instead of printing. Implement HttpResponse::to_raw(&self) -> String so it formats: "HTTP/1.1 <status> OK\\r\\nContent-Length: <len>\\r\\n\\r\\n<body>".',
          hint: 'Use format!("HTTP/1.1 {} OK\\r\\nContent-Length: {}\\r\\n\\r\\n{}", self.status, self.body.len(), self.body)',
          expectedContains: ['HTTP/1.1 200 OK', 'Content-Length: 5', 'Hello'],
          starterCode: `struct HttpResponse {
    status: u16,
    body: String,
}

impl HttpResponse {
    fn ok(text: &str) -> Self {
        Self {
            status: 200,
            body: String::from(text),
        }
    }

    fn to_raw(&self) -> String {
        // Use format! with self.status, self.body.len(), and self.body
        String::from("TODO")
    }
}

fn main() {
    let res = HttpResponse::ok("Hello");
    println!("{}", res.to_raw());
}
`,
          solutionCode: `struct HttpResponse {
    status: u16,
    body: String,
}

impl HttpResponse {
    fn ok(text: &str) -> Self {
        Self {
            status: 200,
            body: String::from(text),
        }
    }

    fn to_raw(&self) -> String {
        format!(
            "HTTP/1.1 {} OK\\r\\nContent-Length: {}\\r\\n\\r\\n{}",
            self.status,
            self.body.len(),
            self.body
        )
    }
}

fn main() {
    let res = HttpResponse::ok("Hello");
    println!("{}", res.to_raw());
}
`,
        },
      ],
    },
    {
      id: 'enums-match',
      title: '7. Enums, Option<T> & Pattern Matching',
      estimatedMinutes: 15,
      references: [
        { label: 'The Rust Book: Ch. 6.1 Defining an Enum', url: 'https://doc.rust-lang.org/book/ch06-01-defining-an-enum.html' },
        { label: 'The Rust Book: Ch. 6.2 The match Control Flow Construct', url: 'https://doc.rust-lang.org/book/ch06-02-match.html' },
        { label: 'The Rust Book: Ch. 6.3 Concise Control Flow with if let', url: 'https://doc.rust-lang.org/book/ch06-03-if-let.html' },
      ],
      summary: 'Represent "one of several possible variants" with enum, replace null values safely with Option<T>, and branch cleanly with match and if let.',
      examples: [
        {
          id: 'ex-coins',
          code: `enum Coin {
    Penny,
    Nickel,
    Dime,
    Quarter,
}

fn value_in_cents(coin: Coin) -> u8 {
    match coin {
        Coin::Penny => 1,
        Coin::Nickel => 5,
        Coin::Dime => 10,
        Coin::Quarter => 25,
    }
}

fn main() {
    let my_coin = Coin::Dime;
    println!("Coin is worth {} cents", value_in_cents(my_coin));
}
`,
        },
        {
          id: 'ex-option',
          code: `fn find_nickname(user_id: u32) -> Option<&'static str> {
    if user_id == 1 {
        Some("ferris")
    } else {
        None
    }
}

fn main() {
    // Handling both Some and None with match:
    match find_nickname(1) {
        Some(name) => println!("Found nickname: {}", name),
        None => println!("No nickname set"),
    }

    // Shorthand when you only care about the Some case:
    if let Some(name) = find_nickname(99) {
        println!("Found: {}", name);
    } else {
        println!("User 99 has no nickname");
    }
}
`,
        },
      ],
      contentHtml: `
        <div class="tldr-box">
          <span class="tldr-label">What You'll Learn</span>
          <ul>
            <li>How <code>enum</code> represents one choice out of a fixed set of variants.</li>
            <li>How exhaustive <code>match</code> and <code>_</code> prevent missed cases.</li>
            <li>How <code>Option&lt;T&gt;</code> (<code>Some</code> / <code>None</code>) replaces <code>null</code> safely.</li>
          </ul>
        </div>

        <p>In Chapter 6 of The Rust Book, an <code>enum</code> lets you say a value is <strong>one of several possible variants</strong> (for example, Red, Yellow, <em>or</em> Green). Access variants with double colons like <code>Coin::Penny</code>.</p>

        <h3>Exhaustive Pattern Matching with <code>match</code></h3>
        <p>Each line inside <code>match</code> is an arm (<code>Pattern =&gt; Result,</code>). <code>rustc</code> verifies at compile time that you handled <em>every</em> variant. Use <code>_ =&gt; ...</code> as a catch-all arm.</p>

        <div class="example-box">
          <div class="example-head">
            <span class="example-label">Example: The Rust Book's Coin Enum &amp; match</span>
            <button class="try-example-btn" type="button" data-example-id="ex-coins">
              <i class="ph ph-play"></i> Load in editor
            </button>
          </div>
          <pre><code>match coin {
    Coin::Penny =&gt; 1,
    Coin::Nickel =&gt; 5,
    Coin::Dime =&gt; 10,
    Coin::Quarter =&gt; 25,
}</code></pre>
        </div>

        <h3>No <code>null</code> in Rust: Meet <code>Option&lt;T&gt;</code></h3>
        <p>Rust has no <code>null</code>. Optional values use the built-in enum <code>Option&lt;T&gt;</code>, which is either <code>Some(value)</code> or <code>None</code>.</p>
        <p>Because <code>Option&lt;i32&gt;</code> is not the same type as <code>i32</code>, you must unpack it with <code>match</code>, <code>if let Some(v) = ...</code>, or <code>.unwrap_or(default)</code> before using it.</p>

        <div class="example-box">
          <div class="example-head">
            <span class="example-label">Example: Option&lt;T&gt; with match and if let</span>
            <button class="try-example-btn" type="button" data-example-id="ex-option">
              <i class="ph ph-play"></i> Load in editor
            </button>
          </div>
          <pre><code>match find_nickname(1) {
    Some(name) =&gt; println!("Found nickname: {}", name),
    None =&gt; println!("No nickname set"),
}</code></pre>
        </div>

        <div class="recap-box">
          <span class="tldr-label">Quick Recap</span>
          <ul>
            <li><code>match</code> must cover every variant (or end with <code>_ =&gt; ...</code>).</li>
            <li><code>Option&lt;T&gt;</code> is either <code>Some(T)</code> or <code>None</code>.</li>
          </ul>
        </div>
      `,
      challenges: [
        {
          id: 'c1-traffic-light',
          shortLabel: '1. Basics',
          title: 'Challenge 1: Match a TrafficLight Enum',
          kind: 'Basics',
          prompt: 'Complete action(light: TrafficLight) -> &\'static str using match so Red returns "Stop", Yellow returns "Slow down", and Green returns "Go".',
          hint: 'Add arms for TrafficLight::Yellow => "Slow down", and TrafficLight::Green => "Go", inside match light.',
          expectedContains: ['Red: Stop', 'Yellow: Slow down', 'Green: Go'],
          starterCode: `enum TrafficLight {
    Red,
    Yellow,
    Green,
}

fn action(light: TrafficLight) -> &'static str {
    match light {
        TrafficLight::Red => "Stop",
        // Add Yellow and Green arms here
        _ => "TODO",
    }
}

fn main() {
    println!("Red: {}", action(TrafficLight::Red));
    println!("Yellow: {}", action(TrafficLight::Yellow));
    println!("Green: {}", action(TrafficLight::Green));
}
`,
          solutionCode: `enum TrafficLight {
    Red,
    Yellow,
    Green,
}

fn action(light: TrafficLight) -> &'static str {
    match light {
        TrafficLight::Red => "Stop",
        TrafficLight::Yellow => "Slow down",
        TrafficLight::Green => "Go",
    }
}

fn main() {
    println!("Red: {}", action(TrafficLight::Red));
    println!("Yellow: {}", action(TrafficLight::Yellow));
    println!("Green: {}", action(TrafficLight::Green));
}
`,
        },
        {
          id: 'c2-option-plus-one',
          shortLabel: '2. Practice',
          title: 'Challenge 2: Safely Unpack Option<i32>',
          kind: 'Practice',
          prompt: 'Just like Chapter 6.2 of The Rust Book, write plus_one(x: Option<i32>) -> Option<i32> that returns Some(n + 1) when given Some(n), and None when given None.',
          hint: 'match x { Some(n) => Some(n + 1), None => None }',
          expectedContains: ['Five plus one: Some(6)', 'Empty: None'],
          starterCode: `fn plus_one(x: Option<i32>) -> Option<i32> {
    // Match on x: turn Some(n) into Some(n + 1), and None into None
    None
}

fn main() {
    println!("Five plus one: {:?}", plus_one(Some(5)));
    println!("Empty: {:?}", plus_one(None));
}
`,
          solutionCode: `fn plus_one(x: Option<i32>) -> Option<i32> {
    match x {
        Some(n) => Some(n + 1),
        None => None,
    }
}

fn main() {
    println!("Five plus one: {:?}", plus_one(Some(5)));
    println!("Empty: {:?}", plus_one(None));
}
`,
        },
        {
          id: 'c3-http-method-enum',
          shortLabel: '3. HTTP Server',
          title: 'Challenge 3: Parse Raw Text into Option<HttpMethod>',
          kind: 'HTTP Server',
          prompt: 'Clients send HTTP methods as plain text like "GET" or "POST", or sometimes unknown text like "BREW". Complete parse_method(raw: &str) -> Option<HttpMethod> using match so "GET" returns Some(HttpMethod::Get), "POST" returns Some(HttpMethod::Post), and anything else (_) returns None.',
          hint: 'Inside match raw, add "POST" => Some(HttpMethod::Post), above _ => None.',
          expectedContains: ['Parsed: Get', 'Parsed: Post', 'Rejected: BREW'],
          starterCode: `#[derive(Debug)]
enum HttpMethod {
    Get,
    Post,
}

fn parse_method(raw: &str) -> Option<HttpMethod> {
    match raw {
        "GET" => Some(HttpMethod::Get),
        // Add "POST" arm here
        _ => None,
    }
}

fn main() {
    for token in ["GET", "POST", "BREW"] {
        match parse_method(token) {
            Some(m) => println!("Parsed: {:?}", m),
            None => println!("Rejected: {}", token),
        }
    }
}
`,
          solutionCode: `#[derive(Debug)]
enum HttpMethod {
    Get,
    Post,
}

fn parse_method(raw: &str) -> Option<HttpMethod> {
    match raw {
        "GET" => Some(HttpMethod::Get),
        "POST" => Some(HttpMethod::Post),
        _ => None,
    }
}

fn main() {
    for token in ["GET", "POST", "BREW"] {
        match parse_method(token) {
            Some(m) => println!("Parsed: {:?}", m),
            None => println!("Rejected: {}", token),
        }
    }
}
`,
        },
      ],
    },
    {
      id: 'collections-headers',
      title: '8. Collections: Vec<T> & HashMap<K, V>',
      estimatedMinutes: 14,
      references: [
        { label: 'The Rust Book: Ch. 8.1 Storing Lists of Values with Vectors', url: 'https://doc.rust-lang.org/book/ch08-01-vectors.html' },
        { label: 'The Rust Book: Ch. 8.3 Storing Keys with Associated Values in Hash Maps', url: 'https://doc.rust-lang.org/book/ch08-03-hash-maps.html' },
      ],
      summary: 'Work with growable lists (Vec) and key-value dictionaries (HashMap) from Rust’s standard library.',
      examples: [
        {
          id: 'ex-vec-map',
          code: `// Bring HashMap into scope from the standard library
use std::collections::HashMap;

fn main() {
    // 1. Vector: a growable list on the heap
    let mut fruits = vec!["apple", "banana"];
    fruits.push("cherry");
    for fruit in &fruits {
        println!("Fruit: {}", fruit);
    }

    // 2. HashMap: key -> value dictionary (like Python dict or JS Map)
    let mut scores = HashMap::new();
    scores.insert(String::from("Blue"), 10);
    scores.insert(String::from("Yellow"), 50);

    // .get("Blue") returns Option<&i32> because the key might not exist!
    if let Some(score) = scores.get("Blue") {
        println!("Blue team score: {}", score);
    }
}
`,
        },
      ],
      contentHtml: `
        <div class="tldr-box">
          <span class="tldr-label">What You'll Learn</span>
          <ul>
            <li>Growable lists with <code>Vec&lt;T&gt;</code>, <code>vec![]</code>, and <code>.push()</code>.</li>
            <li>Key-value maps with <code>use std::collections::HashMap;</code>.</li>
            <li>Splitting text lines cleanly with <code>.split_once(':')</code> and <code>.trim()</code>.</li>
          </ul>
        </div>

        <h3>Growable Lists: <code>Vec&lt;T&gt;</code></h3>
        <ul>
          <li>Create with <code>vec![1, 2, 3]</code> or <code>Vec::new()</code>, and append with <code>.push(4)</code>.</li>
          <li>Loop without moving ownership by borrowing: <code>for n in &amp;nums { ... }</code>.</li>
        </ul>

        <h3>Key-Value Maps: <code>HashMap&lt;K, V&gt;</code></h3>
        <p>Import <code>HashMap</code> at the top of your file with <code>use std::collections::HashMap;</code>. Insert entries with <code>.insert(key, val)</code> and look them up safely with <code>.get("key")</code> (which returns <code>Option&lt;&amp;V&gt;</code>).</p>

        <div class="example-box">
          <div class="example-head">
            <span class="example-label">Example: Vectors and Team Scores HashMap</span>
            <button class="try-example-btn" type="button" data-example-id="ex-vec-map">
              <i class="ph ph-play"></i> Load in editor
            </button>
          </div>
          <pre><code>let mut scores = HashMap::new();
scores.insert(String::from("Blue"), 10);</code></pre>
        </div>

        <h3>Handy String Helpers</h3>
        <ul>
          <li><code>line.split_once(':')</code> splits at the <em>first</em> colon and returns <code>Option&lt;(&amp;str, &amp;str)&gt;</code>.</li>
          <li><code>s.trim()</code> removes surrounding spaces/newlines; <code>s.to_lowercase()</code> returns a lowercase <code>String</code>.</li>
        </ul>

        <div class="recap-box">
          <span class="tldr-label">Quick Recap</span>
          <ul>
            <li><code>Vec</code> grows with <code>.push()</code>; <code>HashMap</code> stores pairs with <code>.insert(k, v)</code>.</li>
            <li>Both <code>vec.get(i)</code> and <code>map.get(k)</code> return <code>Option</code> so lookups never crash.</li>
          </ul>
        </div>
      `,
      challenges: [
        {
          id: 'c1-vec-push',
          shortLabel: '1. Basics',
          title: 'Challenge 1: Build and Sum a Vector',
          kind: 'Basics',
          prompt: 'Push 30 onto the mutable vector numbers (which already has 10 and 20), then print its length and total sum: Count: 3, Total: 60',
          hint: 'Call numbers.push(30); then loop "for n in &numbers { total += n; }" and use numbers.len().',
          expectedContains: ['Count: 3, Total: 60'],
          starterCode: `fn main() {
    let mut numbers = vec![10, 20];
    // 1. Push 30 onto numbers
    
    let mut total = 0;
    for n in &numbers {
        total += n;
    }

    println!("Count: {}, Total: {}", numbers.len(), total);
}
`,
          solutionCode: `fn main() {
    let mut numbers = vec![10, 20];
    numbers.push(30);

    let mut total = 0;
    for n in &numbers {
        total += n;
    }

    println!("Count: {}, Total: {}", numbers.len(), total);
}
`,
        },
        {
          id: 'c2-hashmap-scores',
          shortLabel: '2. Practice',
          title: 'Challenge 2: Insert and Look Up in a HashMap',
          kind: 'Practice',
          prompt: 'Insert ("Alice", 95) and ("Bob", 88) into grades, then look up "Alice" with .get("Alice") so it prints: Alice scored 95',
          hint: 'Call grades.insert("Alice", 95); and grades.insert("Bob", 88); before the if let lookup.',
          expectedContains: ['Alice scored 95'],
          starterCode: `use std::collections::HashMap;

fn main() {
    let mut grades = HashMap::new();
    // Insert ("Alice", 95) and ("Bob", 88)

    if let Some(score) = grades.get("Alice") {
        println!("Alice scored {}", score);
    }
}
`,
          solutionCode: `use std::collections::HashMap;

fn main() {
    let mut grades = HashMap::new();
    grades.insert("Alice", 95);
    grades.insert("Bob", 88);

    if let Some(score) = grades.get("Alice") {
        println!("Alice scored {}", score);
    }
}
`,
        },
        {
          id: 'c3-http-headers',
          shortLabel: '3. HTTP Server',
          title: 'Challenge 3: Parse HTTP Header Lines into a HashMap',
          kind: 'HTTP Server',
          prompt: 'Browsers send HTTP headers as lines like "Host: localhost:8080". Complete parse_headers so each line is split with line.split_once(\':\') and stored in the HashMap with a lowercased, trimmed key and a trimmed value.',
          hint: 'if let Some((k, v)) = line.split_once(\':\') { map.insert(k.trim().to_lowercase(), v.trim().to_string()); }',
          expectedContains: ['host => localhost:8080', 'accept => text/html'],
          starterCode: `use std::collections::HashMap;

fn parse_headers(lines: &[&str]) -> HashMap<String, String> {
    let mut map = HashMap::new();
    for line in lines {
        // Use if let Some((k, v)) = line.split_once(':')
        // Insert k.trim().to_lowercase() and v.trim().to_string()
        let _ = line;
    }
    map
}

fn main() {
    let raw = vec!["Host: localhost:8080", "Accept: text/html"];
    let headers = parse_headers(&raw);

    println!("host => {}", headers.get("host").map(String::as_str).unwrap_or("?"));
    println!("accept => {}", headers.get("accept").map(String::as_str).unwrap_or("?"));
}
`,
          solutionCode: `use std::collections::HashMap;

fn parse_headers(lines: &[&str]) -> HashMap<String, String> {
    let mut map = HashMap::new();
    for line in lines {
        if let Some((k, v)) = line.split_once(':') {
            map.insert(k.trim().to_lowercase(), v.trim().to_string());
        }
    }
    map
}

fn main() {
    let raw = vec!["Host: localhost:8080", "Accept: text/html"];
    let headers = parse_headers(&raw);

    println!("host => {}", headers.get("host").map(String::as_str).unwrap_or("?"));
    println!("accept => {}", headers.get("accept").map(String::as_str).unwrap_or("?"));
}
`,
        },
      ],
    },
    {
      id: 'error-handling',
      title: '9. Error Handling: Result<T, E> & the ? Operator',
      estimatedMinutes: 15,
      references: [
        { label: 'The Rust Book: Ch. 9.1 Unrecoverable Errors with panic!', url: 'https://doc.rust-lang.org/book/ch09-01-unrecoverable-errors-with-panic.html' },
        { label: 'The Rust Book: Ch. 9.2 Recoverable Errors with Result', url: 'https://doc.rust-lang.org/book/ch09-02-recoverable-errors-with-result.html' },
      ],
      summary: 'Distinguish crashes (panic!) from recoverable errors (Result<T, E>), and propagate errors cleanly in one character with ?.',
      examples: [
        {
          id: 'ex-result',
          code: `fn safe_divide(a: i32, b: i32) -> Result<i32, String> {
    if b == 0 {
        Err(String::from("Cannot divide by zero"))
    } else {
        Ok(a / b)
    }
}

// Using the ? operator: if safe_divide returns Err, double_quotient
// immediately returns that same Err! If Ok(val), ? unwraps val into q.
fn double_quotient(a: i32, b: i32) -> Result<i32, String> {
    let q = safe_divide(a, b)?;
    Ok(q * 2)
}

fn main() {
    println!("20 / 5 * 2 = {:?}", double_quotient(20, 5));
    println!("20 / 0 * 2 = {:?}", double_quotient(20, 0));
}
`,
        },
      ],
      contentHtml: `
        <div class="tldr-box">
          <span class="tldr-label">What You'll Learn</span>
          <ul>
            <li>Why Rust uses <code>Result&lt;T, E&gt;</code> instead of <code>try / catch</code>.</li>
            <li>When to use <code>.unwrap()</code> / <code>.expect()</code> vs. proper error handling.</li>
            <li>How the <code>?</code> operator propagates errors in one character.</li>
          </ul>
        </div>

        <h3><code>Result&lt;T, E&gt;</code> Is Just an Enum</h3>
        <p>Chapter 9 of The Rust Book splits errors into crashes (<code>panic!</code>) and recoverable errors using <code>Result&lt;T, E&gt;</code>:</p>
        <pre><code>enum Result&lt;T, E&gt; {
    Ok(T),  // Success value
    Err(E), // Error value
}</code></pre>

        <h3>The <code>?</code> Operator</h3>
        <p>Put <code>?</code> at the end of a call that returns <code>Result</code>: if it is <code>Ok(v)</code>, it unwraps <code>v</code>; if it is <code>Err(e)</code>, it immediately returns <code>Err(e)</code> from the function.</p>

        <div class="callout pitfall">
          <strong>Common Pitfall: Using <code>?</code> in <code>fn main()</code></strong>
          You can only use <code>?</code> inside a function whose own return type is <code>Result</code> (or <code>Option</code>).
        </div>

        <div class="example-box">
          <div class="example-head">
            <span class="example-label">Example: Safe Division &amp; Propagating Errors with ?</span>
            <button class="try-example-btn" type="button" data-example-id="ex-result">
              <i class="ph ph-play"></i> Load in editor
            </button>
          </div>
          <pre><code>let q = safe_divide(a, b)?;
Ok(q * 2)</code></pre>
        </div>

        <div class="recap-box">
          <span class="tldr-label">Quick Recap</span>
          <ul>
            <li>Return <code>Ok(val)</code> on success and <code>Err(err)</code> on failure.</li>
            <li>Use <code>?</code> to forward errors cleanly instead of calling <code>.unwrap()</code> on user input.</li>
          </ul>
        </div>
      `,
      challenges: [
        {
          id: 'c1-check-age',
          shortLabel: '1. Basics',
          title: 'Challenge 1: Return Ok or Err from a Function',
          kind: 'Basics',
          prompt: 'Complete check_positive(n: i32) -> Result<i32, &\'static str> so numbers greater than 0 return Ok(n) and 0 or negative numbers return Err("Must be positive").',
          hint: 'if n > 0 { Ok(n) } else { Err("Must be positive") }',
          expectedContains: ['10 -> Ok(10)', '-3 -> Err("Must be positive")'],
          starterCode: `fn check_positive(n: i32) -> Result<i32, &'static str> {
    // Return Ok(n) when n > 0, otherwise Err("Must be positive")
    Err("TODO")
}

fn main() {
    println!("10 -> {:?}", check_positive(10));
    println!("-3 -> {:?}", check_positive(-3));
}
`,
          solutionCode: `fn check_positive(n: i32) -> Result<i32, &'static str> {
    if n > 0 {
        Ok(n)
    } else {
        Err("Must be positive")
    }
}

fn main() {
    println!("10 -> {:?}", check_positive(10));
    println!("-3 -> {:?}", check_positive(-3));
}
`,
        },
        {
          id: 'c2-question-mark',
          shortLabel: '2. Practice',
          title: 'Challenge 2: Chain Two Parses Using ?',
          kind: 'Practice',
          prompt: 'Complete add_strings(a: &str, b: &str) -> Result<i32, String> by parsing both strings into i32 using ? and returning Ok(num_a + num_b).',
          hint: 'Parse b the exact same way a is parsed: let num_b: i32 = b.parse().map_err(|_| String::from("Bad number"))?; then return Ok(num_a + num_b).',
          expectedContains: ['Sum: Ok(35)', 'Bad: Err("Bad number")'],
          starterCode: `fn add_strings(a: &str, b: &str) -> Result<i32, String> {
    let num_a: i32 = a.parse().map_err(|_| String::from("Bad number"))?;
    // Parse b into num_b using ? and return Ok(num_a + num_b)
    Ok(num_a)
}

fn main() {
    println!("Sum: {:?}", add_strings("15", "20"));
    println!("Bad: {:?}", add_strings("15", "oops"));
}
`,
          solutionCode: `fn add_strings(a: &str, b: &str) -> Result<i32, String> {
    let num_a: i32 = a.parse().map_err(|_| String::from("Bad number"))?;
    let num_b: i32 = b.parse().map_err(|_| String::from("Bad number"))?;
    Ok(num_a + num_b)
}

fn main() {
    println!("Sum: {:?}", add_strings("15", "20"));
    println!("Bad: {:?}", add_strings("15", "oops"));
}
`,
        },
        {
          id: 'c3-server-content-length',
          shortLabel: '3. HTTP Server',
          title: 'Challenge 3: Validate an HTTP Content-Length Header Safely',
          kind: 'HTTP Server',
          prompt: 'A web server must never crash if a client sends a broken header like "Content-Length: abc" or a huge size over 1024 bytes. Complete parse_body_limit(raw: &str) -> Result<usize, String> so sizes > 1024 return Err(String::from("Payload too large")).',
          hint: 'After parsing size with ?, add: if size > 1024 { return Err(String::from("Payload too large")); }',
          expectedContains: ['256 -> Ok(256)', '9999 -> Err("Payload too large")', 'abc -> Err("Invalid length")'],
          starterCode: `fn parse_body_limit(raw: &str) -> Result<usize, String> {
    let size: usize = raw
        .trim()
        .parse()
        .map_err(|_| String::from("Invalid length"))?;

    // If size > 1024, return Err(String::from("Payload too large"))

    Ok(size)
}

fn main() {
    for sample in ["256", "9999", "abc"] {
        println!("{} -> {:?}", sample, parse_body_limit(sample));
    }
}
`,
          solutionCode: `fn parse_body_limit(raw: &str) -> Result<usize, String> {
    let size: usize = raw
        .trim()
        .parse()
        .map_err(|_| String::from("Invalid length"))?;

    if size > 1024 {
        return Err(String::from("Payload too large"));
    }

    Ok(size)
}

fn main() {
    for sample in ["256", "9999", "abc"] {
        println!("{} -> {:?}", sample, parse_body_limit(sample));
    }
}
`,
        },
      ],
    },
  ],
};
