// src/utils/formatters.ts
export const formatPrice = (price: number): string => {
  return `$${price.toFixed(2)}`
}

export const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString('es-ES')
}