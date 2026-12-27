import { makeQueue } from './queue.mjs';

export function makeNotificationConsumer(send) {
  const processed = new Set();
  return async (event) => {
    if (processed.has(event.id)) return;
    await send(event.transferId);
    processed.add(event.id);
  };
}

export async function run() {
  const notifications = [];
  const queue = makeQueue();
  const sendAttempts = new Map();
  const consume = makeNotificationConsumer((transferId) => {
    const attempt = (sendAttempts.get(transferId) ?? 0) + 1;
    sendAttempts.set(transferId, attempt);
    if (transferId === 'T-2') throw new Error('Destination unavailable');
    if (attempt === 1) throw new Error('Temporary failure');
    notifications.push(`Transfer ${transferId} tercatat`);
  });

  function submit(event) {
    queue.publish(event);
    return 'QUEUED';
  }

  const primary = { id: 'evt-1', type: 'TransferRecorded', transferId: 'T-1' };
  const statusOnReturn = submit(primary);
  queue.publish(primary); // Redelivery dari channel.
  queue.publish({ id: 'evt-2', type: 'TransferRecorded', transferId: 'T-2' });

  await queue.drain(consume);
  return { statusOnReturn, notifications, sendAttempts: Object.fromEntries(sendAttempts), deadLetters: queue.deadLetters };
}
