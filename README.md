# Expenses API

- Full name: Mukhtarova Dana
- Group: SE-2530
- Last digit of student ID: 9
- Variant: 9 (Expenses)

## Install and run

Requires Node.js 22 or newer.

```bash
npm install
npm start
npm run dev
```

The server uses PORT or 3000.

## Endpoints

Replace `<id>` with an existing expense ID.
The examples use Git Bash.

| Method | Path | Example |
|---|---|---|
| GET | `/` | `curl http://localhost:3000/` |
| GET | `/api/expenses` | `curl "http://localhost:3000/api/expenses?category=Food"` |
| GET | `/api/expenses/:id` | `curl http://localhost:3000/api/expenses/<id>` |
| POST | `/api/expenses` | `curl -X POST http://localhost:3000/api/expenses -H "Content-Type: application/json" -d '{"description":"Taxi","amount":1200,"category":"Transport","date":"2026-11-10"}'` |
| PUT | `/api/expenses/:id` | `curl -X PUT http://localhost:3000/api/expenses/<id> -H "Content-Type: application/json" -d '{"description":"Taxi","amount":1500,"category":"Transport","date":"2026-11-10"}'` |
| PATCH | `/api/expenses/:id` | `curl -X PATCH http://localhost:3000/api/expenses/<id> -H "Content-Type: application/json" -d '{"amount":1300}'` |
| DELETE | `/api/expenses/:id` | `curl -X DELETE http://localhost:3000/api/expenses/<id>` |

## Fields

| Field | Required | Rule |
|---|---|---|
| description | Yes | Non-empty string |
| amount | Yes | Number greater than 0 |
| category | Yes | Non-empty string |
| date | No | YYYY-MM-DD |

## AI usage statement

I used Claude and ChatGPT to understand Node.js concepts and fix errors 
