import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Colors, Spacing, Typography } from '../../constants/design';

interface BadgeProps {
  label: string;
  variant?: 'primary' | 'success' | 'warning' | 'default';
  icon?: React.ReactNode;
  style?: ViewStyle;
}

export function Badge({ label, variant = 'default', icon, style }: BadgeProps) {
  let backgroundColor = Colors.border;
  let textColor = Colors.text;

  switch (variant) {
    case 'primary':
      backgroundColor = Colors.primaryLight;
      textColor = Colors.primary;
      break;
    case 'success':
      backgroundColor = Colors.successLight;
      textColor = Colors.success;
      break;
    case 'warning':
      backgroundColor = Colors.secondaryLight;
      textColor = '#b45309'; // Darker amber for text
      break;
  }

  return (
    <View style={[styles.badge, { backgroundColor }, style]}>
      {icon && <View style={styles.iconContainer}>{icon}</View>}
      <Text style={[styles.label, { color: textColor }]}>{label.toUpperCase()}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: 8,
  },
  iconContainer: {
    marginRight: 4,
  },
  label: {
    ...Typography.caption,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});
