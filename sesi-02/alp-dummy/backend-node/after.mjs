import { createApp } from './http.mjs';
import { itemRoutes } from './after/item-controller.mjs';
import { makeItemService } from './after/item-service.mjs';
import { makeItemRepository } from './after/item-repository.mjs';

export function makeAfterApp(database) {
  const repository = makeItemRepository(database);
  const service = makeItemService(repository);
  return createApp(itemRoutes(service));
}
