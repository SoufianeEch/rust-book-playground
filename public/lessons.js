export const MODULES = [
  {
    id: 'foundations',
    title: 'Module 1: Rust & rustc Foundations',
    lessons: [
      {
        id: 'hello-rustc',
        title: '1. Hello, Rust & the rustc Compiler',
        estimatedMinutes: 5,
        mode: 'run',
        references: [
          { label: 'rustc Book: What is rustc?', url: 'https://doc.rust-lang.org/stable/rustc/what-is-rustc.html' },
          { label: 'rustc Book: Command-line Arguments', url: 'https://doc.rust-lang.org/stable/rustc/command-line-arguments.html' },
          { label: 'The Rust Book: Ch. 1.2 Hello, World!', url: 'https://doc.rust-lang.org/book/ch01-02-hello-world.html' },
        ],
        summary: 'Write your first Rust program, understand how rustc compiles source code directly into a native binary, and inspect compiler flags.',
        contentHtml: `
          <p>Welcome! Every Rust program starts at <code>fn main()</code>. Unlike interpreted languages, Rust is <strong>ahead-of-time compiled</strong> by <code>rustc</code> into a fast native executable with zero runtime garbage collector.</p>
          <p>Notice the <code>!</code> in <code>println!</code> — that means it is a <strong>macro</strong>, not a regular function. Macros expand at compile time and check your format strings for safety before the binary is even created.</p>
          <div class="callout">
            <strong>How this relates to your Web Server:</strong>
            Your web server will compile to a single self-contained native binary via <code>rustc</code> (usually orchestrated by <code>cargo</code>). Look at the toolbar above the editor: you can toggle <code>--edition</code>, optimization level <code>-C opt-level</code>, and <code>-D warnings</code> directly—just like in the <em>rustc Book</em>.
          </div>
          <h3>Try this</h3>
          <ul>
            <li>Click <strong>Run Code</strong> (or press <code>Ctrl+Enter</code>) to compile and execute.</li>
            <li>Watch the exact <code>rustc</code> command shown in the console output!</li>
          </ul>
        `,
        challenge: {
          prompt: 'Print a startup banner that includes the exact text: Server listening on 127.0.0.1:8080',
          hint: 'Add a println! macro call inside main() with "Server listening on 127.0.0.1:8080".',
          expectedContains: ['Server listening on 127.0.0.1:8080'],
        },
        starterCode: `fn main() {
    println!("Hello, Rustacean!");
    // TODO: Print "Server listening on 127.0.0.1:8080"
}
`,
        solutionCode: `fn main() {
    println!("Hello, Rustacean!");
    println!("Server listening on 127.0.0.1:8080");
}
`,
      },
      {
        id: 'variables-types',
        title: '2. Variables, Mutability & Data Types',
        estimatedMinutes: 8,
        mode: 'run',
        references: [
          { label: 'The Rust Book: Ch. 3.1 Variables & Mutability', url: 'https://doc.rust-lang.org/book/ch03-01-variables-and-mutability.html' },
          { label: 'The Rust Book: Ch. 3.2 Data Types', url: 'https://doc.rust-lang.org/book/ch03-02-data-types.html' },
          { label: 'rustc Book: Lints (-D warnings)', url: 'https://doc.rust-lang.org/stable/rustc/lints/index.html' },
        ],
        summary: 'Learn immutable-by-default bindings, mut, constants, integer types like u16 for TCP ports, and compiler warnings.',
        contentHtml: `
          <p>In Rust, variables declared with <code>let</code> are <strong>immutable by default</strong>. To allow changing a value, you must explicitly opt in with <code>let mut</code>. Constants use <code>const</code> and require an explicit type annotation.</p>
          <p>Rust is statically typed and gives you exact control over numeric sizes:</p>
          <ul>
            <li><code>u16</code>: unsigned 16-bit integer (0..65535) — ideal for TCP port numbers!</li>
            <li><code>usize</code>: pointer-sized unsigned integer — used for lengths, buffer sizes, and indices.</li>
            <li><code>bool</code>, <code>f64</code>, <code>&amp;str</code> (string slice), tuples <code>(&amp;str, u16)</code>, and fixed-size arrays <code>[u8; 4]</code>.</li>
          </ul>
          <div class="callout">
            <strong>Web Server Connection:</strong>
            Immutability by default prevents accidental state corruption across concurrent HTTP requests. Use <code>const MAX_CONNECTIONS: usize</code> for config limits and <code>mut</code> only for counters or buffers you intentionally modify.
          </div>
        `,
        challenge: {
          prompt: 'Fix the mutability error so active_connections increments from 0 to 1, and print: Port: 8080 | Active: 1',
          hint: 'Add the mut keyword to active_connections: let mut active_connections: usize = 0;',
          expectedContains: ['Port: 8080 | Active: 1'],
        },
        starterCode: `const DEFAULT_PORT: u16 = 8080;

fn main() {
    let host: &str = "127.0.0.1";
    let active_connections: usize = 0;

    // This fails to compile until active_connections is mutable!
    active_connections += 1;

    println!("Host: {} | Port: {} | Active: {}", host, DEFAULT_PORT, active_connections);
}
`,
        solutionCode: `const DEFAULT_PORT: u16 = 8080;

fn main() {
    let host: &str = "127.0.0.1";
    let mut active_connections: usize = 0;

    active_connections += 1;

    println!("Host: {} | Port: {} | Active: {}", host, DEFAULT_PORT, active_connections);
}
`,
      },
      {
        id: 'functions-control-flow',
        title: '3. Functions & Control Flow',
        estimatedMinutes: 8,
        mode: 'run',
        references: [
          { label: 'The Rust Book: Ch. 3.3 Functions', url: 'https://doc.rust-lang.org/book/ch03-03-how-functions-work.html' },
          { label: 'The Rust Book: Ch. 3.5 Control Flow', url: 'https://doc.rust-lang.org/book/ch03-05-control-flow.html' },
        ],
        summary: 'Master expression-based returns (no semicolon!), if/else expressions, and loops.',
        contentHtml: `
          <p>Rust is an <strong>expression-oriented language</strong>. The final expression in a block (without a trailing semicolon <code>;</code>) is automatically returned as that block's value.</p>
          <pre><code>fn is_success(status: u16) -&gt; bool {
    status &gt;= 200 &amp;&amp; status &lt; 300 // no semicolon = return value!
}</code></pre>
          <p>Even <code>if / else</code> is an expression, so you can assign its result directly to a variable:</p>
          <pre><code>let label = if status == 200 { "OK" } else { "OTHER" };</code></pre>
          <div class="callout">
            <strong>Web Server Connection:</strong>
            Route handlers and HTTP status mappers are clean pure functions returning values directly via expressions. Loops (<code>for</code>, <code>loop</code>) drive your server's incoming connection accept loop.
          </div>
        `,
        challenge: {
          prompt: 'Complete status_reason(code: u16) -> &\'static str so 200 returns "OK", 404 returns "Not Found", and anything else returns "Internal Server Error".',
          hint: 'Use if/else if/else returning string literals without semicolons at the end of each branch.',
          expectedContains: ['200 -> OK', '404 -> Not Found', '500 -> Internal Server Error'],
        },
        starterCode: `fn status_reason(code: u16) -> &'static str {
    if code == 200 {
        "OK"
    } else {
        // TODO: handle 404 -> "Not Found" and fallback -> "Internal Server Error"
        "TODO"
    }
}

fn main() {
    for code in [200, 404, 500] {
        println!("{} -> {}", code, status_reason(code));
    }
}
`,
        solutionCode: `fn status_reason(code: u16) -> &'static str {
    if code == 200 {
        "OK"
    } else if code == 404 {
        "Not Found"
    } else {
        "Internal Server Error"
    }
}

fn main() {
    for code in [200, 404, 500] {
        println!("{} -> {}", code, status_reason(code));
    }
}
`,
      },
    ],
  },
  {
    id: 'ownership',
    title: 'Module 2: Ownership, Borrowing & Strings',
    lessons: [
      {
        id: 'ownership-moves',
        title: '4. Ownership & Move Semantics (E0382)',
        estimatedMinutes: 10,
        mode: 'run',
        references: [
          { label: 'The Rust Book: Ch. 4.1 What is Ownership?', url: 'https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html' },
          { label: 'rustc Error Index: E0382', url: 'https://doc.rust-lang.org/error_codes/E0382.html' },
        ],
        summary: 'Understand Rust’s #1 superpower: memory safety without garbage collection through ownership and move semantics.',
        contentHtml: `
          <p>Rust guarantees memory safety at compile time using three ownership rules:</p>
          <ol>
            <li>Each value in Rust has a single <strong>owner</strong>.</li>
            <li>There can only be <strong>one owner at a time</strong>.</li>
            <li>When the owner goes out of scope, the value is automatically <strong>dropped</strong> (freed).</li>
          </ol>
          <p>Heap-allocated types like <code>String</code> are <strong>moved</strong> when passed by value, not copied. Trying to use a moved value triggers compiler error <code>E0382</code> — run the starter code first to see <code>rustc</code>'s helpful error and click the <code>E0382</code> badge to read <code>rustc --explain E0382</code>!</p>
          <div class="callout">
            <strong>Web Server Connection:</strong>
            When a worker thread receives a <code>TcpStream</code> or request body, ownership moves to that thread. When the handler finishes, Rust automatically closes the socket and frees buffers—no leaks!
          </div>
        `,
        challenge: {
          prompt: 'Run the starter code to see error E0382, then fix it (using .clone() or passing a reference) so both log_request and main print the request path.',
          hint: 'Pass request.clone() to log_request, OR change log_request to borrow &str.',
          expectedContains: ['[LOG] Handling: /api/health', 'Completed: /api/health'],
        },
        starterCode: `fn log_request(path: String) {
    println!("[LOG] Handling: {}", path);
}

fn main() {
    let request_path = String::from("/api/health");

    // Ownership of request_path moves into log_request!
    log_request(request_path);

    // ERROR E0382: value borrowed here after move
    println!("Completed: {}", request_path);
}
`,
        solutionCode: `fn log_request(path: &str) {
    println!("[LOG] Handling: {}", path);
}

fn main() {
    let request_path = String::from("/api/health");

    log_request(&request_path);

    println!("Completed: {}", request_path);
}
`,
      },
      {
        id: 'borrowing-slices',
        title: '5. References, Borrowing & String Slices',
        estimatedMinutes: 10,
        mode: 'run',
        references: [
          { label: 'The Rust Book: Ch. 4.2 References & Borrowing', url: 'https://doc.rust-lang.org/book/ch04-02-references-and-borrowing.html' },
          { label: 'The Rust Book: Ch. 4.3 The Slice Type', url: 'https://doc.rust-lang.org/book/ch04-03-slices.html' },
        ],
        summary: 'Borrow data without taking ownership using &T and &mut T, and parse HTTP lines with zero allocations using &str slices.',
        contentHtml: `
          <p>Instead of cloning heap data everywhere, you can <strong>borrow</strong> it via references:</p>
          <ul>
            <li><code>&amp;T</code> — immutable (shared) reference. You can have <strong>many</strong> readers at once.</li>
            <li><code>&amp;mut T</code> — mutable (exclusive) reference. You can have <strong>only one</strong> writer at a time, and no simultaneous readers.</li>
          </ul>
          <p>A <strong>string slice</strong> (<code>&amp;str</code>) is a zero-copy view into part of a <code>String</code>. This is how high-performance Rust HTTP parsers extract the method and path from a raw request line without allocating new memory.</p>
        `,
        challenge: {
          prompt: 'Complete parse_request_line(line: &str) -> (&str, &str) to return the HTTP method and path slices from "GET /users HTTP/1.1".',
          hint: 'Use line.split_whitespace() and .next().unwrap_or("") twice.',
          expectedContains: ['Method: GET', 'Path: /users'],
        },
        starterCode: `fn parse_request_line(line: &str) -> (&str, &str) {
    let mut parts = line.split_whitespace();
    let method = parts.next().unwrap_or("");
    // TODO: extract the second token (path) from parts
    let path = "";
    (method, path)
}

fn main() {
    let raw_request = String::from("GET /users HTTP/1.1");
    let (method, path) = parse_request_line(&raw_request);
    println!("Method: {}", method);
    println!("Path: {}", path);
}
`,
        solutionCode: `fn parse_request_line(line: &str) -> (&str, &str) {
    let mut parts = line.split_whitespace();
    let method = parts.next().unwrap_or("");
    let path = parts.next().unwrap_or("/");
    (method, path)
}

fn main() {
    let raw_request = String::from("GET /users HTTP/1.1");
    let (method, path) = parse_request_line(&raw_request);
    println!("Method: {}", method);
    println!("Path: {}", path);
}
`,
      },
    ],
  },
  {
    id: 'types-errors',
    title: 'Module 3: Structs, Enums, Collections & Errors',
    lessons: [
      {
        id: 'structs-methods',
        title: '6. Structs & Methods (impl)',
        estimatedMinutes: 10,
        mode: 'run',
        references: [
          { label: 'The Rust Book: Ch. 5.1 Defining Structs', url: 'https://doc.rust-lang.org/book/ch05-01-defining-structs.html' },
          { label: 'The Rust Book: Ch. 5.3 Method Syntax', url: 'https://doc.rust-lang.org/book/ch05-03-method-syntax.html' },
        ],
        summary: 'Model HTTP responses cleanly using structs, associated constructors (Self::new), and methods (&self).',
        contentHtml: `
          <p><code>struct</code> groups related fields together, and <code>impl</code> attaches behavior (methods and constructors) to that struct:</p>
          <ul>
            <li><code>fn new(...) -&gt; Self</code> — an associated function (constructor), called with <code>HttpResponse::new(...)</code>.</li>
            <li><code>fn to_http_string(&amp;self) -&gt; String</code> — a method that borrows the struct immutably.</li>
          </ul>
          <p>Adding <code>#[derive(Debug)]</code> automatically generates debug formatting so you can print structs with <code>{:?}</code>.</p>
        `,
        challenge: {
          prompt: 'Implement HttpResponse::to_http_string(&self) so it formats a valid HTTP/1.1 response with status line, Content-Length header, blank line, and body.',
          hint: 'Use format!("HTTP/1.1 {} {}\\r\\nContent-Length: {}\\r\\n\\r\\n{}", self.status, self.reason, self.body.len(), self.body)',
          expectedContains: ['HTTP/1.1 200 OK', 'Content-Length: 13', 'Hello, World!'],
        },
        starterCode: `#[derive(Debug)]
struct HttpResponse {
    status: u16,
    reason: String,
    body: String,
}

impl HttpResponse {
    fn ok(body: &str) -> Self {
        Self {
            status: 200,
            reason: String::from("OK"),
            body: body.to_string(),
        }
    }

    fn to_http_string(&self) -> String {
        // TODO: return formatted HTTP/1.1 response with Content-Length header
        String::from("TODO")
    }
}

fn main() {
    let resp = HttpResponse::ok("Hello, World!");
    println!("{}", resp.to_http_string());
}
`,
        solutionCode: `#[derive(Debug)]
struct HttpResponse {
    status: u16,
    reason: String,
    body: String,
}

impl HttpResponse {
    fn ok(body: &str) -> Self {
        Self {
            status: 200,
            reason: String::from("OK"),
            body: body.to_string(),
        }
    }

    fn to_http_string(&self) -> String {
        format!(
            "HTTP/1.1 {} {}\\r\\nContent-Length: {}\\r\\n\\r\\n{}",
            self.status,
            self.reason,
            self.body.len(),
            self.body
        )
    }
}

fn main() {
    let resp = HttpResponse::ok("Hello, World!");
    println!("{}", resp.to_http_string());
}
`,
      },
      {
        id: 'enums-match',
        title: '7. Enums, Option<T> & Pattern Matching',
        estimatedMinutes: 10,
        mode: 'run',
        references: [
          { label: 'The Rust Book: Ch. 6.1 Defining an Enum', url: 'https://doc.rust-lang.org/book/ch06-01-defining-an-enum.html' },
          { label: 'The Rust Book: Ch. 6.2 The match Control Flow', url: 'https://doc.rust-lang.org/book/ch06-02-match.html' },
        ],
        summary: 'Eliminate null-pointer bugs with Option<T> and route HTTP methods exhaustively using enum and match.',
        contentHtml: `
          <p>Rust has <strong>no <code>null</code></strong>. Instead, optional values are represented by the standard enum <code>Option&lt;T&gt;</code> which is either <code>Some(value)</code> or <code>None</code>.</p>
          <p><code>match</code> is <strong>exhaustive</strong>: <code>rustc</code> verifies at compile time that you handled every single variant of an enum. If you add a new <code>HttpMethod::Delete</code> later, the compiler tells you every router branch that needs updating!</p>
        `,
        challenge: {
          prompt: 'Complete parse_method(s: &str) -> Option<HttpMethod> to match "GET" and "POST", and print the routed output for GET, POST, and PATCH.',
          hint: 'Match "GET" => Some(HttpMethod::Get), "POST" => Some(HttpMethod::Post), _ => None.',
          expectedContains: ['Allowed: Get', 'Allowed: Post', 'Unsupported method: PATCH'],
        },
        starterCode: `#[derive(Debug)]
enum HttpMethod {
    Get,
    Post,
}

fn parse_method(raw: &str) -> Option<HttpMethod> {
    match raw {
        "GET" => Some(HttpMethod::Get),
        // TODO: handle "POST"
        _ => None,
    }
}

fn main() {
    for raw in ["GET", "POST", "PATCH"] {
        match parse_method(raw) {
            Some(method) => println!("Allowed: {:?}", method),
            None => println!("Unsupported method: {}", raw),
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
    for raw in ["GET", "POST", "PATCH"] {
        match parse_method(raw) {
            Some(method) => println!("Allowed: {:?}", method),
            None => println!("Unsupported method: {}", raw),
        }
    }
}
`,
      },
      {
        id: 'collections-headers',
        title: '8. Collections: Vec & HashMap for HTTP Headers',
        estimatedMinutes: 10,
        mode: 'run',
        references: [
          { label: 'The Rust Book: Ch. 8.1 Vectors', url: 'https://doc.rust-lang.org/book/ch08-01-vectors.html' },
          { label: 'The Rust Book: Ch. 8.3 Hash Maps', url: 'https://doc.rust-lang.org/book/ch08-03-hash-maps.html' },
        ],
        summary: 'Store and look up HTTP headers in a HashMap<String, String> by parsing raw request lines.',
        contentHtml: `
          <p>Rust's standard library provides heap-allocated collections:</p>
          <ul>
            <li><code>Vec&lt;T&gt;</code> — growable list (great for byte buffers or request lines).</li>
            <li><code>HashMap&lt;K, V&gt;</code> — key-value map (perfect for HTTP headers like <code>Host</code>, <code>User-Agent</code>, and <code>Content-Type</code>).</li>
          </ul>
          <p><code>str::split_once(':')</code> is super handy for splitting a header line like <code>"Host: localhost:8080"</code> into key and value on the <em>first</em> colon only!</p>
        `,
        challenge: {
          prompt: 'Parse the raw header lines into a HashMap (lowercasing keys and trimming whitespace) so lookups for "host" and "content-type" print their values.',
          hint: 'Inside the loop: if let Some((k, v)) = line.split_once(\':\') { headers.insert(k.trim().to_lowercase(), v.trim().to_string()); }',
          expectedContains: ['Host = localhost:8080', 'Content-Type = application/json'],
        },
        starterCode: `use std::collections::HashMap;

fn parse_headers(lines: &[&str]) -> HashMap<String, String> {
    let mut headers = HashMap::new();
    for line in lines {
        // TODO: split_once(':') and insert lowercased key & trimmed value
        let _ = line;
    }
    headers
}

fn main() {
    let raw_lines = vec![
        "Host: localhost:8080",
        "Content-Type: application/json",
        "User-Agent: RustLearn/1.0",
    ];

    let headers = parse_headers(&raw_lines);
    println!("Host = {}", headers.get("host").map(String::as_str).unwrap_or("missing"));
    println!("Content-Type = {}", headers.get("content-type").map(String::as_str).unwrap_or("missing"));
}
`,
        solutionCode: `use std::collections::HashMap;

fn parse_headers(lines: &[&str]) -> HashMap<String, String> {
    let mut headers = HashMap::new();
    for line in lines {
        if let Some((key, value)) = line.split_once(':') {
            headers.insert(key.trim().to_lowercase(), value.trim().to_string());
        }
    }
    headers
}

fn main() {
    let raw_lines = vec![
        "Host: localhost:8080",
        "Content-Type: application/json",
        "User-Agent: RustLearn/1.0",
    ];

    let headers = parse_headers(&raw_lines);
    println!("Host = {}", headers.get("host").map(String::as_str).unwrap_or("missing"));
    println!("Content-Type = {}", headers.get("content-type").map(String::as_str).unwrap_or("missing"));
}
`,
      },
      {
        id: 'error-handling',
        title: '9. Error Handling with Result<T, E> & ?',
        estimatedMinutes: 10,
        mode: 'run',
        references: [
          { label: 'The Rust Book: Ch. 9.2 Recoverable Errors with Result', url: 'https://doc.rust-lang.org/book/ch09-02-recoverable-errors-with-result.html' },
        ],
        summary: 'Handle malformed client input gracefully with Result<T, E> and the ? operator instead of crashing your server.',
        contentHtml: `
          <p>A production web server should <strong>never panic</strong> on bad client input. Rust encodes recoverable errors in the type system using <code>Result&lt;T, E&gt;</code>:</p>
          <pre><code>enum Result&lt;T, E&gt; {
    Ok(T),
    Err(E),
}</code></pre>
          <p>The <code>?</code> operator unwraps <code>Ok(val)</code> or immediately returns <code>Err(e)</code> from the enclosing function, keeping error-handling code clean and readable.</p>
        `,
        challenge: {
          prompt: 'Complete parse_port(raw: &str) -> Result<u16, String> so valid ports succeed, port 0 returns Err("Port cannot be 0"), and non-numbers return an Err.',
          hint: 'Use raw.parse::<u16>().map_err(|_| format!("Invalid port: {}", raw))? then check if port == 0.',
          expectedContains: ['Valid port: 8080', 'Error: Port cannot be 0', 'Error: Invalid port'],
        },
        starterCode: `fn parse_port(raw: &str) -> Result<u16, String> {
    let port: u16 = raw
        .parse()
        .map_err(|_| format!("Invalid port: {}", raw))?;

    // TODO: return Err(String::from("Port cannot be 0")) if port == 0
    Ok(port)
}

fn main() {
    for input in ["8080", "0", "abc"] {
        match parse_port(input) {
            Ok(port) => println!("Valid port: {}", port),
            Err(err) => println!("Error: {}", err),
        }
    }
}
`,
        solutionCode: `fn parse_port(raw: &str) -> Result<u16, String> {
    let port: u16 = raw
        .parse()
        .map_err(|_| format!("Invalid port: {}", raw))?;

    if port == 0 {
        return Err(String::from("Port cannot be 0"));
    }
    Ok(port)
}

fn main() {
    for input in ["8080", "0", "abc"] {
        match parse_port(input) {
            Ok(port) => println!("Valid port: {}", port),
            Err(err) => println!("Error: {}", err),
        }
    }
}
`,
      },
    ],
  },
  {
    id: 'abstractions-concurrency',
    title: 'Module 4: Traits, Testing & Concurrency',
    lessons: [
      {
        id: 'traits-generics',
        title: '10. Traits & Generics',
        estimatedMinutes: 10,
        mode: 'run',
        references: [
          { label: 'The Rust Book: Ch. 10.2 Traits: Defining Shared Behavior', url: 'https://doc.rust-lang.org/book/ch10-02-traits.html' },
        ],
        summary: 'Define shared interfaces like IntoResponse using traits, and write generic functions with trait bounds.',
        contentHtml: `
          <p><strong>Traits</strong> define shared behavior across types (similar to interfaces in other languages). Standard I/O in Rust is built on traits like <code>std::io::Read</code> and <code>std::io::Write</code> — which is why <code>TcpStream</code> works with all standard readers and writers!</p>
          <p>Web frameworks like Axum and Actix use traits like <code>IntoResponse</code> so handlers can return strings, JSON structs, or status codes seamlessly.</p>
        `,
        challenge: {
          prompt: 'Implement the IntoResponse trait for JsonBody so send_response(&T) prints both plain text and JSON responses.',
          hint: 'In impl IntoResponse for JsonBody, return format!("200 OK [application/json] {}", self.0).',
          expectedContains: ['200 OK [text/plain] Welcome!', '200 OK [application/json] {"status":"ok"}'],
        },
        starterCode: `trait IntoResponse {
    fn into_response(&self) -> String;
}

struct TextBody(&'static str);
struct JsonBody(&'static str);

impl IntoResponse for TextBody {
    fn into_response(&self) -> String {
        format!("200 OK [text/plain] {}", self.0)
    }
}

// TODO: implement IntoResponse for JsonBody returning:
// "200 OK [application/json] <payload>"
impl IntoResponse for JsonBody {
    fn into_response(&self) -> String {
        String::from("TODO")
    }
}

fn send_response<T: IntoResponse>(item: &T) {
    println!("{}", item.into_response());
}

fn main() {
    send_response(&TextBody("Welcome!"));
    send_response(&JsonBody(r#"{"status":"ok"}"#));
}
`,
        solutionCode: `trait IntoResponse {
    fn into_response(&self) -> String;
}

struct TextBody(&'static str);
struct JsonBody(&'static str);

impl IntoResponse for TextBody {
    fn into_response(&self) -> String {
        format!("200 OK [text/plain] {}", self.0)
    }
}

impl IntoResponse for JsonBody {
    fn into_response(&self) -> String {
        format!("200 OK [application/json] {}", self.0)
    }
}

fn send_response<T: IntoResponse>(item: &T) {
    println!("{}", item.into_response());
}

fn main() {
    send_response(&TextBody("Welcome!"));
    send_response(&JsonBody(r#"{"status":"ok"}"#));
}
`,
      },
      {
        id: 'closures-tests',
        title: '11. Closures, Iterators & rustc --test',
        estimatedMinutes: 10,
        mode: 'test',
        references: [
          { label: 'The Rust Book: Ch. 11 Writing Automated Tests', url: 'https://doc.rust-lang.org/book/ch11-00-testing.html' },
          { label: 'The Rust Book: Ch. 13 Closures & Iterators', url: 'https://doc.rust-lang.org/book/ch13-00-functional-features.html' },
          { label: 'rustc Book: Tests (--test)', url: 'https://doc.rust-lang.org/stable/rustc/tests/index.html' },
        ],
        summary: 'Use closures and iterators to transform data, and run unit tests directly with rustc --test.',
        contentHtml: `
          <p><strong>Closures</strong> are anonymous functions that can capture variables from their environment (e.g., <code>|line| !line.is_empty()</code>). Combined with <strong>Iterators</strong>, they let you process HTTP lines cleanly and with zero overhead.</p>
          <div class="callout">
            <strong>rustc Book Feature — Test Mode:</strong>
            Notice the playground mode automatically switched to <strong>Test (<code>rustc --test</code>)</strong> for this lesson! <code>rustc --test</code> compiles a test harness that executes every function marked with <code>#[test]</code>.
          </div>
        `,
        challenge: {
          prompt: 'Fix extract_query_keys so all three #[test] cases pass under rustc --test!',
          hint: 'Split on "&", filter out empty strings, and take the part before "=" using .split("=").next().',
          expectedContains: ['test result: ok. 3 passed; 0 failed'],
        },
        starterCode: `fn extract_query_keys(query: &str) -> Vec<&str> {
    query
        .split('&')
        .filter(|pair| !pair.is_empty())
        // TODO: map each "key=value" pair to just the "key"
        .collect()
}

#[test]
fn parses_multiple_keys() {
    assert_eq!(extract_query_keys("page=2&limit=50"), vec!["page", "limit"]);
}

#[test]
fn handles_empty_query() {
    let empty: Vec<&str> = vec![];
    assert_eq!(extract_query_keys(""), empty);
}

#[test]
fn handles_key_without_value() {
    assert_eq!(extract_query_keys("debug&sort=asc"), vec!["debug", "sort"]);
}
`,
        solutionCode: `fn extract_query_keys(query: &str) -> Vec<&str> {
    query
        .split('&')
        .filter(|pair| !pair.is_empty())
        .filter_map(|pair| pair.split('=').next())
        .collect()
}

#[test]
fn parses_multiple_keys() {
    assert_eq!(extract_query_keys("page=2&limit=50"), vec!["page", "limit"]);
}

#[test]
fn handles_empty_query() {
    let empty: Vec<&str> = vec![];
    assert_eq!(extract_query_keys(""), empty);
}

#[test]
fn handles_key_without_value() {
    assert_eq!(extract_query_keys("debug&sort=asc"), vec!["debug", "sort"]);
}
`,
      },
      {
        id: 'concurrency-threads',
        title: '12. Concurrency: Threads, Channels & Arc<Mutex<T>>',
        estimatedMinutes: 12,
        mode: 'run',
        references: [
          { label: 'The Rust Book: Ch. 16 Fearless Concurrency', url: 'https://doc.rust-lang.org/book/ch16-00-concurrency.html' },
          { label: 'The Rust Book: Ch. 16.3 Shared-State Concurrency', url: 'https://doc.rust-lang.org/book/ch16-03-shared-state.html' },
        ],
        summary: 'Share state safely across OS threads with Arc<Mutex<T>> and send jobs via mpsc channels — the core of a ThreadPool.',
        contentHtml: `
          <p>Rust's ownership rules prevent <strong>data races at compile time</strong> ("Fearless Concurrency"). To share mutable state across threads, combine two smart pointers:</p>
          <ul>
            <li><code>Arc&lt;T&gt;</code> (Atomic Reference Counted) — allows multiple threads to co-own a value.</li>
            <li><code>Mutex&lt;T&gt;</code> (Mutual Exclusion) — ensures only one thread mutates the inner value at a time.</li>
          </ul>
          <p>And to dispatch work from the main server loop to worker threads, Rust provides <code>std::sync::mpsc</code> (Multiple Producer, Single Consumer) channels.</p>
        `,
        challenge: {
          prompt: 'Spawn 4 worker threads that each increment the shared request_count by 1, join them all, and print: Total requests handled: 4',
          hint: 'Clone Arc::clone(&request_count) before thread::spawn(move || { ... }), lock the mutex with .lock().unwrap(), and increment *num += 1.',
          expectedContains: ['Total requests handled: 4'],
        },
        starterCode: `use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let request_count = Arc::new(Mutex::new(0usize));
    let mut handles = Vec::new();

    for worker_id in 1..=4 {
        let counter = Arc::clone(&request_count);
        let handle = thread::spawn(move || {
            let mut num = counter.lock().unwrap();
            // TODO: increment *num by 1
            println!("Worker {} processed a request", worker_id);
        });
        handles.push(handle);
    }

    for handle in handles {
        handle.join().unwrap();
    }

    println!("Total requests handled: {}", *request_count.lock().unwrap());
}
`,
        solutionCode: `use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let request_count = Arc::new(Mutex::new(0usize));
    let mut handles = Vec::new();

    for worker_id in 1..=4 {
        let counter = Arc::clone(&request_count);
        let handle = thread::spawn(move || {
            let mut num = counter.lock().unwrap();
            *num += 1;
            println!("Worker {} processed a request", worker_id);
        });
        handles.push(handle);
    }

    for handle in handles {
        handle.join().unwrap();
    }

    println!("Total requests handled: {}", *request_count.lock().unwrap());
}
`,
      },
    ],
  },
  {
    id: 'webserver',
    title: 'Module 5: Build Your Web Server from Scratch',
    lessons: [
      {
        id: 'http-router',
        title: '13. HTTP/1.1 Request Parser & Router',
        estimatedMinutes: 12,
        mode: 'run',
        references: [
          { label: 'The Rust Book: Ch. 20.1 Building a Single-Threaded Web Server', url: 'https://doc.rust-lang.org/book/ch20-01-single-threaded.html' },
        ],
        summary: 'Combine structs, enums, slices, and HashMap into a clean HTTP/1.1 parser and route dispatcher.',
        contentHtml: `
          <p>Before opening a TCP socket, let's build the brain of your web server: an <strong>HTTP Request Parser &amp; Router</strong>.</p>
          <p>An HTTP/1.1 request looks like this on the wire:</p>
          <pre><code>GET /api/status HTTP/1.1\\r\\n
Host: 127.0.0.1:7878\\r\\n
User-Agent: curl/8.0\\r\\n
\\r\\n</code></pre>
          <p>By parsing this into a typed <code>Request</code> struct and matching <code>(req.method.as_str(), req.path.as_str())</code>, your routing logic becomes concise, fast, and easy to extend.</p>
        `,
        challenge: {
          prompt: 'Add a route for ("GET", "/api/health") returning 200 OK with body {"ok":true} so all three simulated requests return the right status.',
          hint: 'Add ("GET", "/api/health") => (200, "OK", "application/json", r#"{"ok":true}"#), to the match in route().',
          expectedContains: [
            'HTTP/1.1 200 OK',
            '<h1>Welcome to Rust!</h1>',
            '{"ok":true}',
            'HTTP/1.1 404 NOT FOUND',
          ],
        },
        starterCode: `struct Request {
    method: String,
    path: String,
}

impl Request {
    fn parse(raw: &str) -> Option<Self> {
        let first_line = raw.lines().next()?;
        let mut parts = first_line.split_whitespace();
        let method = parts.next()?.to_string();
        let path = parts.next()?.to_string();
        Some(Self { method, path })
    }
}

fn route(req: &Request) -> String {
    let (status, reason, content_type, body) = match (req.method.as_str(), req.path.as_str()) {
        ("GET", "/") => (200, "OK", "text/html", "<h1>Welcome to Rust!</h1>"),
        // TODO: add ("GET", "/api/health") returning JSON {"ok":true}
        _ => (404, "NOT FOUND", "text/plain", "404 - Page not found"),
    };

    format!(
        "HTTP/1.1 {} {}\\r\\nContent-Type: {}\\r\\nContent-Length: {}\\r\\n\\r\\n{}",
        status,
        reason,
        content_type,
        body.len(),
        body
    )
}

fn main() {
    let samples = [
        "GET / HTTP/1.1\\r\\nHost: localhost\\r\\n\\r\\n",
        "GET /api/health HTTP/1.1\\r\\nHost: localhost\\r\\n\\r\\n",
        "GET /missing HTTP/1.1\\r\\nHost: localhost\\r\\n\\r\\n",
    ];

    for raw in samples {
        let req = Request::parse(raw).expect("valid HTTP request");
        println!("--- {} {} ---\\n{}\\n", req.method, req.path, route(&req));
    }
}
`,
        solutionCode: `struct Request {
    method: String,
    path: String,
}

impl Request {
    fn parse(raw: &str) -> Option<Self> {
        let first_line = raw.lines().next()?;
        let mut parts = first_line.split_whitespace();
        let method = parts.next()?.to_string();
        let path = parts.next()?.to_string();
        Some(Self { method, path })
    }
}

fn route(req: &Request) -> String {
    let (status, reason, content_type, body) = match (req.method.as_str(), req.path.as_str()) {
        ("GET", "/") => (200, "OK", "text/html", "<h1>Welcome to Rust!</h1>"),
        ("GET", "/api/health") => (200, "OK", "application/json", r#"{"ok":true}"#),
        _ => (404, "NOT FOUND", "text/plain", "404 - Page not found"),
    };

    format!(
        "HTTP/1.1 {} {}\\r\\nContent-Type: {}\\r\\nContent-Length: {}\\r\\n\\r\\n{}",
        status,
        reason,
        content_type,
        body.len(),
        body
    )
}

fn main() {
    let samples = [
        "GET / HTTP/1.1\\r\\nHost: localhost\\r\\n\\r\\n",
        "GET /api/health HTTP/1.1\\r\\nHost: localhost\\r\\n\\r\\n",
        "GET /missing HTTP/1.1\\r\\nHost: localhost\\r\\n\\r\\n",
    ];

    for raw in samples {
        let req = Request::parse(raw).expect("valid HTTP request");
        println!("--- {} {} ---\\n{}\\n", req.method, req.path, route(&req));
    }
}
`,
      },
      {
        id: 'capstone-webserver',
        title: '14. Capstone: Multi-Threaded TCP Web Server',
        estimatedMinutes: 15,
        mode: 'run',
        references: [
          { label: 'The Rust Book: Ch. 20.2 Turning Our Single-Threaded Server into a Multithreaded Server', url: 'https://doc.rust-lang.org/book/ch20-02-multithreaded.html' },
          { label: 'The Rust Book: Ch. 20.3 Graceful Shutdown and Cleanup', url: 'https://doc.rust-lang.org/book/ch20-03-graceful-shutdown-and-cleanup.html' },
          { label: 'rustc Book: Codegen Options (-C opt-level=3)', url: 'https://doc.rust-lang.org/stable/rustc/codegen-options/index.html' },
        ],
        summary: 'Run a real multi-threaded TCP HTTP server using TcpListener, TcpStream, and a custom ThreadPool with graceful Drop shutdown!',
        contentHtml: `
          <p>Congratulations — you've reached the capstone! This is a real, zero-dependency, <strong>multi-threaded HTTP/1.1 server</strong> modeled directly on Chapter 20 of <em>The Rust Programming Language</em>:</p>
          <ul>
            <li><code>TcpListener::bind("127.0.0.1:0")</code> binds to an ephemeral local TCP port.</li>
            <li>A custom <code>ThreadPool</code> spawns worker threads sharing an <code>Arc&lt;Mutex&lt;mpsc::Receiver&lt;Job&gt;&gt;&gt;</code>.</li>
            <li><code>impl Drop for ThreadPool</code> closes the channel and joins every worker thread cleanly.</li>
            <li>To run cleanly inside this interactive playground without hanging forever, <code>main()</code> launches the server, sends <strong>3 real TCP HTTP requests</strong> from client threads, prints the live HTTP responses, and shuts down gracefully!</li>
          </ul>
          <div class="callout">
            <strong>Next step for your own project:</strong>
            Copy this code into a standalone <code>cargo new my-webserver</code> project, change <code>127.0.0.1:0</code> to <code>127.0.0.1:7878</code>, remove <code>.take(3)</code>, and visit <code>http://127.0.0.1:7878</code> in your browser! Try compiling with <code>-C opt-level=3</code> in the toolbar above to see release-mode optimization.
          </div>
        `,
        challenge: {
          prompt: 'Add a "/about" route to handle_connection returning "Built from scratch in Rust!" and verify all 3 live TCP requests succeed.',
          hint: 'Add "GET /about HTTP/1.1" => ("HTTP/1.1 200 OK", "Built from scratch in Rust!"), to the match in handle_connection.',
          expectedContains: [
            'Hello from your Rust ThreadPool Server!',
            'Built from scratch in Rust!',
            '404 Not Found',
            'Shutting down all workers cleanly.',
          ],
        },
        starterCode: `use std::io::{BufRead, BufReader, Read, Write};
use std::net::{TcpListener, TcpStream};
use std::sync::{mpsc, Arc, Mutex};
use std::thread;

type Job = Box<dyn FnOnce() + Send + 'static>;

struct ThreadPool {
    workers: Vec<thread::JoinHandle<()>>,
    sender: Option<mpsc::Sender<Job>>,
}

impl ThreadPool {
    fn new(size: usize) -> Self {
        let (sender, receiver) = mpsc::channel::<Job>();
        let receiver = Arc::new(Mutex::new(receiver));
        let mut workers = Vec::with_capacity(size);

        for id in 0..size {
            let rx = Arc::clone(&receiver);
            workers.push(thread::spawn(move || loop {
                let message = rx.lock().unwrap().recv();
                match message {
                    Ok(job) => {
                        println!("[Worker {}] executing connection", id);
                        job();
                    }
                    Err(_) => break,
                }
            }));
        }

        Self {
            workers,
            sender: Some(sender),
        }
    }

    fn execute<F: FnOnce() + Send + 'static>(&self, f: F) {
        if let Some(sender) = &self.sender {
            sender.send(Box::new(f)).unwrap();
        }
    }
}

impl Drop for ThreadPool {
    fn drop(&mut self) {
        drop(self.sender.take());
        for worker in self.workers.drain(..) {
            worker.join().unwrap();
        }
        println!("Shutting down all workers cleanly.");
    }
}

fn handle_connection(mut stream: TcpStream) {
    let mut reader = BufReader::new(&stream);
    let mut request_line = String::new();
    if reader.read_line(&mut request_line).is_err() {
        return;
    }

    let (status_line, body) = match request_line.trim() {
        "GET / HTTP/1.1" => ("HTTP/1.1 200 OK", "Hello from your Rust ThreadPool Server!"),
        // TODO: add "GET /about HTTP/1.1" returning "Built from scratch in Rust!"
        _ => ("HTTP/1.1 404 NOT FOUND", "404 Not Found"),
    };

    let response = format!(
        "{}\\r\\nContent-Length: {}\\r\\n\\r\\n{}",
        status_line,
        body.len(),
        body
    );
    let _ = stream.write_all(response.as_bytes());
}

fn send_test_request(addr: std::net::SocketAddr, path: &str) -> String {
    let mut client = TcpStream::connect(addr).expect("connect to server");
    let req = format!("GET {} HTTP/1.1\\r\\nHost: localhost\\r\\n\\r\\n", path);
    client.write_all(req.as_bytes()).unwrap();
    let mut resp = String::new();
    client.read_to_string(&mut resp).unwrap();
    resp
}

fn main() {
    let listener = TcpListener::bind("127.0.0.1:0").expect("bind failed");
    let addr = listener.local_addr().unwrap();
    println!("Listening on http://{}", addr);

    let server_thread = thread::spawn(move || {
        let pool = ThreadPool::new(3);
        for stream in listener.incoming().take(3) {
            let stream = stream.unwrap();
            pool.execute(|| handle_connection(stream));
        }
        // pool drops here -> graceful shutdown!
    });

    for path in ["/", "/about", "/nope"] {
        let response = send_test_request(addr, path);
        println!("\\n>>> GET {}\\n{}", path, response);
    }

    server_thread.join().unwrap();
}
`,
        solutionCode: `use std::io::{BufRead, BufReader, Read, Write};
use std::net::{TcpListener, TcpStream};
use std::sync::{mpsc, Arc, Mutex};
use std::thread;

type Job = Box<dyn FnOnce() + Send + 'static>;

struct ThreadPool {
    workers: Vec<thread::JoinHandle<()>>,
    sender: Option<mpsc::Sender<Job>>,
}

impl ThreadPool {
    fn new(size: usize) -> Self {
        let (sender, receiver) = mpsc::channel::<Job>();
        let receiver = Arc::new(Mutex::new(receiver));
        let mut workers = Vec::with_capacity(size);

        for id in 0..size {
            let rx = Arc::clone(&receiver);
            workers.push(thread::spawn(move || loop {
                let message = rx.lock().unwrap().recv();
                match message {
                    Ok(job) => {
                        println!("[Worker {}] executing connection", id);
                        job();
                    }
                    Err(_) => break,
                }
            }));
        }

        Self {
            workers,
            sender: Some(sender),
        }
    }

    fn execute<F: FnOnce() + Send + 'static>(&self, f: F) {
        if let Some(sender) = &self.sender {
            sender.send(Box::new(f)).unwrap();
        }
    }
}

impl Drop for ThreadPool {
    fn drop(&mut self) {
        drop(self.sender.take());
        for worker in self.workers.drain(..) {
            worker.join().unwrap();
        }
        println!("Shutting down all workers cleanly.");
    }
}

fn handle_connection(mut stream: TcpStream) {
    let mut reader = BufReader::new(&stream);
    let mut request_line = String::new();
    if reader.read_line(&mut request_line).is_err() {
        return;
    }

    let (status_line, body) = match request_line.trim() {
        "GET / HTTP/1.1" => ("HTTP/1.1 200 OK", "Hello from your Rust ThreadPool Server!"),
        "GET /about HTTP/1.1" => ("HTTP/1.1 200 OK", "Built from scratch in Rust!"),
        _ => ("HTTP/1.1 404 NOT FOUND", "404 Not Found"),
    };

    let response = format!(
        "{}\\r\\nContent-Length: {}\\r\\n\\r\\n{}",
        status_line,
        body.len(),
        body
    );
    let _ = stream.write_all(response.as_bytes());
}

fn send_test_request(addr: std::net::SocketAddr, path: &str) -> String {
    let mut client = TcpStream::connect(addr).expect("connect to server");
    let req = format!("GET {} HTTP/1.1\\r\\nHost: localhost\\r\\n\\r\\n", path);
    client.write_all(req.as_bytes()).unwrap();
    let mut resp = String::new();
    client.read_to_string(&mut resp).unwrap();
    resp
}

fn main() {
    let listener = TcpListener::bind("127.0.0.1:0").expect("bind failed");
    let addr = listener.local_addr().unwrap();
    println!("Listening on http://{}", addr);

    let server_thread = thread::spawn(move || {
        let pool = ThreadPool::new(3);
        for stream in listener.incoming().take(3) {
            let stream = stream.unwrap();
            pool.execute(|| handle_connection(stream));
        }
    });

    for path in ["/", "/about", "/nope"] {
        let response = send_test_request(addr, path);
        println!("\\n>>> GET {}\\n{}", path, response);
    }

    server_thread.join().unwrap();
}
`,
      },
    ],
  },
];
