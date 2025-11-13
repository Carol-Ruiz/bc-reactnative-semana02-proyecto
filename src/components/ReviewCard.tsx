// src/components/ReviewCard.tsx
import React from 'react'
import { View, Text, Image } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import type { Review } from '../types'

export function ReviewCard({ review }: { review: Review }) {
  return (
    <View className="bg-white p-4 rounded-lg mb-3">
      <View className="flex-row items-center mb-2">
        <Image source={{ uri: review.userAvatar }} className="w-10 h-10 rounded-full mr-3" />
        <View>
          <Text className="font-semibold">{review.userName}</Text>
          <View className="flex-row">
            {[...Array(5)].map((_, i) => (
              <Ionicons
                key={i}
                name={i < review.rating ? 'star' : 'star-outline'}
                size={14}
                color={i < review.rating ? '#f59e0b' : '#d1d5db'}
              />
            ))}
          </View>
        </View>
      </View>
      <Text className="text-gray-700 mb-2">{review.comment}</Text>
      <Text className="text-xs text-gray-500">{review.date}</Text>
    </View>
  )
}