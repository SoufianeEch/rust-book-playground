# Rust Web Server — Interactive Step-by-Step Guide

An interactive local web application to learn Rust from scratch and build a multi-threaded TCP HTTP/1.1 web server, powered by your local `rustc` compiler and referencing **The Rust Programming Language Book** and the **`rustc` Book** (`https://doc.rust-lang.org/stable/rustc/index.html`).

## Features
- **Real Local `rustc` Execution**: Compile and run Rust code (and unit tests via `rustc --test`) directly in the browser.
- **`rustc` Flag Controls**: Toggle `--edition`, `-C opt-level=0..3`, `--test`, and `-D warnings` with a live preview of the exact `rustc` command.
- **Built-in `rustc --explain`**: Click any compiler error code badge (e.g., `E0382`) to read the official compiler explanation inline.
- **14 Progressive Lessons (5 Modules)**:
  1. Rust & `rustc` Foundations
  2. Ownership, Borrowing & String Slices
  3. Structs, Enums, Collections & Error Handling
  4. Traits, Testing & Fearless Concurrency
  5. Building a Multi-Threaded TCP HTTP/1.1 Web Server from Scratch

## Run Locally

Requires `node` and `rustc` (no `npm install` needed).

```bash
node server.mjs
```

Then open [http://127.0.0.1:3000](http://127.0.0.1:3000) in your browser.
