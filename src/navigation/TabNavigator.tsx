// src/navigation/TabNavigator.tsx
import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { Ionicons } from '@expo/vector-icons'
import type { TabParamList } from './types'
import { HomeStack } from './stacks/HomeStack'
import { CartStack } from './stacks/CartStack'
import { ProfileStack } from './stacks/ProfileStack'
import { useCart } from '../context/CartContext'

const Tab = createBottomTabNavigator<TabParamList>()

export function TabNavigator() {
  const { state } = useCart()

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName: React.ComponentProps<typeof Ionicons>['name']

          if (route.name === 'HomeTab') {
            iconName = 'home'
          } else if (route.name === 'CartTab') {
            iconName = 'cart-outline'
          } else if (route.name === 'ProfileTab') {
            iconName = 'person'
          } else {
            iconName = 'help-circle-outline'
          }

          return <Ionicons name={iconName} size={size} color={color} />
        },
        tabBarActiveTintColor: '#3b82f6',
        tabBarInactiveTintColor: '#9ca3af',
        tabBarStyle: {
          height: 60,
          paddingTop: 6,
        },
        headerStyle: {
          backgroundColor: '#3b82f6',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      })}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeStack}
        options={{ title: 'Inicio' }}
      />
      <Tab.Screen
        name="CartTab"
        component={CartStack}
        options={{
          title: 'Carrito',
          tabBarBadge: state.itemCount > 0 ? state.itemCount : undefined,
          tabBarBadgeStyle: { backgroundColor: '#ef4444' },
        }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileStack}
        options={{ title: 'Perfil' }}
      />
    </Tab.Navigator>
  )
}