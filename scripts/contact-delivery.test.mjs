import { afterEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { sendContactMessage } from '../src/lib/contactDelivery.js';

const originalFetch = globalThis.fetch;
const valid = { name: 'Visitor', subject: '', message: 'Hello Salman' };
afterEach(() => { globalThis.fetch = originalFetch; });

// All delivery is mocked. These checks never send a real email.
test('submits the complete Unicode message to the owner, with a default subject', async () => {
  const message = 'Hello & thanks!\nLine two: \u0d28\u0d2e\u0d38\u0d4d\u0d15\u0d3e\u0d30\u0d02';
  let calls = 0;
  globalThis.fetch = async (url, options) => {
    calls++;
    assert.equal(url, 'https://formsubmit.co/ajax/salmanfaris.n@gmail.com');
    assert.equal(options.method, 'POST');
    const payload = JSON.parse(options.body);
    assert.equal(payload.name, 'Visitor');
    assert.equal(payload.subject, 'Portfolio enquiry');
    assert.equal(payload._subject, 'Portfolio: Portfolio enquiry');
    assert.equal(payload.message, message);
    assert.equal(payload._honey, '');
    return new Response(JSON.stringify({ success: 'true' }));
  };
  assert.equal(await sendContactMessage({ ...valid, name: '  Visitor  ', subject: '  ', message }), 'submitted');
  assert.equal(calls, 1);
});

test('uses the supplied subject and normalizes header line breaks', async () => {
  globalThis.fetch = async (_url, options) => {
    assert.equal(JSON.parse(options.body)._subject, 'Portfolio: A project opportunity');
    return new Response(JSON.stringify({ success: true }));
  };
  assert.equal(await sendContactMessage({ ...valid, subject: 'A project\r\nopportunity' }), 'submitted');
});

test('rejects blank and oversized fields without sending a request', async () => {
  globalThis.fetch = () => { assert.fail('Invalid form must not send'); };
  for (const fields of [{ name: '   ' }, { message: '\n ' }, { name: 'a'.repeat(121) }, { subject: 'a'.repeat(181) }, { message: 'a'.repeat(2501) }]) {
    await assert.rejects(sendContactMessage({ ...valid, ...fields }), /field limits/);
  }
});

test('does not mistake HTTP failures or service rejections for a submitted message', async () => {
  for (const [status, result] of [[500, { success: true }], [429, { success: false }], [200, { success: false }], [200, {}]]) {
    globalThis.fetch = async () => new Response(JSON.stringify(result), { status });
    await assert.rejects(sendContactMessage(valid), /could not be submitted/);
  }
});

test('network failures and invalid response bodies are recoverable errors', async () => {
  globalThis.fetch = async () => { throw new TypeError('Network failure'); };
  await assert.rejects(sendContactMessage(valid), /could not be submitted/);
  globalThis.fetch = async () => new Response('<html>Service unavailable</html>');
  await assert.rejects(sendContactMessage(valid), /could not be submitted/);
});

test('reports activation separately, including a rejected activation response', async () => {
  for (const success of [true, false]) {
    globalThis.fetch = async () => new Response(JSON.stringify({ success, message: 'Please activate this form. Check your inbox.' }));
    assert.equal(await sendContactMessage(valid), 'activation-required');
  }
});

test('aborts a stalled request rather than reporting success', async context => {
  context.mock.timers.enable({ apis: ['setTimeout'] });
  globalThis.fetch = (_url, { signal }) => new Promise((_resolve, reject) => {
    signal.addEventListener('abort', () => reject(new DOMException('Aborted', 'AbortError')), { once: true });
  });
  const result = assert.rejects(sendContactMessage(valid), error => {
    assert.equal(error.deliveryUncertain, true);
    assert.match(error.message, /may have arrived/);
    return true;
  });
  context.mock.timers.tick(30000);
  await result;
  context.mock.timers.reset();
});
