export const BUY_NOW_KEY = 'velora-buynow'
export const CHECKOUT_KEY = 'velora-checkout'

const phonePattern = /^(?:\+92|0)3\d{9}$/

export function validateCustomer(input) {
  const customer = {
    fullName: input.fullName.trim(),
    email: input.email.trim().toLowerCase(),
    phone: input.phone.replace(/[\s-]/g, ''),
    address: input.address.trim(),
    city: input.city.trim(),
    postalCode: input.postalCode.trim(),
    instructions: input.instructions.trim(),
  }
  const errors = {}
  if (customer.fullName.length < 2) errors.fullName = 'Enter your full name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email)) errors.email = 'Enter a valid email address.'
  if (!phonePattern.test(customer.phone)) errors.phone = 'Use 03XXXXXXXXX or +923XXXXXXXXX.'
  if (customer.address.length < 8) errors.address = 'Enter a complete delivery address.'
  if (customer.city.length < 2) errors.city = 'Enter your city.'
  if (!/^\d{5}$/.test(customer.postalCode)) errors.postalCode = 'Enter a 5-digit postal code.'
  return { customer, errors }
}

export function readSession(key) {
  try {
    return JSON.parse(sessionStorage.getItem(key))
  } catch {
    return null
  }
}
