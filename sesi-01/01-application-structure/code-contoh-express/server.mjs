const [variant = 'after', portText = '3000', ...extra] = process.argv.slice(2);
const port = Number(portText);
if (!['before', 'after'].includes(variant) || !Number.isInteger(port) || port < 1 || port > 65_535 || extra.length) {
  console.error('Gunakan npm run express -- [before|after] [port].');
  process.exit(1);
}

const { createApp } = await import(`./${variant}.mjs`);
const server = createApp().listen(port, '127.0.0.1');
server.on('listening', () => console.log(`${variant}: http://127.0.0.1:${port}/transfers/quote`));
server.on('error', (error) => {
  console.error(error.message);
  process.exitCode = 1;
});
