import { StyleSheet, Text, View } from 'react-native';
import { COLORS, SPACING } from '@/src/constants/theme';

export default function ProtocolScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Phác đồ & Bảng Sheet</Text>
      <Text style={styles.subtitle}>
        Sẵn sàng triển khai checklist Hôm nay, Bảng Sheet Tuần, Nhắc nhở Android và Xuất
        CSV UTF-8 BOM.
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
