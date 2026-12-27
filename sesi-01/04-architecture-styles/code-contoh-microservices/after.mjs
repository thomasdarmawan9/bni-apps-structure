import { fork } from 'node:child_process';
import { once } from 'node:events';
import { postJson, withServer } from '../../../shared/http.mjs';
import { createQuotesApp } from './apps.mjs';

export async function run() {
  const worker = fork(new URL('./serve.mjs', import.meta.url), ['accounts', '0'], {
    execArgv: [], stdio: ['ignore', 'ignore', 'inherit', 'ipc'],
  });
  try {
    const [{ url: accountsUrl }] = await once(worker, 'message', { signal: AbortSignal.timeout(8_000) });
    return await withServer(createQuotesApp(accountsUrl), async (quotesUrl) => {
      const { status, body } = await postJson(`${quotesUrl}/transfers/quote`, {
        accountId: 'A-100', amount: 50_000,
      });
      if (status !== 200) throw new Error(`Quotes service returned HTTP ${status}`);
      return body;
    });
  } finally {
    if (worker.exitCode === null && worker.signalCode === null) {
      const stopped = once(worker, 'exit');
      worker.kill();
      await stopped;
    }
  }
}
