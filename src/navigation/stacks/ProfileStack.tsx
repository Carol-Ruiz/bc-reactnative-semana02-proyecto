// src/navigation/stacks/ProfileStack.tsx
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import type { ProfileStackParamList } from '../types'
import { ProfileScreen } from '../../screens/profile/ProfileScreen'
import { EditProfileScreen } from '../../screens/profile/EditProfileScreen'
import { OrdersScreen } from '../../screens/profile/OrdersScreen'
import { SettingsScreen } from '../../screens/profile/SettingsScreen'

const Stack = createNativeStackNavigator<ProfileStackParamList>()

export function ProfileStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ headerTitle: 'Perfil' }}
      />
      <Stack.Screen
        name="EditProfile"
        component={EditProfileScreen}
        options={{ headerTitle: 'Editar Perfil' }}
      />
      <Stack.Screen
        name="Orders"
        component={OrdersScreen}
        options={{ headerTitle: 'Mis Pedidos' }}
      />
      <Stack.Screen
        name="Settings"
        component={SettingsScreen}
        options={{ headerTitle: 'Configuración' }}
      />
    </Stack.Navigator>
  )
}