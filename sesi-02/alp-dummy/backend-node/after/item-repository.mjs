export function makeItemRepository(database) {
  const list = database.prepare('SELECT id, name FROM items ORDER BY id');
  const insert = database.prepare(`
    INSERT INTO items (name, name_key) VALUES (?, ?)
    ON CONFLICT(name_key) DO NOTHING RETURNING id, name
  `);

  return {
    list: () => list.all(),
    insert: ({ name, nameKey }) => insert.get(name, nameKey),
  };
}
