import { exercise } from './scenario.mjs';

function makeController(store) {
  return ({ id, forceFailure }) => {
    store.transfers.push(id);
    if (forceFailure) return { status: 503, error: 'LEDGER_UNAVAILABLE' };
    store.ledger.push(id);
    return { status: 201, id };
  };
}

export const run = () => exercise(makeController);
