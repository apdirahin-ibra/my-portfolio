import assert from 'node:assert/strict';
import test from 'node:test';
import { AdminApiError, requestAdminJson } from '../adminApi.ts';
import { getHomepageProjects } from '../data/featuredProjects.ts';

test('admin handles empty, malformed, and HTML responses without reporting success', async (t) => {
  const responses = [
    new Response('', { status: 500 }),
    new Response('{"content":', { headers: { 'content-type': 'application/json' } }),
    new Response('<html>Fallback</html>', { headers: { 'content-type': 'text/html' } }),
  ];
  t.mock.method(globalThis, 'fetch', async () => responses.shift());
  for (let i = 0; i < 3; i++) {
    await assert.rejects(requestAdminJson('/api/admin/content'), {
      name: 'AdminApiError',
      message: /admin API.*unavailable/,
    });
  }
});

test('admin retains JSON error details and honours the HTTP status', async (t) => {
  t.mock.method(globalThis, 'fetch', async () => Response.json({ message: 'Unauthorized' }, { status: 401 }));
  await assert.rejects(requestAdminJson('/api/admin/content'), (error) => (
    error instanceof AdminApiError && error.status === 401 && error.message === 'Unauthorized'
  ));
});

test('a supported empty portfolio and successful updates keep their JSON payloads', async (t) => {
  const responses = [Response.json({ content: null }), Response.json({ ok: true })];
  t.mock.method(globalThis, 'fetch', async () => responses.shift());
  assert.deepEqual(await requestAdminJson('/api/admin/content'), { content: null });
  assert.deepEqual(await requestAdminJson('/api/admin/content', { method: 'PUT' }), { ok: true });
});

test('the homepage uses flagged projects first, fills the remaining slots, and stops at five', () => {
  const projects = Array.from({ length: 8 }, (_, i) => ({ id: i, featured: i === 3 || i === 4 }));
  assert.deepEqual(getHomepageProjects(projects).map((project) => project.id), [3, 4, 0, 1, 2]);
  assert.deepEqual(getHomepageProjects([]), []);
});
