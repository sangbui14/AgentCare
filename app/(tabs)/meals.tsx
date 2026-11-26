import { StyleSheet, Text, View } from 'react-native';
import { COLORS, SPACING } from '@/src/constants/theme';

export default function MealsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bữa ăn & Thực đơn</Text>
      <Text style={styles.subtitle}>
        Sẵn sàng triển khai Phân tích Bữa ăn (Chữ & Ảnh) và Tạo Thực đơn Liệu trình.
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
