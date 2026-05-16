import { View, Text, StyleSheet } from 'react-native';
import { Colors, Typography } from '@/constants/theme';

export default function MainPlaceholder() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Main App</Text>
      <Text style={styles.sub}>Home, Log, AI, Progress, Profile tabs coming next</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  text: {
    ...Typography.h1,
    color: Colors.primary,
    marginBottom: 8,
  },
  sub: {
    ...Typography.body,
    color: Colors.onSurfaceVariant,
    textAlign: 'center',
  },
});
