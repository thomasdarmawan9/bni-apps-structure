import { fileURLToPath } from 'node:url';
import { makeAfterApp } from './after.mjs';
import { makeBeforeApp } from './before.mjs';
import { openDatabase } from './database.mjs';

const [version = 'after', portText = '3200', ...extra] = process.argv.slice(2);
const port = Number(portText);
const versions = new Map([['before', makeBeforeApp], ['after', makeAfterApp]]);
if (!versions.has(version) || !Number.isInteger(port) || port < 1 || port > 65_535 || extra.length) {
  console.error('Gunakan npm run s2:api -- [before|after] [port].');
  process.exit(1);
}

const filename = process.env.ALP_DB_FILE || fileURLToPath(new URL(`../.lab-data/node-${version}.sqlite`, import.meta.url));
const database = openDatabase(filename);
const server = versions.get(version)(database).listen(port, '127.0.0.1');
server.on('listening', () => console.log(`Inventaris ${version}: http://127.0.0.1:${port}/api/items`));
server.on('error', (error) => {
  console.error(error.message);
  database.close();
  process.exitCode = 1;
});
for (const signal of ['SIGINT', 'SIGTERM']) {
  process.once(signal, () => server.close(() => database.close()));
}
