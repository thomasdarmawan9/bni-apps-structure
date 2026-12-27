export class Rupiah {
  constructor(amount) {
    if (!Number.isSafeInteger(amount) || amount < 0) throw new Error('Invalid rupiah value');
    this.amount = amount;
    Object.freeze(this);
  }

  equals(other) {
    return other instanceof Rupiah && this.amount === other.amount;
  }

  plus(other) {
    return new Rupiah(this.amount + other.amount);
  }
}

export class TransferBatch {
  #lines = new Map();
  #total = new Rupiah(0);
  #limit;

  constructor(limit) {
    this.#limit = new Rupiah(limit);
  }

  add({ id, amount }) {
    if (this.#lines.has(id)) throw new Error('Duplicate transfer');
    const value = new Rupiah(amount);
    const total = this.#total.plus(value);
    if (!value.amount || total.amount > this.#limit.amount) throw new Error('Invalid batch total');
    this.#lines.set(id, Object.freeze({ id, value }));
    this.#total = total;
  }

  snapshot() {
    return { transferIds: [...this.#lines.keys()], total: this.#total.amount };
  }
}

export function requiresSecondApproval(batch, approvalPolicy) {
  return batch.snapshot().total >= approvalPolicy.reviewAt;
}

export function run() {
  const batch = new TransferBatch(100_000);
  batch.add({ id: 'T-1', amount: 50_000 });
  batch.add({ id: 'T-2', amount: 20_000 });
  return { ...batch.snapshot(), needsReview: requiresSecondApproval(batch, { reviewAt: 60_000 }) };
}
