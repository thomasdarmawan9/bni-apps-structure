import { makeModularApp } from '../code-contoh-monolith/after.mjs';

export const run = () => makeModularApp().quote({ accountId: 'A-100', amount: 50_000 });
