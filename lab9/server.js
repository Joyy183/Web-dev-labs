const express = require('express');
const mongoose = require('mongoose');
const path = require('node:path');
const { Post, nextId } = require('./models/post');

require('dotenv').config({ path: path.join(__dirname, '.env'), quiet: true });

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

function nonemptyText(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function postNotFound(res) {
  return res.status(404).json({ error: 'Post not found.' });
}

app.param('id', async (req, res, next, id) => {
  if (!/^[1-9]\d*$/.test(id) || !Number.isSafeInteger(Number(id))) {
    return postNotFound(res);
  }
  req.post = await Post.findOne({ id: Number(id) });
  if (!req.post) {
    return postNotFound(res);
  }
  next();
});

app.get('/posts', async (req, res) => {
  res.json(await Post.find().sort({ id: 1 }));
});

app.get('/posts/:id', (req, res) => {
  res.json(req.post);
});

app.post('/posts', async (req, res) => {
  const { title = '', content } = req.body ?? {};
  if (typeof title !== 'string' || !nonemptyText(content)) {
    return res.status(400).json({ error: 'Provide nonempty content and a text title, if supplied.' });
  }
  const post = await Post.create({ id: await nextId('post'), title, content });
  res.location(`/posts/${post.id}`).status(201).json(post);
});

app.put('/posts/:id', async (req, res) => {
  const { title, content } = req.body ?? {};
  if ((title !== undefined && typeof title !== 'string') || !nonemptyText(content)) {
    return res.status(400).json({ error: 'Provide nonempty content and a text title, if supplied.' });
  }
  const changes = { content };
  if (title !== undefined) changes.title = title;
  const post = await Post.findByIdAndUpdate(req.post._id, { $set: changes }, {
    returnDocument: 'after',
    runValidators: true,
  });
  if (!post) return postNotFound(res);
  res.json(post);
});

app.delete('/posts/:id', async (req, res) => {
  const result = await Post.deleteOne({ _id: req.post._id });
  if (!result.deletedCount) return postNotFound(res);
  res.status(204).end();
});

app.get('/posts/:id/comments', (req, res) => {
  res.json(req.post.comments);
});

app.post('/posts/:id/comments', async (req, res) => {
  const { content } = req.body ?? {};
  if (!nonemptyText(content)) {
    return res.status(400).json({ error: 'Provide nonempty comment content.' });
  }
  const comment = { id: await nextId('comment'), content: content.trim() };
  const result = await Post.updateOne({ _id: req.post._id }, { $push: { comments: comment } }, {
    runValidators: true,
  });
  if (!result.matchedCount) return postNotFound(res);
  res.status(201).json(comment);
});

app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON body.' });
  }
  next(err);
});

async function start() {
  const mongoUri = process.env.MONGODB_URI ?? 'mongodb://127.0.0.1:27017/cse343_lab8';
  const port = Number(process.env.PORT ?? 3000);
  await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 5000 });
  await Post.init();
  const server = app.listen(port, '127.0.0.1');
  server.once('listening', () => {
    console.log(`Mini Twitter is running at http://127.0.0.1:${server.address().port}`);
  });
  server.once('error', error => {
    console.error(`Could not start the HTTP server: ${error.code ?? error.name}`);
    process.exit(1);
  });
}

start().catch(error => {
  console.error(`Could not initialize MongoDB (${error.name}). Check that MongoDB is running and MONGODB_URI is correct.`);
  process.exit(1);
});
