export class ReceiptBuilder {
  #fields = { locale: 'id-ID', note: '' };

  forTransfer(transferId, recipient) {
    this.#fields.transferId = transferId;
    this.#fields.recipient = recipient;
    return this;
  }

  withNote(note) {
    this.#fields.note = note;
    return this;
  }

  build() {
    if (!this.#fields.transferId || !this.#fields.recipient) throw new Error('Receipt needs a transfer and recipient');
    return Object.freeze({ ...this.#fields });
  }
}

export const run = () => new ReceiptBuilder().forTransfer('T-1', 'Nadia').withNote('Simulasi').build();
