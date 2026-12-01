# CSE343 Lab 8 — Mini Twitter

Farah Khaled Ahmed · 24p0123

## Run locally

From this folder, run the following with Node.js 18 or newer.

```sh
npm ci
npm start
```

Open `http://127.0.0.1:3000`. The feed starts empty. Data lives in JavaScript arrays and resets when the server restarts.

## REST API

Send JSON with `Content-Type: application/json` for `POST` and `PUT` requests.

| Method | Path | Request body and result |
| --- | --- | --- |
| GET | `/posts` | Lists all posts (200) |
| GET | `/posts/:id` | Returns the post (200) |
| POST | `/posts` | `content` and optional `title`. Creates a post (201) |
| PUT | `/posts/:id` | `content` and optional `title`. Updates the post (200) |
| DELETE | `/posts/:id` | Deletes the post and its comments (204) |
| GET | `/posts/:id/comments` | Lists the post's comments (200) |
| POST | `/posts/:id/comments` | `content`. Adds a comment (201) |

A missing post returns `404`. Malformed JSON or invalid body fields return `400`.
