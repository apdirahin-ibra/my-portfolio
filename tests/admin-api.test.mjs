import assert from 'node:assert/strict';
import test from 'node:test';
import { AdminApiError, requestAdminJson } from '../adminApi.ts';
import { getHomepageProjects } from '../data/featuredProjects.ts';
import { cloneDefaultContent, withCurrentContentDefaults } from '../data/defaultContent.ts';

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

test('the old specialties text updates without overwriting custom Studio copy', () => {
  const content = cloneDefaultContent();
  const labels = 'Business Software · Mobile Apps · Custom Websites · Web Platforms';
  assert.equal(content.profile.eyebrow, labels);
  for (const oldLabels of [
    'Web Development · AI Engineering · IT Systems',
    'Software Development · Applied AI · IT Infrastructure',
    'Software Development · Mobile Apps · Websites · Web Applications',
  ]) {
    content.profile.eyebrow = oldLabels;
    assert.equal(withCurrentContentDefaults(content).profile.eyebrow, labels);
  }
  content.profile.eyebrow = 'Web Development · Data Science';
  assert.equal(withCurrentContentDefaults(content).profile.eyebrow, 'Web Development · Data Science');
});

test('bundled service cards match the strip and replace only the untouched older defaults', () => {
  const content = cloneDefaultContent();
  const titles = content.profile.eyebrow.split(' · ');
  assert.deepEqual(content.services.map((service) => service.title), titles);
  content.services = [
    { id: 'service-web', number: '01', title: 'Digital products', description: 'High-performing websites and web applications shaped around real business goals.' },
    { id: 'service-ai', number: '02', title: 'Applied AI', description: 'Machine learning systems that classify, predict, recommend, and automate useful work.' },
    { id: 'service-it', number: '03', title: 'Technical systems', description: 'Secure, maintainable infrastructure and practical IT support that keep teams moving.' },
  ];
  assert.deepEqual(withCurrentContentDefaults(content).services.map((service) => service.title), titles);
  content.services[0].description = 'Updated in Studio.';
  assert.deepEqual(withCurrentContentDefaults(content).services, content.services);
  content.services = [];
  assert.deepEqual(withCurrentContentDefaults(content).services, []);
});

test('the toolkit upgrades untouched older defaults but keeps custom skills', () => {
  const content = cloneDefaultContent();
  assert.deepEqual(content.skillGroups.map((group) => group.id), ['skill-web', 'skill-backend', 'skill-ai', 'skill-it']);
  assert.ok(content.skillGroups.find((group) => group.id === 'skill-backend').skills.includes('Cloudflare D1'));
  content.skillGroups = [
    { id: 'skill-web', title: 'Product engineering', description: 'Modern interfaces and dependable backends.', skills: ['React', 'TypeScript', 'JavaScript', 'Node.js', 'Next.js', 'PHP', 'WordPress', 'PostgreSQL'] },
    { id: 'skill-ai', title: 'AI & data', description: 'Models that solve concrete problems.', skills: ['Python', 'TensorFlow', 'PyTorch', 'Scikit-learn', 'NLP', 'Computer Vision', 'Pandas', 'Generative AI'] },
    { id: 'skill-it', title: 'Systems & delivery', description: 'The foundations behind reliable products.', skills: ['Linux', 'Networking', 'Cloud services', 'Cybersecurity', 'System administration', 'Databases', 'Git', 'Technical support'] },
  ];
  assert.deepEqual(withCurrentContentDefaults(content).skillGroups, cloneDefaultContent().skillGroups);
  content.skillGroups[0].skills.push('Custom technology');
  assert.deepEqual(withCurrentContentDefaults(content).skillGroups, content.skillGroups);
});
