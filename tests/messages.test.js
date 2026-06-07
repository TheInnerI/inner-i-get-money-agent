const request = require('supertest');
const express = require('express');
const messagesRoute = require('../app/backend/routes/messages');

const app = express();
app.use(express.json());
app.use('/api/messages', messagesRoute);

describe('GET /api/messages', () => {
  it('returns messages array', async () => {
    const res = await request(app).get('/api/messages');
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('messages');
  });
});
