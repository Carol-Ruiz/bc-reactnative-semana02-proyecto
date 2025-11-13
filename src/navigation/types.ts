export type DrawerParamList = {
 MainTabs: {
    screen?: keyof TabParamList
    params?: unknown
  }
  CategoryElectronics: undefined
  CategoryClothing: undefined
  CategoryBooks: undefined
  CategorySports: undefined
  CategoryHomeGarden: undefined
}

export type TabParamList = {
  HomeTab: undefined
  CartTab: undefined
  ProfileTab: undefined
}

export type HomeStackParamList = {
  Home: undefined
  ProductDetail: { productId: number }
  Reviews: { productId: number }
}

export type CartStackParamList = {
  Cart: undefined
  Shipping: undefined
  Payment: undefined
  Confirmation: { orderId: number }
}

export type ProfileStackParamList = {
  Profile: undefined
  EditProfile: undefined
  Orders: undefined
  Settings: undefined
}