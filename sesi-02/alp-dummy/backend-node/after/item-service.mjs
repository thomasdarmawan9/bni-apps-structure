import { DuplicateItemName } from '../duplicate-item-name.mjs';

export function makeItemService(repository) {
  return {
    list: () => repository.list(),
    create({ name }) {
      // Nama unik tanpa membedakan kapitalisasi. Constraint DB menjaga aturan pada request bersamaan.
      const item = repository.insert({ name, nameKey: name.toLowerCase() });
      if (!item) throw new DuplicateItemName();
      return item;
    },
  };
}
