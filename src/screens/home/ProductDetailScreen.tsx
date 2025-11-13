// src/screens/home/ProductDetailScreen.tsx
import React from 'react'
import { View, Text, Image, ScrollView, TouchableOpacity, Alert } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { getProductById } from '../../data/products'
import { getReviewsByProductId } from '../../data/reviews'
import { useCart } from '../../context/CartContext'
import { useNavigation, useRoute } from '@react-navigation/native'
import type { RouteProp, NavigationProp } from '@react-navigation/native'
import type { HomeStackParamList } from '../../navigation/types'

type ProductDetailRouteProp = RouteProp<HomeStackParamList, 'ProductDetail'>
type ProductDetailNavigationProp = NavigationProp<HomeStackParamList, 'ProductDetail'>

export function ProductDetailScreen() {
  const route = useRoute<ProductDetailRouteProp>()
  const navigation = useNavigation<ProductDetailNavigationProp>()

  const { productId } = route.params
  const product = getProductById(productId)
  const { dispatch } = useCart()

  if (!product) {
    return (
      <View className="flex-1 justify-center items-center">
        <Text>Producto no encontrado</Text>
      </View>
    )
  }

  const handleAddToCart = () => {
    dispatch({ type: 'ADD_ITEM', payload: product })
    Alert.alert('✅ Añadido', 'Producto añadido al carrito')
  }

  const handleViewReviews = () => {
    navigation.navigate('Reviews', { productId })
  }

  return (
    <ScrollView className="flex-1 bg-white">
      <Image source={{ uri: product.image }} className="w-full h-64" resizeMode="contain" />
      <View className="p-4">
        <Text className="text-2xl font-bold text-gray-900 mb-2">{product.name}</Text>
        <View className="flex-row items-center mb-2">
          <Text className="text-lg font-semibold text-gray-900 mr-2">${product.price.toFixed(2)}</Text>
          {product.discount && (
            <Text className="text-red-500 line-through">${(product.price / (1 - product.discount / 100)).toFixed(2)}</Text>
          )}
        </View>
        <View className="flex-row items-center mb-3">
          {[...Array(5)].map((_, i) => (
            <Ionicons
              key={i}
              name={i < Math.floor(product.rating) ? 'star' : 'star-outline'}
              size={18}
              color={i < Math.floor(product.rating) ? '#f59e0b' : '#d1d5db'}
            />
          ))}
          <Text className="text-gray-600 ml-2">({product.reviews} reseñas)</Text>
        </View>
        <Text className="text-gray-700 mb-4">{product.description}</Text>
        <View className="flex-row justify-between mb-6">
          <Text className={product.inStock ? 'text-green-600' : 'text-red-600'}>
            {product.inStock ? '✅ En stock' : '❌ Agotado'}
          </Text>
        </View>

        <View className="gap-3">
          <TouchableOpacity
            onPress={handleAddToCart}
            disabled={!product.inStock}
            className={`py-4 rounded-lg flex-row justify-center items-center ${product.inStock ? 'bg-blue-600' : 'bg-gray-300'}`}
          >
            <Ionicons name="cart" size={20} color="white" className="mr-2" />
            <Text className="text-white font-semibold">Agregar al Carrito</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleViewReviews}
            className="py-3 border border-gray-300 rounded-lg flex-row justify-center"
          >
            <Ionicons name="chatbubble-outline" size={20} color="#3b82f6" className="mr-2" />
            <Text className="text-blue-600 font-semibold">Ver Reseñas ({getReviewsByProductId(productId).length})</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  )
}