// src/components/CustomDrawer.tsx
import React from 'react'
import { View, Text, Image, TouchableOpacity } from 'react-native'
import {
  DrawerContentScrollView,
  DrawerItemList,
  DrawerItem,
} from '@react-navigation/drawer'
import { Ionicons } from '@expo/vector-icons'
import { CURRENT_USER } from '../data/userData'

export function CustomDrawer(props: any) {
  return (
    <View className="flex-1">
      <DrawerContentScrollView {...props}>
        <View className="px-4 py-6 bg-blue-600">
          <View className="flex-row items-center gap-3">
            <Image source={{ uri: CURRENT_USER.avatar }} className="w-14 h-14 rounded-full border-2 border-white" />
            <View>
              <Text className="text-white font-bold">{CURRENT_USER.name}</Text>
              <Text className="text-blue-100 text-sm">{CURRENT_USER.email}</Text>
            </View>
          </View>
        </View>

        <View className="h-px bg-gray-200 my-2" />
        <DrawerItemList {...props} />
        <View className="h-px bg-gray-200 my-2" />

        <DrawerItem
          label="Favoritos"
          icon={({ color, size }) => <Ionicons name="heart-outline" size={size} color={color} />}
          onPress={() => {}}
        />
        <DrawerItem
          label="Historial"
          icon={({ color, size }) => <Ionicons name="time-outline" size={size} color={color} />}
          onPress={() => {}}
        />
      </DrawerContentScrollView>
    </View>
  )
}