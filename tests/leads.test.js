const request = require('supertest');
const express = require('express');
const leadsRoute = require('../app/backend/routes/leads');

const app = express();
app.use(express.json());
app.use('/api/leads', leadsRoute);

describe('GET /api/leads', () => {
  it('returns leads array', async () => {
    const res = await request(app).get('/api/leads');
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('leads');
  });
});

describe('POST /api/leads', () => {
  it('creates a lead', async () => {
    const res = await request(app)
      .post('/api/leads')
      .send({ Name: 'Test Lead', Phone: '+15551234567', Source: 'test' });
    expect(res.statusCode).toBe(200);
    expect(res.body.lead.fields.Name).toBe('Test Lead');
  });
});
