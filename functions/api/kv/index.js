import { checkAuth, unauthorized, jsonResponse } from '../../_shared.js';

// GET /api/kv?prefix=csvdata:  → { keys: [...], prefix, shared:true }
export async function onRequestGet(context) {
  const { request, env } = context;
  if (!checkAuth(request, env)) return unauthorized();

  const url = new URL(request.url);
  const prefix = url.searchParams.get('prefix') || undefined;

  const listResult = await env.INVENTORY_KV.list({ prefix });
  const keys = listResult.keys.map(k => k.name);
  return jsonResponse({ keys, prefix: prefix || null, shared: true });
}
