export const MODULE_5 = {
  id: 'webserver',
  title: 'Module 5: Building Your Web Server (Ch. 20)',
  lessons: [
    {
      id: 'http-router',
      title: '13. How HTTP Works & Building a Request Router',
      estimatedMinutes: 16,
      references: [
        { label: 'The Rust Book: Ch. 20.1 Building a Single-Threaded Web Server', url: 'https://doc.rust-lang.org/book/ch20-01-single-threaded.html' },
      ],
      summary: 'Demystify the exact plain-text bytes of HTTP/1.1 requests and responses, parse raw text into structs, and route URLs cleanly.',
      examples: [
        {
          id: 'ex-lines-split',
          code: `fn main() {
    // Raw text with three lines separated by \\r\\n (carriage return + newline)
    let raw = "GET /welcome HTTP/1.1\\r\\nHost: localhost:7878\\r\\n\\r\\n";

    // .lines() yields each line one by one
    if let Some(first_line) = raw.lines().next() {
        println!("Request line: {}", first_line);

        // Split the first line by spaces into tokens
        let tokens: Vec<&str> = first_line.split_whitespace().collect();
        println!("Method = {}, Path = {}, Version = {}", tokens[0], tokens[1], tokens[2]);
    }
}
`,
        },
      ],
      contentHtml: `
        <p>You now know variables, functions, ownership, references, slices, structs, enums, <code>Option</code>, <code>Result</code>, collections, traits, closures, tests, and threads. Chapter 20 of The Rust Book brings all of those pieces together to build a real web server from scratch!</p>

        <h3>1. HTTP Is Just Formatted Plain Text</h3>
        <p>Beginners often think HTTP is a mysterious binary format. In HTTP/1.1, a browser literally sends plain UTF-8 lines separated by <code>\r\n</code> (carriage return + line feed), ending the headers with one blank line (<code>\r\n\r\n</code>):</p>
        <pre><code>GET /hello HTTP/1.1\r\n
Host: 127.0.0.1:7878\r\n
User-Agent: Mozilla/5.0\r\n
\r\n</code></pre>
        <ul>
          <li><strong>Line 1 (The Request-Line):</strong> <code>METHOD PATH VERSION</code>, such as <code>GET /hello HTTP/1.1</code>.</li>
          <li><strong>Header Lines:</strong> <code>Key: Value</code> pairs until the blank line.</li>
        </ul>

        <h3>2. Anatomy of an HTTP/1.1 Response</h3>
        <p>Your server replies over the exact same socket with plain text in this exact layout:</p>
        <pre><code>HTTP/1.1 200 OK\r\n
Content-Type: text/html; charset=utf-8\r\n
Content-Length: 19\r\n
\r\n
&lt;h1&gt;Hello Rust!&lt;/h1&gt;</code></pre>
        <p>Notice two essential details: <code>Content-Length</code> tells the browser the exact byte length (<code>body.len()</code>) of the body, and the blank line <code>\r\n\r\n</code> separates the headers from the body.</p>

        <div class="example-box">
          <div class="example-head">
            <span class="example-label">Example: Inspecting Lines &amp; Tokens of an HTTP Request</span>
            <button class="try-example-btn" type="button" data-example-id="ex-lines-split">
              <i class="ph ph-play"></i> Load in editor
            </button>
          </div>
          <pre><code>let tokens: Vec&lt;&amp;str&gt; = first_line.split_whitespace().collect();</code></pre>
        </div>

        <h3>3. Matching Tuples for Clean Routing</h3>
        <p>Once you extract <code>method</code> and <code>path</code>, Rust lets you <code>match</code> on a two-item tuple <code>(method, path)</code> directly:</p>
        <pre><code>match (method, path) {
    ("GET", "/") =&gt; (200, "OK", "Welcome home"),
    ("GET", "/health") =&gt; (200, "OK", "Healthy"),
    _ =&gt; (404, "NOT FOUND", "Page not found"),
}</code></pre>
        <p>Notice raw string literals like <code>r#"{"ok":true}"#</code>: wrapping a string in <code>r#"..."#</code> lets you write double quotes inside JSON or HTML without escaping every quote with backslashes!</p>
      `,
      challenges: [
        {
          id: 'c1-first-line',
          shortLabel: '1. Basics',
          title: 'Challenge 1: Extract the First Line of Multi-Line Text',
          kind: 'Basics',
          prompt: 'Use text.lines().next().unwrap_or("") inside first_line(text: &str) -> &str so it prints: First: Hello line one',
          hint: 'Write text.lines().next().unwrap_or("") without a trailing semicolon.',
          expectedContains: ['First: Hello line one'],
          starterCode: `fn first_line(text: &str) -> &str {
    // Return the very first line of text, or "" if empty
    ""
}

fn main() {
    let note = "Hello line one\\nSecond line\\nThird line";
    println!("First: {}", first_line(note));
}
`,
          solutionCode: `fn first_line(text: &str) -> &str {
    text.lines().next().unwrap_or("")
}

fn main() {
    let note = "Hello line one\\nSecond line\\nThird line";
    println!("First: {}", first_line(note));
}
`,
        },
        {
          id: 'c2-tuple-match',
          shortLabel: '2. Practice',
          title: 'Challenge 2: Match on a Two-String Tuple',
          kind: 'Practice',
          prompt: 'Practice tuple pattern matching: complete describe_command(verb: &str, target: &str) so ("open", "door") returns "Door opened", ("close", "door") returns "Door closed", and anything else returns "Unknown command".',
          hint: 'Add ("close", "door") => "Door closed", above the _ => "Unknown command" arm.',
          expectedContains: ['Door opened', 'Door closed', 'Unknown command'],
          starterCode: `fn describe_command(verb: &str, target: &str) -> &'static str {
    match (verb, target) {
        ("open", "door") => "Door opened",
        // Add ("close", "door") => "Door closed",
        _ => "Unknown command",
    }
}

fn main() {
    println!("{}", describe_command("open", "door"));
    println!("{}", describe_command("close", "door"));
    println!("{}", describe_command("fly", "car"));
}
`,
          solutionCode: `fn describe_command(verb: &str, target: &str) -> &'static str {
    match (verb, target) {
        ("open", "door") => "Door opened",
        ("close", "door") => "Door closed",
        _ => "Unknown command",
    }
}

fn main() {
    println!("{}", describe_command("open", "door"));
    println!("{}", describe_command("close", "door"));
    println!("{}", describe_command("fly", "car"));
}
`,
        },
        {
          id: 'c3-http-router',
          shortLabel: '3. HTTP Server',
          title: 'Challenge 3: Complete an HTTP/1.1 Parser & Router',
          kind: 'HTTP Server',
          prompt: 'Add a route arm for ("GET", "/api/health") inside route() returning (200, "OK", "application/json", r#"{"ok":true}"#) so all three simulated HTTP requests produce complete HTTP/1.1 responses.',
          hint: 'Add ("GET", "/api/health") => (200, "OK", "application/json", r#"{"ok":true}"#), right under the ("GET", "/") arm.',
          expectedContains: [
            'HTTP/1.1 200 OK',
            '<h1>Welcome to Rust!</h1>',
            '{"ok":true}',
            'HTTP/1.1 404 NOT FOUND',
          ],
          starterCode: `struct Request {
    method: String,
    path: String,
}

impl Request {
    fn parse(raw: &str) -> Option<Self> {
        // ? works on Option too: if .next() is None, return None immediately!
        let line = raw.lines().next()?;
        let mut parts = line.split_whitespace();
        let method = parts.next()?.to_string();
        let path = parts.next()?.to_string();
        Some(Self { method, path })
    }
}

fn route(req: &Request) -> String {
    let (status, reason, content_type, body) = match (req.method.as_str(), req.path.as_str()) {
        ("GET", "/") => (200, "OK", "text/html", "<h1>Welcome to Rust!</h1>"),
        // Add ("GET", "/api/health") returning JSON r#"{"ok":true}"#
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
        "GET /unknown HTTP/1.1\\r\\nHost: localhost\\r\\n\\r\\n",
    ];

    for raw in samples {
        let req = Request::parse(raw).expect("valid request");
        println!("=== {} {} ===\\n{}\\n", req.method, req.path, route(&req));
    }
}
`,
          solutionCode: `struct Request {
    method: String,
    path: String,
}

impl Request {
    fn parse(raw: &str) -> Option<Self> {
        let line = raw.lines().next()?;
        let mut parts = line.split_whitespace();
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
        "GET /unknown HTTP/1.1\\r\\nHost: localhost\\r\\n\\r\\n",
    ];

    for raw in samples {
        let req = Request::parse(raw).expect("valid request");
        println!("=== {} {} ===\\n{}\\n", req.method, req.path, route(&req));
    }
}
`,
        },
      ],
    },
    {
      id: 'capstone-webserver',
      title: '14. Capstone: Real TCP Sockets & Multi-Threaded Web Server',
      estimatedMinutes: 20,
      references: [
        { label: 'The Rust Book: Ch. 20.1 Listening to the TCP Connection', url: 'https://doc.rust-lang.org/book/ch20-01-single-threaded.html' },
        { label: 'The Rust Book: Ch. 20.2 Turning Our Single-Threaded Server into a Multithreaded Server', url: 'https://doc.rust-lang.org/book/ch20-02-multithreaded.html' },
        { label: 'The Rust Book: Ch. 20.3 Graceful Shutdown and Cleanup', url: 'https://doc.rust-lang.org/book/ch20-03-graceful-shutdown-and-cleanup.html' },
      ],
      summary: 'Open real TCP sockets with TcpListener and TcpStream, understand boxed job closures and Drop cleanup, and run a multi-threaded HTTP/1.1 server!',
      examples: [
        {
          id: 'ex-tcp-ping',
          code: `use std::io::{Read, Write};
use std::net::{TcpListener, TcpStream};
use std::thread;

fn main() {
    // Port 0 asks the OS to pick any free local port automatically
    let listener = TcpListener::bind("127.0.0.1:0").unwrap();
    let addr = listener.local_addr().unwrap();

    // Server thread accepts 1 TCP client and replies "pong"
    let server = thread::spawn(move || {
        let (mut stream, _) = listener.accept().unwrap();
        let mut buf = [0u8; 4];
        stream.read_exact(&mut buf).unwrap();
        println!("Server received: {}", String::from_utf8_lossy(&buf));
        stream.write_all(b"pong").unwrap();
    });

    // Client connects over real loopback TCP!
    let mut client = TcpStream::connect(addr).unwrap();
    client.write_all(b"ping").unwrap();
    let mut reply = String::new();
    client.read_to_string(&mut reply).unwrap();
    println!("Client received: {}", reply);

    server.join().unwrap();
}
`,
        },
      ],
      contentHtml: `
        <p>Welcome to the final lesson! Here we connect your HTTP parser and concurrency skills to real operating-system networking from <code>std::net</code>, following Chapter 20 of The Rust Book piece by piece.</p>

        <h3>1. How <code>TcpListener</code> and <code>TcpStream</code> Work</h3>
        <ul>
          <li><code>TcpListener::bind("127.0.0.1:7878")</code> opens a TCP socket waiting for connections on your machine. (In a playground where tests run and exit automatically, binding to port <code>"127.0.0.1:0"</code> asks Linux to assign an available port automatically, which we read with <code>listener.local_addr()</code>.)</li>
          <li><code>listener.incoming()</code> yields an iterator of <code>Result&lt;TcpStream, io::Error&gt;</code> connections.</li>
          <li>Each <code>TcpStream</code> is a live two-way byte connection with a client: we wrap it in <code>BufReader::new(&amp;stream)</code> to read lines with <code>.read_line(...)</code>, and call <code>stream.write_all(response.as_bytes())</code> to send bytes back!</li>
        </ul>

        <div class="example-box">
          <div class="example-head">
            <span class="example-label">Example: Minimal TCP Ping-Pong Over Loopback</span>
            <button class="try-example-btn" type="button" data-example-id="ex-tcp-ping">
              <i class="ph ph-play"></i> Load in editor
            </button>
          </div>
          <pre><code>let listener = TcpListener::bind("127.0.0.1:0").unwrap();
let mut client = TcpStream::connect(addr).unwrap();</code></pre>
        </div>

        <h3>2. Understanding Every New Syntax Piece in Chapter 20's <code>ThreadPool</code></h3>
        <p>Rather than spawning unlimited threads (which could crash a server if 10,000 requests arrive at once), Chapter 20.2 builds a fixed-size <strong>ThreadPool</strong> of worker threads waiting for jobs over an <code>mpsc</code> channel. Two lines in Chapter 20 look advanced at first glance, so let us unpack every single word:</p>
        <table class="syntax-table">
          <thead>
            <tr>
              <th>Chapter 20 Syntax</th>
              <th>What every part means</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>type Job = Box&lt;dyn FnOnce() + Send + 'static&gt;;</code></td>
              <td>
                <code>type Job = ...</code> creates a short nickname for a longer type.<br>
                <code>Box&lt;...&gt;</code> puts a closure on the heap so closures of different sizes fit in one channel.<br>
                <code>dyn FnOnce()</code> means "any closure that takes no arguments and runs once".<br>
                <code>+ Send + 'static</code> promises the closure is safe to send across threads and does not borrow temporary local variables.
              </td>
            </tr>
            <tr>
              <td><code>impl Drop for ThreadPool</code></td>
              <td>
                Chapter 20.3 implements Rust's special <code>Drop</code> trait. Whenever a <code>ThreadPool</code> variable goes out of scope at the closing <code>}</code>, Rust automatically calls <code>fn drop(&amp;mut self)</code>! Inside <code>drop</code>, we close the channel sender (<code>drop(self.sender.take())</code>) so workers finish their loop, and call <code>worker.join()</code> on each worker so no in-progress request is cut off mid-response.
              </td>
            </tr>
          </tbody>
        </table>

        <div class="callout">
          <strong>Running Your Server Outside This Playground</strong>
          Once you pass Step 3 below, you can run <code>cargo new my_server</code> on your computer, paste the Step 3 code into <code>src/main.rs</code>, change <code>"127.0.0.1:0"</code> to <code>"127.0.0.1:7878"</code>, remove <code>.take(3)</code> and the test client loop, run <code>cargo run</code>, and visit <code>http://127.0.0.1:7878</code> directly in your browser!
        </div>
      `,
      challenges: [
        {
          id: 'c1-box-job',
          shortLabel: '1. Basics',
          title: 'Challenge 1: Store and Run a Boxed Job Closure',
          kind: 'Basics',
          prompt: 'Before building a whole ThreadPool, try running a single boxed job closure! Put a closure inside Box::new(|| { ... }) that prints "Job executed!" and run it by calling job();.',
          hint: 'Inside Box::new(|| { println!("Job executed!"); }), then call job(); on the next line.',
          expectedContains: ['Job executed!'],
          starterCode: `type Job = Box<dyn FnOnce() + Send + 'static>;

fn main() {
    let job: Job = Box::new(|| {
        // Print "Job executed!" here
    });

    // Call job() to execute the boxed closure:
    job();
}
`,
          solutionCode: `type Job = Box<dyn FnOnce() + Send + 'static>;

fn main() {
    let job: Job = Box::new(|| {
        println!("Job executed!");
    });

    job();
}
`,
        },
        {
          id: 'c2-drop-trait',
          shortLabel: '2. Practice',
          title: 'Challenge 2: Automatic Cleanup with the Drop Trait',
          kind: 'Practice',
          prompt: 'Implement the Drop trait for ServerGuard so that when main reaches its end, drop(&mut self) automatically prints: Cleaning up guard: alpha',
          hint: 'Inside fn drop(&mut self), write: println!("Cleaning up guard: {}", self.name);',
          expectedContains: ['Guard created', 'Cleaning up guard: alpha'],
          starterCode: `struct ServerGuard {
    name: String,
}

impl Drop for ServerGuard {
    fn drop(&mut self) {
        // Print "Cleaning up guard: <self.name>" automatically on scope exit
    }
}

fn main() {
    let _guard = ServerGuard {
        name: String::from("alpha"),
    };
    println!("Guard created");
    // _guard goes out of scope right here, triggering Drop!
}
`,
          solutionCode: `struct ServerGuard {
    name: String,
}

impl Drop for ServerGuard {
    fn drop(&mut self) {
        println!("Cleaning up guard: {}", self.name);
    }
}

fn main() {
    let _guard = ServerGuard {
        name: String::from("alpha"),
    };
    println!("Guard created");
}
`,
        },
        {
          id: 'c3-full-multithreaded-server',
          shortLabel: '3. HTTP Server',
          title: 'Challenge 3: Complete Your Multi-Threaded TCP HTTP/1.1 Server',
          kind: 'HTTP Server',
          prompt: 'Here is the complete Chapter 20 multi-threaded TCP HTTP server! Add a route arm in handle_connection for "GET /about HTTP/1.1" returning ("HTTP/1.1 200 OK", "Built from scratch in Rust!") and watch 3 live TCP requests run across your worker ThreadPool and shut down cleanly.',
          hint: 'Add "GET /about HTTP/1.1" => ("HTTP/1.1 200 OK", "Built from scratch in Rust!"), inside match request_line.trim() in handle_connection.',
          expectedContains: [
            'Hello from your Rust ThreadPool Server!',
            'Built from scratch in Rust!',
            '404 Not Found',
            'Shutting down all workers cleanly.',
          ],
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
                        println!("[Worker {}] handling TCP stream", id);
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
        // Add "GET /about HTTP/1.1" returning ("HTTP/1.1 200 OK", "Built from scratch in Rust!")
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

    for path in ["/", "/about", "/missing"] {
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
                        println!("[Worker {}] handling TCP stream", id);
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

    for path in ["/", "/about", "/missing"] {
        let response = send_test_request(addr, path);
        println!("\\n>>> GET {}\\n{}", path, response);
    }

    server_thread.join().unwrap();
}
`,
        },
      ],
    },
  ],
};
