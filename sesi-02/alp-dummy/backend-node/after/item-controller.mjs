import { Router } from 'express';
import { isJson, sendError } from '../http.mjs';

export function itemRoutes(service) {
  const routes = Router();
  routes.get('/', (request, response) => response.json(service.list()));

  routes.post('/', (request, response) => {
    if (!isJson(request)) return sendError(response, 415, 'UNSUPPORTED_MEDIA_TYPE', 'Request must be JSON');
    const name = typeof request.body?.name === 'string' ? request.body.name.trim() : '';
    if (!name) return sendError(response, 400, 'VALIDATION_ERROR', 'Name is required');
    if (name.length > 80) {
      return sendError(response, 400, 'VALIDATION_ERROR', 'Name must be at most 80 characters');
    }
    return response.status(201).json(service.create({ name }));
  });
  return routes;
}
