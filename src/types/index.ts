export interface Product {
  id: number
  name: string
  description: string
  price: number
  image: string
  category: string
  rating: number
  reviews: number
  inStock: boolean
  discount?: number
}

export interface Category {
  id: number
  name: string
  icon: string
  description: string
  productCount: number
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface CartState {
  items: CartItem[]
  total: number
  itemCount: number
}

export interface Review {
  id: number
  productId: number
  userName: string
  userAvatar: string
  rating: number
  comment: string
  date: string
  helpful: number
}

export interface Address {
  street: string
  city: string
  state: string
  zipCode: string
  country: string
}

export interface User {
  id: number
  name: string
  email: string
  avatar: string
  phone: string
  address: Address
}

export interface Order {
  id: number
  date: string
  total: number
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  items: CartItem[]
}

export interface ShippingInfo {
  fullName: string
  phone: string
  address: Address
}

export interface PaymentMethod {
  id: number
  type: 'credit_card' | 'debit_card' | 'paypal' | 'cash'
  name: string
  icon: string
  lastFourDigits?: string
}