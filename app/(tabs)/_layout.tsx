import { Tabs } from 'expo-router';
import React from 'react';

import { TabBarIcon } from '../../components/ui/TabBarIcon';
import { Colors } from '../../constants/design';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.textMuted,
        headerShown: false,
        tabBarStyle: {
          backgroundColor: Colors.surface,
          borderTopWidth: 0,
          elevation: 10,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.05,
          shadowRadius: 10,
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
          borderRadius: 30, // For the floating effect matching mockups
          position: 'absolute',
          bottom: 20,
          left: 20,
          right: 20,
        },
        tabBarShowLabel: false, // According to mockup, tabs don't show labels
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <TabBarIcon family="MaterialIcons" name="home-filled" size={28} color={color} />,
        }}
      />
      <Tabs.Screen
        name="works"
        options={{
          title: 'Works',
          tabBarIcon: ({ color }) => <TabBarIcon family="MaterialIcons" name="format-list-bulleted" size={28} color={color} />,
        }}
      />
      <Tabs.Screen
        name="tools"
        options={{
          title: 'Tools',
          tabBarIcon: ({ color }) => <TabBarIcon family="MaterialIcons" name="build" size={24} color={color} />,
        }}
      />
    </Tabs>
  );
}
