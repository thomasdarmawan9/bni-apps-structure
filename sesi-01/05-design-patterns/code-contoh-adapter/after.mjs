import { vendorSdk } from './vendor-sdk.mjs';

export function makeExternalAdapter(sdk) {
  return {
    find(id) {
      try {
        const raw = sdk.fetchRecord(id);
        const amount = Number(raw.nominal_idr);
        if (!Number.isSafeInteger(amount) || amount <= 0) throw new Error('Invalid vendor amount');
        return { id: raw.ref_code, amount };
      } catch (error) {
        if (error.code === 'NO_SUCH_REF') return null;
        throw error;
      }
    },
  };
}

function makeTransferDetails(port) {
  return (id) => port.find(id);
}

export function run() {
  const details = makeTransferDetails(makeExternalAdapter(vendorSdk));
  return ['T-1', 'missing'].map(details);
}
