// src/navigation/DrawerNavigator.tsx
import React from 'react'
import { createDrawerNavigator } from '@react-navigation/drawer'
import { Ionicons } from '@expo/vector-icons'
import type { DrawerParamList } from './types'
import { TabNavigator } from './TabNavigator'
import { CategoryScreen } from '../screens/category/CategoryScreen'
import { CustomDrawer } from '../components/CustomDrawer'

const Drawer = createDrawerNavigator<DrawerParamList>()

export function DrawerNavigator() {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawer {...props} />}
      screenOptions={{
        drawerActiveTintColor: '#3b82f6',
        drawerInactiveTintColor: '#6b7280',
        drawerLabelStyle: { fontSize: 16, fontWeight: '500' },
        headerStyle: { backgroundColor: '#3b82f6' },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Drawer.Screen
        name="MainTabs"
        component={TabNavigator}
        options={{
          title: 'Inicio',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
          headerShown: false,
        }}
      />
      <Drawer.Screen
        name="CategoryElectronics"
        component={CategoryScreen}
        options={{
          title: 'Electronics',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="laptop" size={size} color={color} />
          ),
        }}
      
      />
      <Drawer.Screen
        name="CategoryClothing"
        component={CategoryScreen}
        options={{
          title: 'Clothing',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="shirt" size={size} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="CategoryBooks"
        component={CategoryScreen}
        options={{
          title: 'Books',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="book" size={size} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="CategorySports"
        component={CategoryScreen}
        options={{
          title: 'Sports',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="basketball" size={size} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="CategoryHomeGarden"
        component={CategoryScreen}
        options={{
          title: 'Home & Garden',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }}
      />
    </Drawer.Navigator>
  )
}