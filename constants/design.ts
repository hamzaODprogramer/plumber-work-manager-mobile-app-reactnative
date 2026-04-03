export const Colors = {
  primary: '#2b63eb', // Blue used in buttons and highlights
  primaryLight: '#dbeafe', // Light blue background for badges/tabs
  secondary: '#f59e0b', // Orange used in add tool buttons
  secondaryLight: '#fef3c7', // Light orange background for badges
  background: '#f8fafc', // Global background color
  surface: '#ffffff', // Card/Surface backgrounds
  text: '#1f2937', // Primary text
  textMuted: '#6b7280', // Secondary text
  success: '#10b981', // Green for completed/ready
  successLight: '#d1fae5', 
  warning: '#ef4444', // Red for alerts
  warningLight: '#fee2e2',
  border: '#e5e7eb', // Light borders
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const Typography = {
  header: {
    fontSize: 24,
    fontWeight: '700' as const,
  },
  title: {
    fontSize: 18,
    fontWeight: '600' as const,
  },
  body: {
    fontSize: 14,
    fontWeight: '400' as const,
  },
  caption: {
    fontSize: 12,
    fontWeight: '500' as const,
  },
};

export const Shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 4,
  },
};
