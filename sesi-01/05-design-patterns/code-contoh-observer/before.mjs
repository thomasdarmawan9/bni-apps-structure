export function run() {
  const reactions = [];
  function approve(id) {
    const transfer = { id, status: 'APPROVED' };
    reactions.push(`view: ${transfer.status}`);
    reactions.push(`audit: ${transfer.id}`);
  }

  approve('T-1');
  return reactions;
}
