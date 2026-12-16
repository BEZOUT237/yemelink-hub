import assert from 'node:assert/strict';

// Run with bun so the project's public .env connection values are loaded.
const url = process.env.VITE_SUPABASE_URL;
const key = process.env.VITE_SUPABASE_PUBLISHABLE_KEY;
assert.ok(url && key, 'Public Cloud connection values are required');
const invalidBodies = [
  { messages: [{ role: 'system', content: 'Not permitted' }] },
  { messages: [{ role: 'user', content: '   ' }] },
  { messages: Array.from({ length: 51 }, () => ({ role: 'user', content: 'Hello' })) },
];
for (const body of invalidBodies) {
  const response = await fetch(`${url}/functions/v1/yemelink-assistant`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', apikey: key },
    body: JSON.stringify(body),
  });
  assert.equal(response.status, 400, 'Invalid conversations must be rejected without inference');
}
console.log('Assistant validation passed: role, empty content, and conversation limit.');