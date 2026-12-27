export function run() {
  const rows = [{ status: 'APPROVED' }, { status: 'PENDING' }];
  const screen = [];
  let filter = 'ALL';
  screen.push(rows.length);
  // View memegang aturan filter dan memanggil render setiap kali state berubah.
  filter = 'PENDING';
  screen.push(rows.filter(({ status }) => status === filter).length);
  return screen;
}
