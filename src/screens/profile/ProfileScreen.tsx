// src/screens/profile/ProfileScreen.tsx
import React from 'react'
import { View, Text, Image, TouchableOpacity } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { CURRENT_USER } from '../../data/userData'
import { useNavigation } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import type { ProfileStackParamList } from '../../navigation/types'

type ProfileScreenNavigationProp = NativeStackNavigationProp<ProfileStackParamList>

const menuItems = [
  { title: 'Editar Perfil', icon: 'person-outline', screen: 'EditProfile' as const },
  { title: 'Mis Pedidos', icon: 'receipt-outline', screen: 'Orders' as const },
  { title: 'Configuración', icon: 'settings-outline', screen: 'Settings' as const },
]

export function ProfileScreen() {
  const navigation = useNavigation<ProfileScreenNavigationProp>()

  return (
    <View className="flex-1 bg-gray-50">
      <View className="bg-white p-6">
        <View className="flex-row items-center mb-6">
          <Image source={{ uri: CURRENT_USER.avatar }} className="w-20 h-20 rounded-full mr-4" />
          <View>
            <Text className="text-xl font-bold">{CURRENT_USER.name}</Text>
            <Text className="text-gray-600">{CURRENT_USER.email}</Text>
            <Text className="text-gray-500">{CURRENT_USER.phone}</Text>
          </View>
        </View>
        <View className="flex-row justify-between">
          <View className="items-center">
            <Text className="font-bold">12</Text>
            <Text className="text-sm text-gray-600">Pedidos</Text>
          </View>
          <View className="items-center">
            <Text className="font-bold">8</Text>
            <Text className="text-sm text-gray-600">Favoritos</Text>
          </View>
          <View className="items-center">
            <Text className="font-bold">240</Text>
            <Text className="text-sm text-gray-600">Puntos</Text>
          </View>
        </View>
      </View>

      <View className="mt-4">
        {menuItems.map((item) => (
          <TouchableOpacity
            key={item.title}
            onPress={() => navigation.navigate(item.screen)}
            className="flex-row items-center bg-white p-4 mb-2"
          >
            <Ionicons name={item.icon} size={24} color="#3b82f6" className="mr-4" />
            <Text className="flex-1 font-semibold">{item.title}</Text>
            <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  )
}