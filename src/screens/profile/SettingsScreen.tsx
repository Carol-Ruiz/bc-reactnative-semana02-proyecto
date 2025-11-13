// src/screens/profile/SettingsScreen.tsx
import React, { useState } from 'react'
import { View, Text, Switch, TouchableOpacity } from 'react-native'

export function SettingsScreen() {
  const [notifications, setNotifications] = useState(true)
  const [darkMode, setDarkMode] = useState(false)
  const [language, setLanguage] = useState('es')

  const SettingItem = ({
    title,
    description,
    children,
  }: {
    title: string
    description: string
    children?: React.ReactNode
  }) => (
    <View className="bg-white p-4 mb-2 rounded-lg">
      <Text className="font-semibold text-gray-900">{title}</Text>
      <Text className="text-sm text-gray-600 mt-1">{description}</Text>
      {children && <View className="mt-2">{children}</View>}
    </View>
  )

  return (
    <View className="flex-1 bg-gray-50 p-4">
      <Text className="text-2xl font-bold mb-6">⚙️ Configuración</Text>

      <Text className="text-sm font-bold text-gray-600 mb-2 uppercase">General</Text>
      <SettingItem title="Notificaciones" description="Recibir alertas de pedidos y ofertas">
        <Switch
          value={notifications}
          onValueChange={setNotifications}
          trackColor={{ false: '#d1d5db', true: '#60a5fa' }}
          thumbColor={notifications ? '#3b82f6' : '#f3f4f6'}
        />
      </SettingItem>
      <SettingItem title="Modo Oscuro" description="Cambiar tema de la app">
        <Switch
          value={darkMode}
          onValueChange={setDarkMode}
          trackColor={{ false: '#d1d5db', true: '#1f2937' }}
          thumbColor={darkMode ? '#8b5cf6' : '#f3f4f6'}
        />
      </SettingItem>

      <Text className="text-sm font-bold text-gray-600 mt-6 mb-2 uppercase">Cuenta</Text>
      <TouchableOpacity className="bg-white p-4 mb-2 rounded-lg flex-row justify-between items-center">
        <View>
          <Text className="font-semibold text-gray-900">Cambiar Contraseña</Text>
        </View>
        <Text className="text-gray-400">→</Text>
      </TouchableOpacity>

      <TouchableOpacity className="bg-white p-4 mb-2 rounded-lg flex-row justify-between items-center">
        <View>
          <Text className="font-semibold text-gray-900">Privacidad</Text>
        </View>
        <Text className="text-gray-400">→</Text>
      </TouchableOpacity>

      <Text className="text-sm font-bold text-red-600 mt-6 mb-2 uppercase">Zona de Peligro</Text>
      <TouchableOpacity className="bg-red-50 p-4 rounded-lg border border-red-200">
        <Text className="font-semibold text-red-600">Eliminar Cuenta</Text>
        <Text className="text-sm text-red-500 mt-1">Esta acción no se puede deshacer</Text>
      </TouchableOpacity>

      <Text className="text-center text-xs text-gray-400 mt-8">Versión 1.0.0</Text>
    </View>
  )
}