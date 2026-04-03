import React from 'react';
import { FontAwesome5, Ionicons, MaterialIcons } from '@expo/vector-icons';

type IconFamily = 'FontAwesome5' | 'Ionicons' | 'MaterialIcons';

interface TabBarIconProps {
  family: IconFamily;
  name: string;
  color: string;
  size?: number;
}

export function TabBarIcon({ family, name, color, size = 24 }: TabBarIconProps) {
  switch (family) {
    case 'FontAwesome5':
      return <FontAwesome5 name={name} size={size} color={color} />;
    case 'Ionicons':
      return <Ionicons name={name as any} size={size} color={color} />;
    case 'MaterialIcons':
      return <MaterialIcons name={name as any} size={size} color={color} />;
  }
}
