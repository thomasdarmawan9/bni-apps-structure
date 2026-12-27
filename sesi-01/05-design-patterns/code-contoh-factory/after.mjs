export function createNotifier(channel, settings) {
  if (channel === 'email') {
    return { send: (message) => ({ channel, from: settings.mailFrom, message }) };
  }
  if (channel === 'sms') return { send: (message) => ({ channel, message }) };
  throw new Error('Unknown channel');
}

function confirmTransfer(recipient, notifier) {
  return notifier.send(`Transfer untuk ${recipient}`);
}

export function run() {
  const notifier = createNotifier('email', { mailFrom: 'transfer@example.test' });
  return confirmTransfer('Nadia', notifier);
}
