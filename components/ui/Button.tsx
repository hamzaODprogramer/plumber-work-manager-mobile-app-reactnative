import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle, TextStyle, ActivityIndicator } from 'react-native';
import { Colors, Spacing, Typography } from '../../constants/design';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
  icon?: React.ReactNode;
}

export function Button({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
  style,
  textStyle,
  icon,
}: ButtonProps) {
  let backgroundColor = Colors.primary;
  let textColor = Colors.surface;
  let borderColor = 'transparent';

  switch (variant) {
    case 'secondary':
      backgroundColor = Colors.secondary;
      textColor = Colors.surface;
      break;
    case 'outline':
      backgroundColor = 'transparent';
      textColor = Colors.primary;
      borderColor = Colors.primary;
      break;
    case 'ghost':
      backgroundColor = 'transparent';
      textColor = Colors.text;
      break;
  }

  if (disabled) {
    backgroundColor = Colors.border;
    textColor = Colors.textMuted;
    borderColor = 'transparent';
  }

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      disabled={disabled || loading}
      onPress={onPress}
      style={[
        styles.button,
        { backgroundColor, borderColor, borderWidth: variant === 'outline' ? 1 : 0 },
        style,
      ]}>
      {loading ? (
        <ActivityIndicator color={textColor} />
      ) : (
        <>
          {icon && <React.Fragment>{icon}</React.Fragment>}
          <Text style={[styles.text, { color: textColor }, textStyle]}>{title}</Text>
        </>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderRadius: 999, // Pill shape
    gap: Spacing.sm,
  },
  text: {
    ...Typography.title,
    fontWeight: '600',
  },
});
