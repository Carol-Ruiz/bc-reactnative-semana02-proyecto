// src/components/CartItem.tsx
import React from 'react'
import { View, Text, Image, TouchableOpacity } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import type { CartItem } from '../types'

export function CartItem({ item, onUpdateQty, onRemove }: { item: CartItem; onUpdateQty: (q: number) => void; onRemove: () => void }) {
  const { product, quantity } = item
  const total = product.price * quantity

  return (
    <View className="bg-white p-4 rounded-lg mb-3 flex-row">
      <Image source={{ uri: product.image }} className="w-20 h-20 rounded mr-4" resizeMode="contain" />
      <View className="flex-1">
        <Text className="font-semibold text-gray-900">{product.name}</Text>
        <Text className="text-gray-600">${product.price.toFixed(2)}</Text>
        <View className="flex-row items-center mt-2">
          <TouchableOpacity
            onPress={() => onUpdateQty(Math.max(1, quantity - 1))}
            className="bg-gray-200 w-8 h-8 rounded-full justify-center items-center"
          >
            <Ionicons name="remove" size={16} color="#4b5563" />
          </TouchableOpacity>
          <Text className="mx-3 font-semibold">{quantity}</Text>
          <TouchableOpacity
            onPress={() => onUpdateQty(quantity + 1)}
            className="bg-gray-200 w-8 h-8 rounded-full justify-center items-center"
          >
            <Ionicons name="add" size={16} color="#4b5563" />
          </TouchableOpacity>
          <Text className="ml-4 font-bold">${total.toFixed(2)}</Text>
        </View>
      </View>
      <TouchableOpacity onPress={onRemove} className="justify-center">
        <Ionicons name="trash-outline" size={24} color="#ef4444" />
      </TouchableOpacity>
    </View>
  )
}