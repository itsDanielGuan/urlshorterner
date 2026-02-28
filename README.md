# URL Shortener (Local)

Local URL shortener built with **React** (frontend), **Express + TypeScript** (backend), and **PostgreSQL**.

## Quick start

```bash
docker compose up --build
```

Then open:
- Frontend: `http://localhost:5173`
- Backend health: `http://localhost:3000/health`
    - Should return {"okay":true}

## Requirements
- Docker Desktop (or Docker Engine) with `docker compose`

## Ports
- Frontend: `http://localhost:5173`
- Backend/API: `http://localhost:3000`
- Short links (redirect on successful): `http://localhost:3000/<code>`

## API

### Create short URL
`POST /api/urls`

Body:
```json
{ "longUrl": "https://example.com" }
```

### List URLs
`GET /api/urls`

### Redirect
`GET /:code`

## Demo video checklist
- Run `docker compose up --build`
- In the UI, shorten a URL
- Verify it appears in the list
- Open the short link and show it redirects correctly

## AI tools disclosure (for take-home requirement)
This project was built with the help of Cursor (AI coding assistant). Due to the requirements for a single command start, cursor was used to build the services in a monorepo with docker. Refinements were added manually or iterated with the chat bot. All changes were read through.

The conversation transcript has been attached under "cursor_general_chat_introduction".


