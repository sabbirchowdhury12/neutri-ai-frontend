import { View, Text, StyleSheet } from 'react-native';
import { Colors, Typography, Spacing } from '@/constants/theme';
import { LineChart } from 'lucide-react-native';

export default function ProgressScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Progress</Text>
      </View>
      <View style={styles.placeholder}>
        <LineChart size={48} color={Colors.outlineVariant} />
        <Text style={styles.title}>Coming Soon</Text>
        <Text style={styles.desc}>Track your weight, measurements, and achievements over time.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingHorizontal: Spacing.containerMargin,
    paddingTop: 56,
    paddingBottom: Spacing.stackSm,
  },
  headerTitle: {
    ...Typography.h1Mobile,
    color: Colors.text,
  },
  placeholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    gap: Spacing.sm,
  },
  title: {
    ...Typography.h2,
    color: Colors.text,
  },
  desc: {
    ...Typography.body,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
});
