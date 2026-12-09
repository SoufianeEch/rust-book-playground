export const MODULE_4 = {
  id: 'abstractions-concurrency',
  title: 'Module 4: Traits, Closures, Tests & Threads (Ch. 10, 11, 13 & 16)',
  lessons: [
    {
      id: 'traits-generics',
      title: '10. Generics & Traits (Shared Behavior)',
      estimatedMinutes: 14,
      references: [
        { label: 'The Rust Book: Ch. 10.1 Generic Data Types', url: 'https://doc.rust-lang.org/book/ch10-01-syntax.html' },
        { label: 'The Rust Book: Ch. 10.2 Traits: Defining Shared Behavior', url: 'https://doc.rust-lang.org/book/ch10-02-traits.html' },
      ],
      summary: 'Define shared capabilities across different structs using trait, implement them with impl Trait for Type, and write generic functions.',
      examples: [
        {
          id: 'ex-summary-trait',
          code: `// Just like Chapter 10.2 of The Rust Book:
trait Summary {
    fn summarize(&self) -> String;
}

struct Article {
    headline: String,
    author: String,
}

struct Post {
    username: String,
    content: String,
}

impl Summary for Article {
    fn summarize(&self) -> String {
        format!("{}, by {}", self.headline, self.author)
    }
}

impl Summary for Post {
    fn summarize(&self) -> String {
        format!("@{}: {}", self.username, self.content)
    }
}

// Generic function: T can be ANY type as long as T implements Summary!
fn notify<T: Summary>(item: &T) {
    println!("Breaking news! {}", item.summarize());
}

fn main() {
    let art = Article {
        headline: String::from("Rust 1.100 Released"),
        author: String::from("Ferris"),
    };
    let post = Post {
        username: String::from("rustlang"),
        content: String::from("Fast and fearless!"),
    };

    notify(&art);
    notify(&post);
}
`,
        },
      ],
      contentHtml: `
        <p>Chapter 10 of The Rust Book introduces two tools that work hand in hand: <strong>Traits</strong> and <strong>Generics</strong>. If you have used interfaces in TypeScript, Java, or Go, a Rust <code>trait</code> fills the exact same role: it defines a set of methods that different types can agree to support.</p>

        <h3>1. Defining and Implementing a <code>trait</code></h3>
        <p>First you declare the method signatures inside a <code>trait</code> block (ending with a semicolon instead of a body):</p>
        <pre><code>trait Summary {
    fn summarize(&amp;self) -&gt; String;
}</code></pre>
        <p>Then you implement that trait for any struct using <code>impl TraitName for StructName</code>:</p>
        <pre><code>impl Summary for Post {
    fn summarize(&amp;self) -&gt; String {
        format!("@{}: {}", self.username, self.content)
    }
}</code></pre>

        <h3>2. Generics and Trait Bounds (<code>&lt;T: Summary&gt;</code>)</h3>
        <p>Suppose you want one function <code>notify</code> that accepts <em>any</em> type (whether an <code>Article</code>, a <code>Post</code>, or a future type) as long as it implements <code>Summary</code>. You introduce a type placeholder <code>&lt;T: Summary&gt;</code> right after the function name (or use the shorter syntax <code>item: &amp;impl Summary</code>):</p>
        <pre><code>fn notify&lt;T: Summary&gt;(item: &amp;T) {
    println!("Breaking news! {}", item.summarize());
}</code></pre>
        <p>At compile time, <code>rustc</code> generates specialized machine code for each concrete type you pass in (a process called <em>monomorphization</em>), so generics in Rust have zero runtime performance cost!</p>

        <div class="example-box">
          <div class="example-head">
            <span class="example-label">Example: The Rust Book's Summary Trait</span>
            <button class="try-example-btn" type="button" data-example-id="ex-summary-trait">
              <i class="ph ph-play"></i> Load in editor
            </button>
          </div>
          <pre><code>trait Summary {
    fn summarize(&amp;self) -&gt; String;
}</code></pre>
        </div>
      `,
      challenges: [
        {
          id: 'c1-speak-trait',
          shortLabel: '1. Basics',
          title: 'Challenge 1: Implement a Simple Trait for Two Structs',
          kind: 'Basics',
          prompt: 'Implement the Speak trait for Cat so speak(&self) returns "Meow!", matching Dog which returns "Woof!".',
          hint: 'Write: impl Speak for Cat { fn speak(&self) -> &\'static str { "Meow!" } }',
          expectedContains: ['Dog says Woof!', 'Cat says Meow!'],
          starterCode: `trait Speak {
    fn speak(&self) -> &'static str;
}

struct Dog;
struct Cat;

impl Speak for Dog {
    fn speak(&self) -> &'static str {
        "Woof!"
    }
}

// Implement Speak for Cat returning "Meow!"

fn main() {
    let d = Dog;
    let c = Cat;
    println!("Dog says {}", d.speak());
    // Uncomment the next line after implementing Speak for Cat:
    // println!("Cat says {}", c.speak());
}
`,
          solutionCode: `trait Speak {
    fn speak(&self) -> &'static str;
}

struct Dog;
struct Cat;

impl Speak for Dog {
    fn speak(&self) -> &'static str {
        "Woof!"
    }
}

impl Speak for Cat {
    fn speak(&self) -> &'static str {
        "Meow!"
    }
}

fn main() {
    let d = Dog;
    let c = Cat;
    println!("Dog says {}", d.speak());
    println!("Cat says {}", c.speak());
}
`,
        },
        {
          id: 'c2-generic-fn',
          shortLabel: '2. Practice',
          title: 'Challenge 2: Write a Generic Function with a Trait Bound',
          kind: 'Practice',
          prompt: 'Write a generic function print_twice<T: Describe>(item: &T) that prints item.describe() two times on separate lines.',
          hint: 'fn print_twice<T: Describe>(item: &T) { println!("{}", item.describe()); println!("{}", item.describe()); }',
          expectedContains: ['Item: Notebook'],
          starterCode: `trait Describe {
    fn describe(&self) -> String;
}

struct Product {
    name: &'static str,
}

impl Describe for Product {
    fn describe(&self) -> String {
        format!("Item: {}", self.name)
    }
}

// Write fn print_twice<T: Describe>(item: &T) so it prints item.describe()
fn print_twice<T: Describe>(_item: &T) {
    // TODO
}

fn main() {
    let p = Product { name: "Notebook" };
    print_twice(&p);
}
`,
          solutionCode: `trait Describe {
    fn describe(&self) -> String;
}

struct Product {
    name: &'static str,
}

impl Describe for Product {
    fn describe(&self) -> String {
        format!("Item: {}", self.name)
    }
}

fn print_twice<T: Describe>(item: &T) {
    println!("{}", item.describe());
    println!("{}", item.describe());
}

fn main() {
    let p = Product { name: "Notebook" };
    print_twice(&p);
}
`,
        },
        {
          id: 'c3-into-response-trait',
          shortLabel: '3. HTTP Server',
          title: 'Challenge 3: Build an IntoResponse Trait Like Real Rust Web Frameworks',
          kind: 'HTTP Server',
          prompt: 'Real Rust web frameworks (like Axum) define an IntoResponse trait so route handlers can return plain text, HTML, or JSON interchangeably. Implement IntoResponse for JsonReply so it returns format!("200 OK [application/json] {}", self.0).',
          hint: 'Notice JsonReply(&\'static str) is a tuple struct, so its inner string is accessed as self.0.',
          expectedContains: ['200 OK [text/plain] Hello!', '200 OK [application/json] {"ok":true}'],
          starterCode: `trait IntoResponse {
    fn into_response(&self) -> String;
}

struct TextReply(&'static str);
struct JsonReply(&'static str);

impl IntoResponse for TextReply {
    fn into_response(&self) -> String {
        format!("200 OK [text/plain] {}", self.0)
    }
}

impl IntoResponse for JsonReply {
    fn into_response(&self) -> String {
        // Return "200 OK [application/json] <payload>" using self.0
        String::from("TODO")
    }
}

fn send<T: IntoResponse>(reply: &T) {
    println!("{}", reply.into_response());
}

fn main() {
    send(&TextReply("Hello!"));
    send(&JsonReply(r#"{"ok":true}"#));
}
`,
          solutionCode: `trait IntoResponse {
    fn into_response(&self) -> String;
}

struct TextReply(&'static str);
struct JsonReply(&'static str);

impl IntoResponse for TextReply {
    fn into_response(&self) -> String {
        format!("200 OK [text/plain] {}", self.0)
    }
}

impl IntoResponse for JsonReply {
    fn into_response(&self) -> String {
        format!("200 OK [application/json] {}", self.0)
    }
}

fn send<T: IntoResponse>(reply: &T) {
    println!("{}", reply.into_response());
}

fn main() {
    send(&TextReply("Hello!"));
    send(&JsonReply(r#"{"ok":true}"#));
}
`,
        },
      ],
    },
    {
      id: 'closures-tests',
      title: '11. Closures, Iterators & Automated Tests',
      estimatedMinutes: 15,
      references: [
        { label: 'The Rust Book: Ch. 13.1 Closures: Anonymous Functions', url: 'https://doc.rust-lang.org/book/ch13-01-closures.html' },
        { label: 'The Rust Book: Ch. 13.2 Processing a Series of Items with Iterators', url: 'https://doc.rust-lang.org/book/ch13-02-iterators.html' },
        { label: 'The Rust Book: Ch. 11.1 How to Write Tests', url: 'https://doc.rust-lang.org/book/ch11-01-writing-tests.html' },
        { label: 'rustc Book: Tests (--test)', url: 'https://doc.rust-lang.org/stable/rustc/tests/index.html' },
      ],
      summary: 'Write inline anonymous functions with |x| closures, transform lists cleanly with iterators, and verify code with #[test] and rustc --test.',
      examples: [
        {
          id: 'ex-closures-iter',
          code: `fn main() {
    let bonus = 5;

    // A closure uses vertical pipes |x| instead of fn(x),
    // and it can capture variables like "bonus" from the surrounding scope!
    let add_bonus = |score: i32| score + bonus;
    println!("10 with bonus = {}", add_bonus(10));

    // Iterator pipeline: take numbers, keep > 2, double them, collect into a Vec
    let nums = vec![1, 2, 3, 4];
    let doubled_big: Vec<i32> = nums
        .into_iter()
        .filter(|n| *n > 2)
        .map(|n| n * 2)
        .collect();

    println!("Result: {:?}", doubled_big); // [6, 8]
}
`,
        },
      ],
      contentHtml: `
        <p>This lesson pairs two chapters from The Rust Book that complement each other constantly: <strong>Closures &amp; Iterators</strong> (Chapter 13) and <strong>Automated Tests</strong> (Chapter 11).</p>

        <h3>1. Closures (<code>|x| x + 1</code>)</h3>
        <p>A <strong>closure</strong> is a short anonymous function you can save in a variable or pass directly into another function. Instead of parentheses <code>fn(x: i32)</code>, closures put their parameters between vertical bars <code>|x|</code>:</p>
        <pre><code>let double = |x: i32| x * 2;
println!("{}", double(4)); // 8</code></pre>
        <p>Unlike regular <code>fn</code> functions, closures can <strong>capture variables from the scope around them</strong> (and usually infer parameter types automatically).</p>

        <h3>2. Iterator Pipelines (<code>.map</code>, <code>.filter</code>, <code>.collect</code>)</h3>
        <p>Closures shine when paired with iterators to process a sequence of items step by step:</p>
        <ul>
          <li><code>vec.iter()</code> borrows each item; <code>vec.into_iter()</code> takes ownership of each item; <code>text.split('&amp;')</code> yields <code>&amp;str</code> slices.</li>
          <li><code>.filter(|x| condition)</code> keeps only items where the closure returns <code>true</code>.</li>
          <li><code>.map(|x| new_val)</code> transforms each item into a new value.</li>
          <li><code>.collect()</code> gathers the results back into a collection like <code>Vec&lt;T&gt;</code> (iterators in Rust are <em>lazy</em>, meaning nothing runs until you consume them with <code>.collect()</code>, <code>.sum()</code>, or a <code>for</code> loop!).</li>
        </ul>

        <div class="example-box">
          <div class="example-head">
            <span class="example-label">Example: Closures &amp; Iterator Pipelines</span>
            <button class="try-example-btn" type="button" data-example-id="ex-closures-iter">
              <i class="ph ph-play"></i> Load in editor
            </button>
          </div>
          <pre><code>let doubled_big: Vec&lt;i32&gt; = nums
    .into_iter()
    .filter(|n| *n &gt; 2)
    .map(|n| n * 2)
    .collect();</code></pre>
        </div>

        <h3>3. Writing Unit Tests with <code>#[test]</code> and <code>rustc --test</code></h3>
        <p>In Rust, you do not need any external testing library to write unit tests! You simply put <code>#[test]</code> above a function and use <code>assert_eq!(left, right);</code> to verify two values match:</p>
        <pre><code>#[test]
fn it_adds_two() {
    assert_eq!(2 + 2, 4);
}</code></pre>
        <p>When compiled with the <code>rustc --test</code> flag (which Step 2 and Step 3 below enable automatically!), <code>rustc</code> replaces <code>main()</code> with a built-in test runner that executes every <code>#[test]</code> function and reports how many passed or failed.</p>
      `,
      challenges: [
        {
          id: 'c1-closure-map',
          shortLabel: '1. Basics',
          title: 'Challenge 1: Square Numbers with .map() and a Closure',
          kind: 'Basics',
          mode: 'run',
          prompt: 'Use .into_iter().map(|n| n * n).collect() on vec![1, 2, 3, 4] to build squares and print: Squares: [1, 4, 9, 16]',
          hint: 'let squares: Vec<i32> = nums.into_iter().map(|n| n * n).collect();',
          expectedContains: ['Squares: [1, 4, 9, 16]'],
          starterCode: `fn main() {
    let nums = vec![1, 2, 3, 4];
    // Transform nums into squares [1, 4, 9, 16] using .into_iter().map(...).collect()
    let squares: Vec<i32> = vec![];

    println!("Squares: {:?}", squares);
}
`,
          solutionCode: `fn main() {
    let nums = vec![1, 2, 3, 4];
    let squares: Vec<i32> = nums.into_iter().map(|n| n * n).collect();

    println!("Squares: {:?}", squares);
}
`,
        },
        {
          id: 'c2-first-unit-test',
          shortLabel: '2. Practice',
          title: 'Challenge 2: Pass Automated Tests Under rustc --test',
          kind: 'Practice',
          mode: 'test',
          prompt: 'Notice the editor switched to rustc --test mode! Fix is_even(n: i32) -> bool so both #[test] functions pass.',
          hint: 'An integer is even when n % 2 == 0.',
          expectedContains: ['test result: ok. 2 passed; 0 failed'],
          starterCode: `fn is_even(n: i32) -> bool {
    // Fix this function so both tests pass!
    false
}

#[test]
fn recognizes_even_numbers() {
    assert_eq!(is_even(4), true);
    assert_eq!(is_even(0), true);
}

#[test]
fn rejects_odd_numbers() {
    assert_eq!(is_even(7), false);
}
`,
          solutionCode: `fn is_even(n: i32) -> bool {
    n % 2 == 0
}

#[test]
fn recognizes_even_numbers() {
    assert_eq!(is_even(4), true);
    assert_eq!(is_even(0), true);
}

#[test]
fn rejects_odd_numbers() {
    assert_eq!(is_even(7), false);
}
`,
        },
        {
          id: 'c3-query-keys-test',
          shortLabel: '3. HTTP Server',
          title: 'Challenge 3: Test a URL Query String Parser',
          kind: 'HTTP Server',
          mode: 'test',
          prompt: 'URLs often carry query parameters like "page=2&limit=50". Complete query_keys(query: &str) -> Vec<&str> using iterators so it extracts each key name before "=" and passes all 3 unit tests!',
          hint: 'After .filter(|pair| !pair.is_empty()), add .filter_map(|pair| pair.split(\'=\').next()) before .collect().',
          expectedContains: ['test result: ok. 3 passed; 0 failed'],
          starterCode: `fn query_keys(query: &str) -> Vec<&str> {
    query
        .split('&')
        .filter(|pair| !pair.is_empty())
        // Map each "key=value" pair to just the "key" before '='
        .collect()
}

#[test]
fn extracts_multiple_keys() {
    assert_eq!(query_keys("page=2&limit=50"), vec!["page", "limit"]);
}

#[test]
fn handles_empty_query() {
    let empty: Vec<&str> = vec![];
    assert_eq!(query_keys(""), empty);
}

#[test]
fn handles_flag_without_equals() {
    assert_eq!(query_keys("verbose&format=json"), vec!["verbose", "format"]);
}
`,
          solutionCode: `fn query_keys(query: &str) -> Vec<&str> {
    query
        .split('&')
        .filter(|pair| !pair.is_empty())
        .filter_map(|pair| pair.split('=').next())
        .collect()
}

#[test]
fn extracts_multiple_keys() {
    assert_eq!(query_keys("page=2&limit=50"), vec!["page", "limit"]);
}

#[test]
fn handles_empty_query() {
    let empty: Vec<&str> = vec![];
    assert_eq!(query_keys(""), empty);
}

#[test]
fn handles_flag_without_equals() {
    assert_eq!(query_keys("verbose&format=json"), vec!["verbose", "format"]);
}
`,
        },
      ],
    },
    {
      id: 'concurrency-threads',
      title: '12. Fearless Concurrency: Threads, Channels & Arc<Mutex<T>>',
      estimatedMinutes: 16,
      references: [
        { label: 'The Rust Book: Ch. 16.1 Using Threads to Run Code Simultaneously', url: 'https://doc.rust-lang.org/book/ch16-01-threads.html' },
        { label: 'The Rust Book: Ch. 16.2 Using Message Passing (mpsc Channels)', url: 'https://doc.rust-lang.org/book/ch16-02-message-passing.html' },
        { label: 'The Rust Book: Ch. 16.3 Shared-State Concurrency (Mutex & Arc)', url: 'https://doc.rust-lang.org/book/ch16-03-shared-state.html' },
      ],
      summary: 'Spawn background threads with thread::spawn, send messages across threads with mpsc::channel, and share mutable state safely with Arc<Mutex<T>>.',
      examples: [
        {
          id: 'ex-thread-channel',
          code: `use std::sync::mpsc;
use std::thread;

fn main() {
    // mpsc = "multiple producer, single consumer" channel
    let (tx, rx) = mpsc::channel();

    // "move ||" moves ownership of tx into the new background thread
    let handle = thread::spawn(move || {
        let msg = String::from("Hello from background thread!");
        tx.send(msg).unwrap();
    });

    // Wait for the message on the main thread
    let received = rx.recv().unwrap();
    println!("Main thread got: {}", received);

    // Wait for the spawned thread to finish cleanly
    handle.join().unwrap();
}
`,
        },
      ],
      contentHtml: `
        <p>A single-threaded server can only handle one visitor at a time. To serve many visitors simultaneously, Chapter 16 of The Rust Book teaches <strong>Fearless Concurrency</strong>: the exact same ownership rules you learned in Module 2 stop multi-threaded data races <em>at compile time</em>!</p>

        <h3>1. Spawning Threads &amp; <code>move</code> Closures</h3>
        <ul>
          <li><code>thread::spawn(|| { ... })</code> launches a new operating-system thread and returns a <code>JoinHandle</code>.</li>
          <li>Calling <code>handle.join().unwrap();</code> waits for that thread to finish before <code>main()</code> exits.</li>
          <li>Why do we almost always write <code>thread::spawn(<strong>move</strong> || { ... })</code>? Because a background thread might outlive the function that spawned it! Adding the keyword <code>move</code> in front of <code>||</code> tells Rust to move ownership of captured variables into the thread safely instead of borrowing short-lived stack references.</li>
        </ul>

        <h3>2. Message Passing with <code>mpsc::channel()</code></h3>
        <p><code>let (tx, rx) = mpsc::channel();</code> creates a one-way pipe between threads: <code>tx</code> is the transmitter (sender) and <code>rx</code> is the receiver. One thread calls <code>tx.send(value)</code>, transferring ownership of <code>value</code> across to whichever thread calls <code>rx.recv()</code>.</p>

        <div class="example-box">
          <div class="example-head">
            <span class="example-label">Example: Spawning a Thread &amp; Sending Through a Channel</span>
            <button class="try-example-btn" type="button" data-example-id="ex-thread-channel">
              <i class="ph ph-play"></i> Load in editor
            </button>
          </div>
          <pre><code>let (tx, rx) = mpsc::channel();
thread::spawn(move || {
    tx.send(String::from("Hello!")).unwrap();
});</code></pre>
        </div>

        <h3>3. Sharing Mutable Data Safely: <code>Mutex&lt;T&gt;</code> and <code>Arc&lt;T&gt;</code></h3>
        <p>What if four worker threads all need to share and update the same counter (or pull jobs from the same channel receiver)? Recall Ownership Rule #2: normally a value has only <em>one</em> owner. Rust provides two building blocks in <code>std::sync</code> that combine like Lego bricks:</p>
        <table class="syntax-table">
          <thead>
            <tr>
              <th>Type</th>
              <th>What it solves</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>Mutex&lt;T&gt;</code></td>
              <td>Short for <em>mutual exclusion</em>. It guards a value so only <strong>one thread at a time</strong> can access it. To read or edit the value inside, a thread must call <code>let mut guard = mutex.lock().unwrap();</code> and modify it with the dereference star <code>*guard += 1;</code>. When <code>guard</code> goes out of scope, the lock unlocks automatically!</td>
            </tr>
            <tr>
              <td><code>Arc&lt;T&gt;</code></td>
              <td>Short for <em>Atomically Reference Counted</em>. Wrapping a value in <code>Arc::new(...)</code> lets <strong>multiple threads co-own</strong> the same heap allocation safely. Calling <code>Arc::clone(&amp;shared)</code> creates another pointer to the exact same data (incrementing a thread-safe reference count) that you can <code>move</code> into a new thread!</td>
            </tr>
          </tbody>
        </table>
      `,
      challenges: [
        {
          id: 'c1-spawn-join',
          shortLabel: '1. Basics',
          title: 'Challenge 1: Spawn a Thread with move and Join It',
          kind: 'Basics',
          prompt: 'Move name into thread::spawn(move || { ... }), print "Hello from thread, Ferris!", and call handle.join().unwrap() in main.',
          hint: 'Inside thread::spawn(move || { println!("Hello from thread, {}!", name); }), then call handle.join().unwrap(); below.',
          expectedContains: ['Hello from thread, Ferris!'],
          starterCode: `use std::thread;

fn main() {
    let name = String::from("Ferris");

    let handle = thread::spawn(move || {
        // Print "Hello from thread, Ferris!" using name
    });

    // Wait for handle to finish with .join().unwrap()
    let _ = handle;
}
`,
          solutionCode: `use std::thread;

fn main() {
    let name = String::from("Ferris");

    let handle = thread::spawn(move || {
        println!("Hello from thread, {}!", name);
    });

    handle.join().unwrap();
}
`,
        },
        {
          id: 'c2-channel-sum',
          shortLabel: '2. Practice',
          title: 'Challenge 2: Send Numbers Over an mpsc Channel',
          kind: 'Practice',
          prompt: 'Have the spawned thread send the numbers 10 and 20 over tx using tx.send(...).unwrap(), so the main thread receives them and prints: Received total: 30',
          hint: 'Call tx.send(10).unwrap(); and tx.send(20).unwrap(); inside the spawned thread.',
          expectedContains: ['Received total: 30'],
          starterCode: `use std::sync::mpsc;
use std::thread;

fn main() {
    let (tx, rx) = mpsc::channel::<i32>();

    thread::spawn(move || {
        // Send 10 and 20 through tx
        let _ = tx;
    });

    // Loop over all messages until tx closes when the thread finishes
    let mut total = 0;
    for val in rx {
        total += val;
    }
    println!("Received total: {}", total);
}
`,
          solutionCode: `use std::sync::mpsc;
use std::thread;

fn main() {
    let (tx, rx) = mpsc::channel::<i32>();

    thread::spawn(move || {
        tx.send(10).unwrap();
        tx.send(20).unwrap();
    });

    let mut total = 0;
    for val in rx {
        total += val;
    }
    println!("Received total: {}", total);
}
`,
        },
        {
          id: 'c3-arc-mutex-workers',
          shortLabel: '3. HTTP Server',
          title: 'Challenge 3: Track Concurrent Server Requests with Arc<Mutex<usize>>',
          kind: 'HTTP Server',
          prompt: 'Four server worker threads handle a request simultaneously. Lock the shared counter inside each thread and increment *count += 1 so main prints: Total requests served: 4',
          hint: 'Inside the spawned closure: let mut count = shared.lock().unwrap(); *count += 1;',
          expectedContains: ['Total requests served: 4'],
          starterCode: `use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let requests_served = Arc::new(Mutex::new(0usize));
    let mut handles = Vec::new();

    for worker_id in 1..=4 {
        let shared = Arc::clone(&requests_served);
        let handle = thread::spawn(move || {
            // Lock shared and increment *count += 1
            let _ = &shared;
            println!("Worker {} handled a connection", worker_id);
        });
        handles.push(handle);
    }

    for h in handles {
        h.join().unwrap();
    }

    println!("Total requests served: {}", *requests_served.lock().unwrap());
}
`,
          solutionCode: `use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let requests_served = Arc::new(Mutex::new(0usize));
    let mut handles = Vec::new();

    for worker_id in 1..=4 {
        let shared = Arc::clone(&requests_served);
        let handle = thread::spawn(move || {
            let mut count = shared.lock().unwrap();
            *count += 1;
            println!("Worker {} handled a connection", worker_id);
        });
        handles.push(handle);
    }

    for h in handles {
        h.join().unwrap();
    }

    println!("Total requests served: {}", *requests_served.lock().unwrap());
}
`,
        },
      ],
    },
  ],
};
