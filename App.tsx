import React from 'react'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { CartProvider } from './src/context/CartContext'
import { NavigationContainer } from '@react-navigation/native'
import { DrawerNavigator } from './src/navigation/DrawerNavigator'

export default function App() {
  return (
    <SafeAreaProvider>
      <CartProvider>
        <NavigationContainer>
          <DrawerNavigator />
        </NavigationContainer>
      </CartProvider>
    </SafeAreaProvider>
  )
}