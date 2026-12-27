import { vendorSdk } from './vendor-sdk.mjs';

function transferDetails(id) {
  try {
    const raw = vendorSdk.fetchRecord(id);
    return { id: raw.ref_code, amount: Number(raw.nominal_idr) };
  } catch (error) {
    if (error.code === 'NO_SUCH_REF') return null;
    throw error;
  }
}

export const run = () => ['T-1', 'missing'].map(transferDetails);
