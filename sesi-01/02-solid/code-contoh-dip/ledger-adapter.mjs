// Bentuk record vendor sengaja berbeda dari kontrak use case.
const ledgerRows = new Map([['T-1', { transfer_id: 'T-1', nominal_idr: 50_000 }]]);

export function lookupLedgerRow(id) {
  return ledgerRows.get(id);
}

export const ledgerAdapter = {
  find(id) {
    const row = lookupLedgerRow(id);
    return row ? { id: row.transfer_id, amount: row.nominal_idr } : null;
  },
};
