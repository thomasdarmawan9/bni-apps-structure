export function makeQueue({ maxAttempts = 3 } = {}) {
  const pending = [];
  const deadLetters = [];

  return {
    deadLetters,
    publish: (event) => pending.push(event),
    async drain(consume) {
      // Consumer tunggal memproses FIFO. Retry event ini selesai sebelum event berikutnya.
      for (const event of pending.splice(0)) {
        for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
          try {
            await consume(event);
            break;
          } catch (error) {
            if (attempt === maxAttempts) deadLetters.push({ id: event.id, attempts: attempt, reason: error.message });
          }
        }
      }
    },
  };
}
