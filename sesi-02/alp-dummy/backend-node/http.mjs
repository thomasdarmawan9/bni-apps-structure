import express from 'express';
import { DuplicateItemName } from './duplicate-item-name.mjs';

export function sendError(response, status, code, message) {
  return response.status(status).json({ code, message });
}

export function createApp(itemRoutes) {
  const app = express();
  app.use('/api/items', express.json({ strict: false }), itemRoutes);
  app.use((request, response) => sendError(response, 404, 'NOT_FOUND', 'Route not found'));
  app.use((error, request, response, next) => {
    if (response.headersSent) return next(error);
    if (error instanceof DuplicateItemName) {
      return sendError(response, 409, 'DUPLICATE_ITEM', 'An item with that name already exists');
    }
    if (error.type === 'entity.parse.failed') {
      return sendError(response, 400, 'INVALID_JSON', 'Malformed JSON body');
    }
    if (error.type === 'entity.too.large') {
      return sendError(response, 413, 'REQUEST_TOO_LARGE', 'Request body is too large');
    }
    console.error(error);
    return sendError(response, 500, 'INTERNAL_ERROR', 'Could not complete the request');
  });
  return app;
}

export function isJson(request) {
  return request.get('Content-Type')?.split(';', 1)[0].trim().toLowerCase() === 'application/json';
}
