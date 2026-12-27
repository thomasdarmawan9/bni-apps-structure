import { Router } from 'express';

export function transferRoutes(quoteTransfer) {
  const router = Router();

  router.post('/quote', (request, response) => {
    const { accountId, amount } = request.body ?? {};
    if (typeof accountId !== 'string' || !accountId.trim() || !Number.isSafeInteger(amount)) {
      return response.status(400).json({ error: 'INVALID_REQUEST' });
    }

    const result = quoteTransfer({ accountId, amount });
    return response.status(result.error ? 422 : 200).json(result);
  });

  return router;
}
