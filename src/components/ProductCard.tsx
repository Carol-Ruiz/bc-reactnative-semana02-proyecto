// src/components/ProductCard.tsx
import React from 'react'
import { View, Text, Image } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import type { Product } from '../types'

export function ProductCard({ product }: { product: Product }) {
  return (
    <View className="bg-white rounded-xl shadow-sm w-44 p-3 mr-3 mb-3">
      <Image source={{ uri: product.image }} className="w-full h-32 mb-2 rounded" resizeMode="contain" />
      <Text className="font-semibold text-gray-900 mb-1" numberOfLines={2}>
        {product.name}
      </Text>
      <View className="flex-row items-center mb-1">
        {[...Array(5)].map((_, i) => (
          <Ionicons
            key={i}
            name={i < Math.floor(product.rating) ? 'star' : 'star-outline'}
            size={12}
            color={i < Math.floor(product.rating) ? '#f59e0b' : '#d1d5db'}
          />
        ))}
      </View>
      <View className="flex-row items-center">
        <Text className="font-bold text-lg text-gray-900">${product.price.toFixed(2)}</Text>
        {product.discount && (
          <Text className="text-red-500 line-through text-sm ml-1">
            ${(product.price / (1 - product.discount / 100)).toFixed(2)}
          </Text>
        )}
      </View>
    </View>
  )
}