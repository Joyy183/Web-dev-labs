# CSE343 Lab 9 — Mini Twitter with MongoDB

Farah Khaled Ahmed · 24p0123

## Run locally

Open this folder in VS Code. For MongoDB Atlas, copy `.env.example` to `.env` and set `MONGODB_URI` to the connection string for your cluster, including the database name `cse343_lab8`. You can also set `MONGODB_URI` in the terminal. Keep `.env` local.

From the terminal, run the following with Node.js 18 or newer.

```sh
npm ci
npm start
```

Open `http://127.0.0.1:3000`. Posts and their comments are saved in the `posts` collection of `cse343_lab8` and survive app restarts. In MongoDB Atlas, open Data Explorer and select that database and collection to inspect your posts.

If `MONGODB_URI` is unset, the app uses local MongoDB at `mongodb://127.0.0.1:27017/cse343_lab8`. Set `PORT` in `.env` or the terminal to use a different HTTP port.

In a VS Code PowerShell terminal, use `npm.cmd ci` and `npm.cmd start` if PowerShell blocks the `npm.ps1` launcher.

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
