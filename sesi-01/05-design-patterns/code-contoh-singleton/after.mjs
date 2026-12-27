export function createApp() {
  const auditEvents = [];
  const audit = { record: (event) => auditEvents.push(event) };
  // Satu instance per aplikasi, diinjeksikan dari composition root.
  const createQuote = (log) => () => log.record('quote.created');
  const viewQuote = (log) => () => log.record('quote.viewed');

  return {
    createQuote: createQuote(audit),
    viewQuote: viewQuote(audit),
    readAudit: () => [...auditEvents],
  };
}

export function run() {
  const app = createApp();
  app.createQuote();
  app.viewQuote();
  return app.readAudit();
}
