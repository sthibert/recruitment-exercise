# Blog App Backend

A simple RESTful API for managing blog posts. Designed for live coding, debugging, and technical exercises.

## Features

- List all blog posts
- Create a new blog post
- In-memory data storage (no database required)
- Simple authentication using a shared secret

## Getting Started

```bash
npm install
npm run dev
```

The server will start on the port defined in `.env` (default: 3000).

## API Endpoints

- `GET /posts` — List all posts (requires `x-api-secret` header)
- `POST /posts` — Create a new post (requires `x-api-secret` header)

## Environment Variables

- `PORT` — Port to run the server (default: 3000)
- `SECRET` — Shared secret for API authentication
