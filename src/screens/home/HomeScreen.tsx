// src/screens/home/HomeScreen.tsx
import React from 'react'
import { View, Text, FlatList, ActivityIndicator, TouchableOpacity } from 'react-native'
import { PRODUCTS, getFeaturedProducts, getProductsByCategory } from '../../data/products'
import { ProductCard } from '../../components/ProductCard'
import { useNavigation } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import type { HomeStackParamList } from '../../navigation/types'

type HomeScreenNavigationProp = NativeStackNavigationProp<HomeStackParamList, 'Home'>

export function HomeScreen() {
  const navigation = useNavigation<HomeScreenNavigationProp>()
  const featuredProducts = getFeaturedProducts()
  const categories = ['Electronics', 'Clothing', 'Books', 'Sports', 'Home & Garden']

  const renderCategorySection = (category: string) => {
    const products = getProductsByCategory(category).slice(0, 4)
    if (products.length === 0) return null

    return (
      <View key={category} className="mb-6">
        <View className="flex-row justify-between items-center mb-3 px-4">
          <Text className="text-xl font-bold text-gray-900">{category}</Text>
          <TouchableOpacity onPress={() => navigation.navigate('ProductDetail', { productId: products[0].id })}>
            <Text className="text-blue-600">Ver más</Text>
          </TouchableOpacity>
        </View>
        <FlatList
          data={products}
          renderItem={({ item }) => (
            <TouchableOpacity onPress={() => navigation.navigate('ProductDetail', { productId: item.id })}>
              <ProductCard product={item} />
            </TouchableOpacity>
          )}
          keyExtractor={(item) => item.id.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 16 }}
        />
      </View>
    )
  }

  return (
    <View className="flex-1 bg-gray-50">
      <FlatList
        data={categories}
        renderItem={({ item }) => renderCategorySection(item)}
        keyExtractor={(item) => item}
        ListHeaderComponent={
          <View className="p-4">
            <Text className="text-2xl font-bold text-gray-900 mb-2">🛍️ Productos Destacados</Text>
            <FlatList
              data={featuredProducts}
              renderItem={({ item }) => (
                <TouchableOpacity onPress={() => navigation.navigate('ProductDetail', { productId: item.id })}>
                  <ProductCard product={item} />
                </TouchableOpacity>
              )}
              keyExtractor={(item) => item.id.toString()}
              showsVerticalScrollIndicator={false}
            />
          </View>
        }
        showsVerticalScrollIndicator={false}
      />
    </View>
  )
}