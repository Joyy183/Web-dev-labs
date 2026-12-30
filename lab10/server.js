const app = require('./app');
const mongoose = require('mongoose');
const { Post } = require('./models/post');

async function start() {
  const { PORT = '5000', MONGO_URI } = process.env;
  if (!MONGO_URI) throw new Error('Missing MONGO_URI');
  await mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 15000 });
  await Post.init();
  const server = app.listen(Number(PORT), '0.0.0.0', () => console.log('Listening on port', PORT));
  function stop() {
    server.close(() => mongoose.disconnect());
  }
  process.once('SIGTERM', stop);
  process.once('SIGINT', stop);
}
start().catch(error => {
  console.error('Startup failed. Check PORT, MONGO_URI and MongoDB availability.', error.name);
  process.exit(1);
});
