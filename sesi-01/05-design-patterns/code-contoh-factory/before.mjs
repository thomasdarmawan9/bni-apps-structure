export function run() {
  const recipient = 'Nadia';
  const channel = 'email';
  // Client memilih channel, konfigurasi, dan cara mengirim.
  if (channel === 'email') {
    const from = 'transfer@example.test';
    return { channel, from, message: `Transfer untuk ${recipient}` };
  }
  if (channel === 'sms') return { channel, message: `Transfer untuk ${recipient}` };
  throw new Error('Unknown channel');
}
