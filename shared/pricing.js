export function formatPKR(amount) {
  return `PKR ${Number(amount).toLocaleString('en-PK')}`
}

export function deliveryFor(subtotal) {
  if (!subtotal || subtotal >= 5000) return 0
  return 250
}

export function summarize(items) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const delivery = deliveryFor(subtotal)
  return { subtotal, delivery, total: subtotal + delivery }
}

export function lineIdFor(item) {
  return [item.productId, item.size || '-', item.color || '-'].join('|')
}
