const sharedAccount = {
  account_no: 'A-100', available_balance: 250_000, customer_full_name: 'Nadia',
};

function buildReceiptNotification(accountRow, transferId) {
  return { recipient: accountRow.customer_full_name, message: `Transfer ${transferId} tercatat` };
}

export const run = () => buildReceiptNotification(sharedAccount, 'T-1');
