// Public contract dari Ledger. Model saldo tidak ikut dikirim.
export function settledTransfer(transferId, ownerRef) {
  return { transferId, ownerRef };
}
