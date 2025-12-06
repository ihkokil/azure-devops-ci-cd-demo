const request = require('supertest');
const app = require('../src/app');
const assert = require('assert');

describe('GET /health', () => {
  it('should return 200 OK and status UP', async () => {
    const response = await request(app)
      .get('/health')
      .expect('Content-Type', /json/)
      .expect(200);

    assert.strictEqual(response.body.status, 'UP');
  });
});

describe('GET /', () => {
  it('should return 200 OK and welcome message', async () => {
    const response = await request(app)
      .get('/')
      .expect('Content-Type', /json/)
      .expect(200);

    assert.ok(response.body.message.includes('Azure DevOps'));
  });
});
