// src/screens/profile/OrdersScreen.tsx
import React from 'react'
import { View, Text, FlatList, TouchableOpacity } from 'react-native'
import { Ionicons } from '@expo/vector-icons'

const MOCK_ORDERS = [
  {
    id: 1001,
    date: '2025-11-10',
    total: 1248.0,
    status: 'delivered',
    items: 2,
  },
  {
    id: 1002,
    date: '2025-11-05',
    total: 299.0,
    status: 'shipped',
    items: 1,
  },
]

const getStatusText = (status: string) => {
  const labels: Record<string, string> = {
    pending: 'Pendiente',
    processing: 'Procesando',
    shipped: 'Enviado',
    delivered: 'Entregado',
    cancelled: 'Cancelado',
  }
  return labels[status] || status
}

const getStatusColor = (status: string) => {
  const colors: Record<string, string> = {
    delivered: '#10b981',
    shipped: '#3b82f6',
    processing: '#f59e0b',
    pending: '#9ca3af',
    cancelled: '#ef4444',
  }
  return colors[status] || '#9ca3af'
}

export function OrdersScreen() {
  const renderOrder = ({ item }: { item: any }) => (
    <View className="bg-white p-4 rounded-lg mb-3">
      <View className="flex-row justify-between items-center mb-2">
        <Text className="font-bold">Pedido #{item.id}</Text>
        <View
          className="px-2 py-1 rounded-full"
          style={{ backgroundColor: `${getStatusColor(item.status)}20` }}
        >
          <Text style={{ color: getStatusColor(item.status) }} className="text-xs font-semibold">
            {getStatusText(item.status)}
          </Text>
        </View>
      </View>
      <Text className="text-gray-600 text-sm mb-2">{item.date}</Text>
      <View className="flex-row justify-between items-center">
        <Text className="text-gray-700">{item.items} ítem(s)</Text>
        <Text className="font-bold">${item.total.toFixed(2)}</Text>
      </View>
    </View>
  )

  return (
    <View className="flex-1 bg-gray-50 p-4">
      <Text className="text-2xl font-bold mb-6">Mis Pedidos</Text>
      {MOCK_ORDERS.length === 0 ? (
        <View className="flex-1 justify-center items-center">
          <Ionicons name="receipt-outline" size={64} color="#9ca3af" />
          <Text className="text-gray-600 mt-4">No tienes pedidos aún</Text>
          <TouchableOpacity
            onPress={() => {}}
            className="mt-4 bg-blue-600 py-2 px-4 rounded-lg"
          >
            <Text className="text-white">Explorar Productos</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={MOCK_ORDERS}
          renderItem={renderOrder}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  )
}