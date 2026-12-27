export function makeTransferViewModel(model) {
  let filter = 'ALL';
  const observers = new Set();

  function getState() {
    const rows = model.list();
    const visible = filter === 'ALL' ? rows : rows.filter(({ status }) => status === filter);
    return { count: visible.length };
  }

  return {
    subscribe(render) {
      observers.add(render);
      render(getState());
      return () => observers.delete(render);
    },
    setFilter(next) {
      filter = next;
      const state = getState();
      for (const render of observers) render(state);
    },
  };
}

export function run() {
  const model = { list: () => [{ status: 'APPROVED' }, { status: 'PENDING' }] };
  const viewModel = makeTransferViewModel(model);
  const screen = [];
  const unsubscribe = viewModel.subscribe(({ count }) => screen.push(count));
  viewModel.setFilter('PENDING');
  unsubscribe();
  return screen;
}
