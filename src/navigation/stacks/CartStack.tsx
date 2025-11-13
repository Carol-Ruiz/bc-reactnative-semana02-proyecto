// src/navigation/stacks/CartStack.tsx
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import type { CartStackParamList } from '../types'
import { CartScreen } from '../../screens/cart/CartScreen'
import { ShippingScreen } from '../../screens/cart/ShippingScreen'
import { PaymentScreen } from '../../screens/cart/PaymentScreen'
import { ConfirmationScreen } from '../../screens/cart/ConfirmationScreen'

const Stack = createNativeStackNavigator<CartStackParamList>()

export function CartStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Cart"
        component={CartScreen}
        options={{ headerTitle: 'Carrito' }}
      />
      <Stack.Screen
        name="Shipping"
        component={ShippingScreen}
        options={{ headerTitle: 'Envío' }}
      />
      <Stack.Screen
        name="Payment"
        component={PaymentScreen}
        options={{ headerTitle: 'Pago' }}
      />
      <Stack.Screen
        name="Confirmation"
        component={ConfirmationScreen}
        options={{ headerTitle: 'Confirmación', headerBackVisible: false }}
      />
    </Stack.Navigator>
  )
}