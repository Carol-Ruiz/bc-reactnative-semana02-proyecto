// src/screens/profile/EditProfileScreen.tsx
import React, { useState } from 'react'
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { CURRENT_USER } from '../../data/userData'
import type { User } from '../../types'
import { useNavigation } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import type { ProfileStackParamList } from '../../navigation/types'

type EditProfileNavigationProp = NativeStackNavigationProp<ProfileStackParamList, 'EditProfile'>

export function EditProfileScreen() {
  const navigation = useNavigation<EditProfileNavigationProp>()

  // Cargar datos iniciales del usuario mock
  const [userData, setUserData] = useState<User>({
    id: CURRENT_USER.id,
    name: CURRENT_USER.name,
    email: CURRENT_USER.email,
    phone: CURRENT_USER.phone,
    avatar: CURRENT_USER.avatar,
    address: { ...CURRENT_USER.address },
  })

  const handleSave = () => {
    const { name, email, phone } = userData

    if (!name.trim() || !email.trim()) {
      Alert.alert(' Datos incompletos', 'Nombre y correo son obligatorios.')
      return
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      Alert.alert('Email inválido', 'Por favor ingresa un correo válido.')
      return
    }


    Alert.alert('Éxito', 'Perfil actualizado con éxito', [
      {
        text: 'OK',
        onPress: () => navigation.goBack(),
      },
    ])
  }

  const updateField = (field: keyof User, value: string) => {
    setUserData((prev) => ({ ...prev, [field]: value }))
  }

  const updateAddressField = (field: keyof User['address'], value: string) => {
    setUserData((prev) => ({
      ...prev,
      address: { ...prev.address, [field]: value },
    }))
  }

  return (
    <View className="flex-1 bg-gray-50 p-4">
      <Text className="text-2xl font-bold text-gray-900 mb-6">Editar Perfil</Text>

      {/* Foto de perfil (solo visual, no editable en este scope) */}
      <View className="items-center mb-6">
        <View className="w-24 h-24 rounded-full bg-gray-200 mb-3 justify-center items-center">
          <Ionicons name="person" size={48} color="#6b7280" />
        </View>
        <Text className="text-gray-600 text-sm">Foto de perfil (no editable en demo)</Text>
      </View>

      {/* Nombre */}
      <View className="bg-white p-4 rounded-lg mb-3">
        <Text className="text-sm font-semibold text-gray-700 mb-1">Nombre completo</Text>
        <TextInput
          value={userData.name}
          onChangeText={(text) => updateField('name', text)}
          placeholder="Tu nombre"
          className="text-gray-900"
        />
      </View>

      {/* Correo */}
      <View className="bg-white p-4 rounded-lg mb-3">
        <Text className="text-sm font-semibold text-gray-700 mb-1">Correo electrónico</Text>
        <TextInput
          value={userData.email}
          onChangeText={(text) => updateField('email', text)}
          placeholder="ejemplo@dominio.com"
          keyboardType="email-address"
          className="text-gray-900"
        />
      </View>

      {/* Teléfono */}
      <View className="bg-white p-4 rounded-lg mb-3">
        <Text className="text-sm font-semibold text-gray-700 mb-1">Teléfono</Text>
        <TextInput
          value={userData.phone}
          onChangeText={(text) => updateField('phone', text)}
          placeholder="+1 234 567 8900"
          keyboardType="phone-pad"
          className="text-gray-900"
        />
      </View>

      {/* Dirección - Calle */}
      <View className="bg-white p-4 rounded-lg mb-3">
        <Text className="text-sm font-semibold text-gray-700 mb-1">Dirección (calle)</Text>
        <TextInput
          value={userData.address.street}
          onChangeText={(text) => updateAddressField('street', text)}
          placeholder="123 Main St, Apt 4B"
          className="text-gray-900"
        />
      </View>

      {/* Ciudad */}
      <View className="bg-white p-4 rounded-lg mb-3">
        <Text className="text-sm font-semibold text-gray-700 mb-1">Ciudad</Text>
        <TextInput
          value={userData.address.city}
          onChangeText={(text) => updateAddressField('city', text)}
          placeholder="New York"
          className="text-gray-900"
        />
      </View>

      {/* Estado y Código postal (en una fila) */}
      <View className="flex-row gap-3 mb-3">
        <View className="flex-1 bg-white p-4 rounded-lg">
          <Text className="text-sm font-semibold text-gray-700 mb-1">Estado</Text>
          <TextInput
            value={userData.address.state}
            onChangeText={(text) => updateAddressField('state', text)}
            placeholder="NY"
            className="text-gray-900"
          />
        </View>
        <View className="flex-1 bg-white p-4 rounded-lg">
          <Text className="text-sm font-semibold text-gray-700 mb-1">Código postal</Text>
          <TextInput
            value={userData.address.zipCode}
            onChangeText={(text) => updateAddressField('zipCode', text)}
            placeholder="10001"
            className="text-gray-900"
          />
        </View>
      </View>

      {/* País */}
      <View className="bg-white p-4 rounded-lg mb-6">
        <Text className="text-sm font-semibold text-gray-700 mb-1">País</Text>
        <TextInput
          value={userData.address.country}
          onChangeText={(text) => updateAddressField('country', text)}
          placeholder="USA"
          className="text-gray-900"
        />
      </View>

      {/* Botón guardar */}
      <TouchableOpacity
        onPress={handleSave}
        className="bg-blue-600 py-4 rounded-lg flex-row justify-center items-center"
      >
        <Ionicons name="save-outline" size={20} color="white" className="mr-2" />
        <Text className="text-white font-bold">Guardar Cambios</Text>
      </TouchableOpacity>
    </View>
  )
}