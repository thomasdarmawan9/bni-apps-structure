/** @param {{find(id: string): {id: string, amount: number} | null}} port */
export function makeGetTransfer(port) {
  return (id) => port.find(id);
}
