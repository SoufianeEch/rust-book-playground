FROM node:22-bookworm-slim AS node_bin

FROM rust:1-slim-bookworm

# Copy Node.js runtime (same Debian Bookworm glibc, works on amd64 & arm64)
COPY --from=node_bin /usr/local/bin/node /usr/local/bin/node

# Create a non-root user (UID 1000, compatible with Hugging Face Spaces & Render)
RUN useradd -m -u 1000 appuser

WORKDIR /app

# Copy application files
COPY --chown=appuser:appuser server.mjs ./
COPY --chown=appuser:appuser public ./public

USER appuser

# Bind to all interfaces; default port 7860 works on Hugging Face Spaces
# Render/Koyeb override PORT automatically via environment variable
ENV HOST=0.0.0.0
ENV PORT=7860

EXPOSE 7860

CMD ["node", "server.mjs"]
