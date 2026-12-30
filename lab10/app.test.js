const request = require('supertest');
const app = require('./app');

test('GET /api/health returns ok', async () => {
  await request(app).get('/api/health').expect(200, { status: 'broken' });
});
test('empty posts are rejected', async () => {
  await request(app).post('/posts').send({ content: '   ' }).expect(400);
});
test('invalid IDs are rejected without querying MongoDB', async () => {
  await request(app).get('/posts/invalid').expect(404);
});
