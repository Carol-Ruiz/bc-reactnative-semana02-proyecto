// src/screens/home/ReviewsScreen.tsx
import React from 'react'
import { View, Text, FlatList, Image } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { getReviewsByProductId } from '../../data/reviews'
import { ReviewCard } from '../../components/ReviewCard'
import { useRoute } from '@react-navigation/native'
import type { RouteProp } from '@react-navigation/native'
import type { HomeStackParamList } from '../../navigation/types'

type ReviewsRouteProp = RouteProp<HomeStackParamList, 'Reviews'>

export function ReviewsScreen() {
  const route = useRoute<ReviewsRouteProp>()
  const { productId } = route.params
  const reviews = getReviewsByProductId(productId)

  return (
    <View className="flex-1 bg-gray-50 p-4">
      <Text className="text-xl font-bold mb-4">Reseñas</Text>
      {reviews.length === 0 ? (
        <Text className="text-gray-600">No hay reseñas aún.</Text>
      ) : (
        <FlatList
          data={reviews}
          renderItem={({ item }) => <ReviewCard review={item} />}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  )
}