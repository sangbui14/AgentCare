import { StyleSheet, Text, View } from 'react-native';
import { COLORS, SPACING } from '@/src/constants/theme';

export default function DashboardScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tổng quan Sức khỏe</Text>
      <Text style={styles.subtitle}>
        Sẵn sàng triển khai Dashboard, Vòng tròn Calories/Macros và Biểu đồ 7 ngày.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: SPACING.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
});
