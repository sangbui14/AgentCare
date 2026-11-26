import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '@/src/constants/theme';

export function WeeklyCaloriesChart() {
  return (
    <View style={styles.placeholder}>
      <Text style={styles.text}>WeeklyCaloriesChart (SVG)</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  placeholder: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  text: { color: COLORS.textSecondary, fontSize: 13 },
});
