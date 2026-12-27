import { useEffect, useState } from 'react';
import { loadTransfers } from '../data.js';

export function useTransfers() {
  const [transfers, setTransfers] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    loadTransfers(controller.signal).then(setTransfers).catch(() => {
      if (!controller.signal.aborted) setError('Riwayat gagal dimuat.');
    });
    return () => controller.abort();
  }, []);

  function addTransfer(recipient, amount) {
    const transfer = { id: crypto.randomUUID(), recipient, amount };
    setTransfers((current) => [...current, transfer]);
  }

  return { transfers, error, addTransfer };
}
