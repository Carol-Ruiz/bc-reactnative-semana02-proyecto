// src/screens/cart/ConfirmationScreen.tsx
import React from 'react'
import { View, Text, TouchableOpacity, Alert } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useCart } from '../../context/CartContext'
import { useNavigation } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import type { TabParamList } from '../../navigation/types'

type ConfirmationNavigationProp = NativeStackNavigationProp<any>

export function ConfirmationScreen() {
  const { dispatch } = useCart()
  const navigation = useNavigation<ConfirmationNavigationProp>()

  const handleGoHome = () => {
    dispatch({ type: 'CLEAR_CART' })
    navigation.navigate('MainTabs' as any, { screen: 'HomeTab' })
  }

  const handleViewOrders = () => {
    dispatch({ type: 'CLEAR_CART' })
    navigation.navigate('MainTabs' as any, { screen: 'ProfileTab', params: { screen: 'Orders' } })
  }

  return (
    <View className="flex-1 bg-white justify-center items-center p-6">
      <View className="w-24 h-24 rounded-full bg-green-100 justify-center items-center mb-6">
        <Ionicons name="checkmark-circle" size={48} color="#10b981" />
      </View>
      <Text className="text-2xl font-bold text-gray-900 text-center mb-2">¡Pedido Confirmado!</Text>
      <Text className="text-gray-600 text-center mb-8">Gracias por tu compra. Recibirás un correo con los detalles.</Text>
      <View className="w-full gap-3">
        <TouchableOpacity
          onPress={handleGoHome}
          className="bg-blue-600 py-4 rounded-lg flex-row justify-center items-center"
        >
          <Text className="text-white font-semibold">Volver al Inicio</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={handleViewOrders}
          className="border border-blue-600 py-4 rounded-lg flex-row justify-center"
        >
          <Text className="text-blue-600 font-semibold">Ver Mis Pedidos</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}