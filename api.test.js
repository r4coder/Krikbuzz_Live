const test = require('node:test'), assert = require('node:assert'), { spawn } = require('child_process');
test('contract', async t => {
  const s = spawn('node', ['server.js'], { env: { ...process.env, PORT: '3999', DB_PATH: ':memory:', BALL_MS: '50', LLM_API_KEY: '' } });
  t.after(() => s.kill());
  await new Promise(r => s.stdout.once('data', r));
  const call = async (p, body, token) => { const r = await fetch('http://localhost:3999/api' + p, { method: body ? 'POST' : 'GET',
    headers: { 'content-type': 'application/json', authorization: 'Bearer ' + token }, body: body && JSON.stringify(body) });
    return [r.status, await r.json()]; };
  assert.equal((await call('/health'))[1].status, 'ok');
  const [, { token }] = await call('/auth/signup', { email: 'a@b.co', password: 'secret1', name: 'A' });
  assert.equal((await call('/matches/demo/simulate', {}, token))[0], 403);
  const p = { innings: 1, over: 19, bucket: '6-10' };
  assert.equal((await call('/matches/demo/predictions', p, token))[0], 201);
  assert.equal((await call('/matches/demo/predictions', p, token))[0], 409);
  for (let i = 0; i < 5; i++) assert.equal((await call('/matches/demo/chat', { text: 'go' }, token))[0], 201);
  assert.equal((await call('/matches/demo/chat', { text: 'go' }, token))[0], 429);
  const [, { balls }] = await call('/matches/demo/balls?since=2');
  balls.forEach((b, i) => assert.equal(b.seq, 3 + i));
});
