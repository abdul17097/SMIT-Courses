export const formatPrice = (value) =>
  new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency: 'PKR',
    maximumFractionDigits: 0,
  }).format(value)

export const formatDate = (value) =>
  new Date(value).toLocaleDateString('en-PK', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })

export const getErrorMessage = (error) =>
  error.response?.data?.message || error.message || 'Something went wrong'
