import { settledTransfer } from './ledger.mjs';
import { makeNotification } from './notifications.mjs';

export function run() {
  const event = settledTransfer('T-1', 'A-100');
  return makeNotification(event, new Map([['A-100', { displayName: 'Nadia' }]]));
}
