import { ledgerAdapter } from './ledger-adapter.mjs';
import { makeGetTransfer } from './use-case.mjs';

// Composition root. Adapter konkret hanya dipilih di sini.
export const run = () => makeGetTransfer(ledgerAdapter)('T-1');
