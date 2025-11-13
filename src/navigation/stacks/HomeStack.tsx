// src/navigation/stacks/HomeStack.tsx
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import type { HomeStackParamList } from '../types'
import { HomeScreen } from '../../screens/home/HomeScreen'
import { ProductDetailScreen } from '../../screens/home/ProductDetailScreen'
import { ReviewsScreen } from '../../screens/home/ReviewsScreen'

const Stack = createNativeStackNavigator<HomeStackParamList>()

export function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ headerTitle: 'Inicio' }}
      />
      <Stack.Screen
        name="ProductDetail"
        component={ProductDetailScreen}
        options={{ headerTitle: 'Producto' }}
      />
      <Stack.Screen
        name="Reviews"
        component={ReviewsScreen}
        options={{ headerTitle: 'Reseñas' }}
      />
    </Stack.Navigator>
  )
}