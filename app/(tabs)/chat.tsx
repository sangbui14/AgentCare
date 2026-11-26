import { StyleSheet, Text, View } from 'react-native';
import { COLORS, SPACING } from '@/src/constants/theme';

export default function ChatScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Chuyên gia AI Dinh dưỡng</Text>
      <Text style={styles.subtitle}>
        Lưu ý: Thông tin chỉ mang tính tham khảo dinh dưỡng và lối sống, không thay thế
        chẩn đoán hay đơn thuốc của bác sĩ.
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
