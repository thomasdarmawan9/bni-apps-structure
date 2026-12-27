export function run() {
  const messages = [];
  function submit(transferId) {
    messages.push(`Transfer ${transferId} tercatat`);
    return 'NOTIFIED';
  }

  const statusOnReturn = submit('T-1');
  return { statusOnReturn, notifications: messages };
}
