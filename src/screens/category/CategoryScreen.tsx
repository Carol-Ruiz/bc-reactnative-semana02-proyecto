// src/screens/category/CategoryScreen.tsx
import React from 'react'
import { View, Text, FlatList, TouchableOpacity } from 'react-native'
import { getProductsByCategory } from '../../data/products'
import { ProductCard } from '../../components/ProductCard'
import { useRoute, useNavigation } from '@react-navigation/native'
import type { DrawerNavigationProp } from '@react-navigation/drawer'
import type { DrawerParamList } from '../../navigation/types'

type CategoryRouteProp = ReturnType<typeof useRoute> & {
  name:
    | 'CategoryElectronics'
    | 'CategoryClothing'
    | 'CategoryBooks'
    | 'CategorySports'
    | 'CategoryHomeGarden'
}

const CATEGORY_NAME_MAP: Record<string, string> = {
  CategoryElectronics: 'Electronics',
  CategoryClothing: 'Clothing',
  CategoryBooks: 'Books',
  CategorySports: 'Sports',
  CategoryHomeGarden: 'Home & Garden',
}

export function CategoryScreen() {
  const route = useRoute<CategoryRouteProp>()
  const navigation = useNavigation<DrawerNavigationProp<DrawerParamList>>()

  const routeName = route.name
  const category = CATEGORY_NAME_MAP[routeName] || 'Electronics'
  const products = getProductsByCategory(category)

  const handleProductPress = (productId: number) => {
    navigation.navigate('MainTabs', {
      screen: 'HomeTab',
      params: {
        screen: 'ProductDetail',
        params: { productId },
      },
    })
  }

  return (
    <View className="flex-1 bg-gray-50 p-4">
      <Text className="text-2xl font-bold mb-4">{category}</Text>
      <FlatList
        data={products}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => handleProductPress(item.id)}>
            <ProductCard product={item} />
          </TouchableOpacity>
        )}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: 'space-between', marginBottom: 16 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  )
}