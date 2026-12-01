const express = require('express');
const path = require('node:path');

const app = express();
const posts = [];
let nextPostId = 1;
let nextCommentId = 1;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

function nonemptyText(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

app.param('id', (req, res, next, id) => {
  req.post = posts.find(post => String(post.id) === id);
  if (!req.post) {
    return res.status(404).json({ error: 'Post not found.' });
  }
  next();
});

app.get('/posts', (req, res) => {
  res.json(posts);
});

app.get('/posts/:id', (req, res) => {
  res.json(req.post);
});

app.post('/posts', (req, res) => {
  const { title = '', content } = req.body ?? {};
  if (typeof title !== 'string' || !nonemptyText(content)) {
    return res.status(400).json({ error: 'Provide nonempty content and a text title, if supplied.' });
  }
  const post = { id: nextPostId++, title: title.trim(), content: content.trim(), comments: [] };
  posts.push(post);
  res.location(`/posts/${post.id}`).status(201).json(post);
});

app.put('/posts/:id', (req, res) => {
  const { title = req.post.title, content } = req.body ?? {};
  if (typeof title !== 'string' || !nonemptyText(content)) {
    return res.status(400).json({ error: 'Provide nonempty content and a text title, if supplied.' });
  }
  Object.assign(req.post, { title: title.trim(), content: content.trim() });
  res.json(req.post);
});

app.delete('/posts/:id', (req, res) => {
  posts.splice(posts.indexOf(req.post), 1);
  res.status(204).end();
});

app.get('/posts/:id/comments', (req, res) => {
  res.json(req.post.comments);
});

app.post('/posts/:id/comments', (req, res) => {
  const { content } = req.body ?? {};
  if (!nonemptyText(content)) {
    return res.status(400).json({ error: 'Provide nonempty comment content.' });
  }
  const comment = { id: nextCommentId++, content: content.trim() };
  req.post.comments.push(comment);
  res.status(201).json(comment);
});

app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON body.' });
  }
  next(err);
});

const port = Number(process.env.PORT ?? 3000);
const server = app.listen(port, '127.0.0.1', () => {
  console.log(`Mini Twitter is running at http://127.0.0.1:${server.address().port}`);
});
