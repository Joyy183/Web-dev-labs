const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
  id: { type: Number, required: true },
  content: { type: String, required: true, trim: true },
}, { _id: false, id: false });

const postSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  title: { type: String, default: '', trim: true },
  content: { type: String, required: true, trim: true },
  comments: [commentSchema],
}, {
  id: false,
  versionKey: false,
  toJSON: { transform: (_doc, post) => { delete post._id; } },
});

const counterSchema = new mongoose.Schema({
  _id: String,
  value: { type: Number, required: true },
}, { versionKey: false });

const Post = mongoose.model('Post', postSchema);
const Counter = mongoose.model('Counter', counterSchema);

async function nextId(name) {
  const counter = await Counter.findByIdAndUpdate(name, { $inc: { value: 1 } }, {
    upsert: true,
    returnDocument: 'after',
  });
  return counter.value;
}

module.exports = { Post, Counter, nextId };
