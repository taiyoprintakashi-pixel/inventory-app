import { checkAuth, unauthorized, jsonResponse } from '../../_shared.js';

// GET /api/kv/:key  → { key, value, shared:true } または null
export async function onRequestGet(context) {
  const { request, env, params } = context;
  if (!checkAuth(request, env)) return unauthorized();

  const key = params.key;
  const value = await env.INVENTORY_KV.get(key);
  if (value === null) {
    return jsonResponse(null);
  }
  return jsonResponse({ key, value, shared: true });
}

// PUT /api/kv/:key  body: { value: "..." }  → { key, value, shared:true }
export async function onRequestPut(context) {
  const { request, env, params } = context;
  if (!checkAuth(request, env)) return unauthorized();

  const key = params.key;
  let body;
  try {
    body = await request.json();
  } catch (e) {
    return jsonResponse({ error: 'invalid json body' }, 400);
  }
  await env.INVENTORY_KV.put(key, body.value);
  return jsonResponse({ key, value: body.value, shared: true });
}

// DELETE /api/kv/:key → { key, deleted:true, shared:true }
export async function onRequestDelete(context) {
  const { request, env, params } = context;
  if (!checkAuth(request, env)) return unauthorized();

  const key = params.key;
  await env.INVENTORY_KV.delete(key);
  return jsonResponse({ key, deleted: true, shared: true });
}
