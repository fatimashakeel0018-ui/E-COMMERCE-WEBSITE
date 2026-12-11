export async function api(path, { method = 'GET', body, token } = {}) {
  const response = await fetch(path, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong. Please try again.')
  }
  return data
}

export function readOrders() {
  try {
    return JSON.parse(localStorage.getItem('velora-orders')) || []
  } catch {
    return []
  }
}

export function saveOrderLocally(order) {
  const orders = readOrders().filter((item) => item.id !== order.id)
  orders.unshift(order)
  localStorage.setItem('velora-orders', JSON.stringify(orders))
}
