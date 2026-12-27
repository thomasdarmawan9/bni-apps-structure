export function makeTransferSubject() {
  const subscribers = new Set();
  return {
    subscribe(observer) {
      subscribers.add(observer);
      return () => subscribers.delete(observer);
    },
    approve(id) {
      const event = Object.freeze({ id, status: 'APPROVED' });
      for (const observe of [...subscribers]) observe(event);
    },
  };
}

export function run() {
  const subject = makeTransferSubject();
  const reactions = [];
  const unwatch = subject.subscribe(({ status }) => reactions.push(`view: ${status}`));
  const unaudit = subject.subscribe(({ id }) => reactions.push(`audit: ${id}`));
  subject.approve('T-1');
  unwatch();
  unaudit();
  return reactions;
}
