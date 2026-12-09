# Rust Web Server: Interactive Step-by-Step Guide

An interactive local web application to learn Rust from scratch and build a multi-threaded TCP HTTP/1.1 web server, powered by `rustc` and referencing **The Rust Programming Language Book** and the **`rustc` Book** (`https://doc.rust-lang.org/stable/rustc/index.html`).

## Run Locally with Docker (Recommended)

```bash
docker compose up --build
```

Then open **http://127.0.0.1:3000** in your browser.

To run in the background:
```bash
docker compose up -d --build
```

To stop:
```bash
docker compose down
```

Optional: pass your Groq API key for the AI Tutor (or paste it directly inside the UI):
```bash
GROQ_API_KEY="gsk_..." docker compose up -d --build
```

## Run Directly Without Docker

Requires local `node` and `rustc` (zero `npm install` needed):

```bash
node server.mjs
```

Then open **http://127.0.0.1:3000**.
