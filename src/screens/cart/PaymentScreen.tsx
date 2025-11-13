// src/screens/cart/PaymentScreen.tsx
import React, { useState } from 'react'
import { View, Text, TouchableOpacity } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { PAYMENT_METHODS } from '../../data/userData'
import { useNavigation } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import type { CartStackParamList } from '../../navigation/types'

type PaymentScreenNavigationProp = NativeStackNavigationProp<CartStackParamList, 'Payment'>

export function PaymentScreen() {
  const navigation = useNavigation<PaymentScreenNavigationProp>()
  const [selectedMethod, setSelectedMethod] = useState(1)

  const handleConfirm = () => {
    navigation.navigate('Confirmation', { orderId: Date.now() })
  }

  return (
    <View className="flex-1 bg-gray-50 p-4">
      <Text className="text-xl font-bold mb-6">Método de Pago</Text>
      <View className="bg-white rounded-lg mb-4">
        {PAYMENT_METHODS.map((method) => (
          <TouchableOpacity
            key={method.id}
            onPress={() => setSelectedMethod(method.id)}
            className={`flex-row items-center p-4 ${selectedMethod === method.id ? 'bg-blue-50' : ''}`}
          >
            <Ionicons
              name={method.icon as any}
              size={24}
              color={selectedMethod === method.id ? '#3b82f6' : '#6b7280'}
              className="mr-4"
            />
            <View className="flex-1">
              <Text className="font-semibold">{method.name}</Text>
              {method.lastFourDigits && <Text className="text-gray-600">**** **** **** {method.lastFourDigits}</Text>}
            </View>
            {selectedMethod === method.id && <Ionicons name="checkmark-circle" size={24} color="#3b82f6" />}
          </TouchableOpacity>
        ))}
      </View>
      <TouchableOpacity
        onPress={handleConfirm}
        className="bg-blue-600 py-4 rounded-lg flex-row justify-center items-center"
      >
        <Text className="text-white font-bold text-lg">Confirmar Pedido</Text>
      </TouchableOpacity>
    </View>
  )
}