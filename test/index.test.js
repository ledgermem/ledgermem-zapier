const nock = require('nock');
const zapier = require('zapier-platform-core');
const App = require('../index');

const appTester = zapier.createAppTester(App);
zapier.tools.env.inject();

const authData = { apiKey: 'test_key', workspaceId: 'ws_test' };
const BASE = 'https://api.getmnemo.xyz';

afterEach(() => nock.cleanAll());

describe('authentication', () => {
  test('test endpoint hits /v1/search', async () => {
    nock(BASE).post('/v1/search', { query: 'test', limit: 1 }).reply(200, { hits: [] });
    const result = await appTester(App.authentication.test, { authData });
    expect(result.workspaceId).toBe('ws_test');
  });
});

describe('triggers.new_memory', () => {
  test('returns memory list', async () => {
    nock(BASE)
      .get('/v1/memories')
      .query({ limit: 25 })
      .reply(200, { items: [{ id: 'mem_1', content: 'hi' }] });
    const result = await appTester(App.triggers.new_memory.operation.perform, { authData });
    expect(result[0].id).toBe('mem_1');
  });
});

describe('creates.add_memory', () => {
  test('posts content', async () => {
    nock(BASE)
      .post('/v1/memories', { content: 'hello' })
      .reply(201, { id: 'mem_2', content: 'hello' });
    const result = await appTester(App.creates.add_memory.operation.perform, {
      authData,
      inputData: { content: 'hello' },
    });
    expect(result.id).toBe('mem_2');
  });
});

describe('creates.search_memory', () => {
  test('returns hits array', async () => {
    nock(BASE)
      .post('/v1/search', { query: 'q', limit: 5 })
      .reply(200, { hits: [{ id: 'mem_3', score: 0.9 }] });
    const result = await appTester(App.creates.search_memory.operation.perform, {
      authData,
      inputData: { query: 'q' },
    });
    expect(result).toHaveLength(1);
    expect(result[0].score).toBe(0.9);
  });
});

describe('creates.update_memory', () => {
  test('patches memory', async () => {
    nock(BASE)
      .patch('/v1/memories/mem_4', { content: 'new' })
      .reply(200, { id: 'mem_4', content: 'new' });
    const result = await appTester(App.creates.update_memory.operation.perform, {
      authData,
      inputData: { id: 'mem_4', content: 'new' },
    });
    expect(result.content).toBe('new');
  });
});

describe('creates.delete_memory', () => {
  test('deletes memory', async () => {
    nock(BASE).delete('/v1/memories/mem_5').reply(204);
    const result = await appTester(App.creates.delete_memory.operation.perform, {
      authData,
      inputData: { id: 'mem_5' },
    });
    expect(result.deleted).toBe(true);
  });
});
