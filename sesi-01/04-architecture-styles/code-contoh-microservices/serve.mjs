import { createAccountsApp, createQuotesApp } from './apps.mjs';

const [role, portText, origin, ...extra] = process.argv.slice(2);
const port = Number(portText);
if (extra.length || !['accounts', 'quotes'].includes(role)
    || !Number.isInteger(port) || port < 0 || port > 65_535
    || (role === 'accounts' && origin) || (role === 'quotes' && !URL.canParse(origin ?? ''))) {
  console.error('Gunakan npm run services -- accounts <port> atau quotes <port> <accounts-url>.');
  process.exit(1);
}

const app = role === 'accounts' ? createAccountsApp() : createQuotesApp(origin);
const server = app.listen(port, '127.0.0.1');
server.on('listening', () => {
  const url = `http://127.0.0.1:${server.address().port}`;
  console.log(`${role}: ${url}`);
  process.send?.({ url });
});
server.on('error', (error) => {
  console.error(error.message);
  process.exitCode = 1;
});
