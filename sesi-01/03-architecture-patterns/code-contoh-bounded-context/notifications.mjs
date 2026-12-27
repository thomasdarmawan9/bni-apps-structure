export function makeNotification({ transferId, ownerRef }, contacts) {
  const contact = contacts.get(ownerRef);
  if (!contact) throw new Error('Contact not found');
  return { recipient: contact.displayName, message: `Transfer ${transferId} tercatat` };
}
