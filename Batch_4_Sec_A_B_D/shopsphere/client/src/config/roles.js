export const ROLES = {
  BUYER: 'buyer',
  SELLER: 'seller',
  ADMIN: 'admin',
}

export const getHomePath = (role) => {
  if (role === ROLES.ADMIN) return '/admin'
  if (role === ROLES.SELLER) return '/manager'
  return '/'
}
