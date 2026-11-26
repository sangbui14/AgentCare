/**
 * AgentCare Design System — Health & Wellness Palette
 */
export const COLORS = {
  primary: '#0D9488',       // Medical Teal
  primaryLight: '#CCFBF1',
  primaryDark: '#0F766E',
  background: '#F8FAFC',    // Clean Slate Light
  surface: '#FFFFFF',
  surfaceAlt: '#F1F5F9',
  text: '#0F172A',
  textSecondary: '#475569',
  textMuted: '#94A3B8',
  border: '#E2E8F0',
  success: '#10B981',
  warning: '#F59E0B',
  danger: '#EF4444',
  info: '#3B82F6',
  // Macro & nutrient accents
  protein: '#3B82F6',       // Blue
  carbs: '#F59E0B',         // Amber
  fat: '#8B5CF6',           // Purple
  fiber: '#10B981',         // Emerald
} as const;

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
} as const;

export const RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  full: 9999,
} as const;
