# Postman Lite REST Client

A lightweight REST client similar to Postman, built with Next.js (App Router) and a SQLite-backed history.

## Features
- Send HTTP requests (GET, POST, PUT, DELETE)
- Real-time response rendering without page reload
- Request history stored in SQLite via MikroORM
- Paginated history API
- Single-page layout with request form and history panel

## Tech Stack
- Frontend: Next.js, React, Tailwind CSS
- API: Next.js route handlers
- Database: SQLite
- ORM: MikroORM

## API Endpoints
- `POST /api/send-request` - Send HTTP request and save to history
- `GET /api/history?page=1` - Get paginated request history

## Flow
UI → Next.js API route → Axios → External API → Response → API route → UI

## Local Development
1) Install dependencies: `pnpm install`
2) Start dev server: `pnpm dev`
3) Open: http://localhost:3000
