// src/screens/cart/ShippingScreen.tsx
import React, { useState } from 'react'
import { View, Text, TextInput, TouchableOpacity } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import type { CartStackParamList } from '../../navigation/types'

type ShippingScreenNavigationProp = NativeStackNavigationProp<CartStackParamList, 'Shipping'>

export function ShippingScreen() {
  const navigation = useNavigation<ShippingScreenNavigationProp>()
  const [address, setAddress] = useState({
    street: '123 Main St',
    city: 'New York',
    state: 'NY',
    zipCode: '10001',
    country: 'USA',
  })

  const handleContinue = () => {
    navigation.navigate('Payment')
  }

  return (
    <View className="flex-1 bg-gray-50 p-4">
      <Text className="text-xl font-bold mb-6">Dirección de Envío</Text>
      <View className="bg-white p-4 rounded-lg mb-4">
        <TextInput
          placeholder="Calle y número"
          value={address.street}
          onChangeText={(text) => setAddress({ ...address, street: text })}
          className="border-b border-gray-200 pb-2 mb-4"
        />
        <TextInput
          placeholder="Ciudad"
          value={address.city}
          onChangeText={(text) => setAddress({ ...address, city: text })}
          className="border-b border-gray-200 pb-2 mb-4"
        />
        <TextInput
          placeholder="Estado"
          value={address.state}
          onChangeText={(text) => setAddress({ ...address, state: text })}
          className="border-b border-gray-200 pb-2 mb-4"
        />
        <TextInput
          placeholder="Código postal"
          value={address.zipCode}
          onChangeText={(text) => setAddress({ ...address, zipCode: text })}
          className="border-b border-gray-200 pb-2 mb-4"
        />
        <TextInput
          placeholder="País"
          value={address.country}
          onChangeText={(text) => setAddress({ ...address, country: text })}
          className="border-b border-gray-200 pb-2"
        />
      </View>
      <TouchableOpacity
        onPress={handleContinue}
        className="bg-blue-600 py-4 rounded-lg flex-row justify-center items-center"
      >
        <Text className="text-white font-bold text-lg">Continuar al Pago</Text>
      </TouchableOpacity>
    </View>
  )
}