import { exercise } from './scenario.mjs';

class LedgerUnavailable extends Error {}

function makeUnitOfWork(store) {
  return function inTransaction(operation) {
    const draft = { transfers: [...store.transfers], ledger: [...store.ledger] };
    const result = operation({
      saveTransfer: (id) => draft.transfers.push(id),
      saveLedgerEntry(id, forceFailure) {
        if (forceFailure) throw new LedgerUnavailable();
        draft.ledger.push(id);
      },
    });
    Object.assign(store, draft);
    return result;
  };
}

function makeRegister(inTransaction) {
  return ({ id, forceFailure }) => inTransaction((repository) => {
    repository.saveTransfer(id);
    repository.saveLedgerEntry(id, forceFailure);
    return { id };
  });
}

function makeController(store) {
  const register = makeRegister(makeUnitOfWork(store));
  return (input) => {
    try {
      return { status: 201, ...register(input) };
    } catch (error) {
      if (error instanceof LedgerUnavailable) return { status: 503, error: 'LEDGER_UNAVAILABLE' };
      throw error;
    }
  };
}

export const run = () => exercise(makeController);
