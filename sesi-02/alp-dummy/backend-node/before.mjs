import { Router } from 'express';
import { createApp, isJson, sendError } from './http.mjs';

export function makeBeforeApp(database) {
  const routes = Router();
  routes.get('/', (request, response) => {
    const rows = database.prepare('SELECT id, name FROM items ORDER BY id').all();
    response.json(rows);
  });

  routes.post('/', (request, response) => {
    // Baseline: parsing, aturan bisnis, SQL, dan respons berada di handler yang sama.
    if (!isJson(request)) return sendError(response, 415, 'UNSUPPORTED_MEDIA_TYPE', 'Request must be JSON');
    const name = typeof request.body?.name === 'string' ? request.body.name.trim() : '';
    if (!name) return sendError(response, 400, 'VALIDATION_ERROR', 'Name is required');
    if (name.length > 80) {
      return sendError(response, 400, 'VALIDATION_ERROR', 'Name must be at most 80 characters');
    }

    const item = database.prepare(`
      INSERT INTO items (name, name_key) VALUES (?, ?)
      ON CONFLICT(name_key) DO NOTHING RETURNING id, name
    `).get(name, name.toLowerCase());
    if (!item) return sendError(response, 409, 'DUPLICATE_ITEM', 'An item with that name already exists');
    return response.status(201).json(item);
  });
  return createApp(routes);
}
