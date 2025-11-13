// src/screens/cart/CartScreen.tsx
import React from 'react'
import { View, Text, FlatList, TouchableOpacity, Alert } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { CartItem as CartItemComponent } from '../../components/CartItem'
import { useCart } from '../../context/CartContext'
import { useNavigation } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import type { CartStackParamList } from '../../navigation/types'

type CartScreenNavigationProp = NativeStackNavigationProp<CartStackParamList, 'Cart'>

export function CartScreen() {
  const { state, dispatch } = useCart()
  const navigation = useNavigation<CartScreenNavigationProp>()

  const handleCheckout = () => {
    if (state.items.length === 0) {
      Alert.alert('Carrito vacío', 'Agrega productos antes de continuar')
    } else {
      navigation.navigate('Shipping')
    }
  }

  return (
    <View className="flex-1 bg-gray-50">
      {state.items.length === 0 ? (
        <View className="flex-1 justify-center items-center p-4">
          <Ionicons name="cart-outline" size={64} color="#9ca3af" />
          <Text className="text-xl font-bold text-gray-700 mt-4">Tu carrito está vacío</Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('Home')}
            className="mt-4 bg-blue-600 py-3 px-6 rounded-lg"
          >
            <Text className="text-white font-semibold">Explorar Productos</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={state.items}
          renderItem={({ item }) => (
            <CartItemComponent
              item={item}
              onUpdateQty={(qty) =>
                dispatch({ type: 'UPDATE_QUANTITY', payload: { id: item.product.id, quantity: qty } })
              }
              onRemove={() => dispatch({ type: 'REMOVE_ITEM', payload: item.product.id })}
            />
          )}
          keyExtractor={(item) => item.product.id.toString()}
          className="p-4"
          ListFooterComponent={
            <View className="mt-4 bg-white p-4 rounded-lg">
              <View className="flex-row justify-between mb-2">
                <Text className="text-gray-700">Subtotal</Text>
                <Text className="font-semibold">${state.total.toFixed(2)}</Text>
              </View>
              <View className="flex-row justify-between mb-4">
                <Text className="text-gray-700">Envío</Text>
                <Text className="font-semibold">Gratis</Text>
              </View>
              <View className="flex-row justify-between border-t border-gray-200 pt-2">
                <Text className="text-lg font-bold">Total</Text>
                <Text className="text-lg font-bold">${state.total.toFixed(2)}</Text>
              </View>
              <TouchableOpacity
                onPress={handleCheckout}
                className="mt-4 bg-blue-600 py-4 rounded-lg flex-row justify-center items-center"
              >
                <Text className="text-white font-bold text-lg">Proceder al Checkout</Text>
              </TouchableOpacity>
            </View>
          }
        />
      )}
    </View>
  )
}