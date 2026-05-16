import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { Colors, Typography, Spacing, Radius } from '@/constants/theme';

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace('/(onboarding)/onboarding-1');
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.logoWrap}>
          <View style={styles.logoBox}>
            <Text style={styles.logoText}>N</Text>
          </View>
        </View>
        <View style={styles.textCluster}>
          <Text style={styles.appName}>NutriAI</Text>
          <Text style={styles.tagline}>Your AI Diet Partner</Text>
        </View>
      </View>
      <View style={styles.loaderWrap}>
        <ActivityIndicator size="small" color={Colors.primaryContainer} />
      </View>
      <Text style={styles.footer}>Biological Vitality & Algorithmic Precision</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.surfaceContainerLowest,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: Spacing.stackLg,
  },
  logoWrap: {
    width: 128,
    height: 128,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoBox: {
    width: 128,
    height: 128,
    borderRadius: Radius.xxl,
    backgroundColor: Colors.primaryContainer,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: {
    fontSize: 56,
    fontWeight: '800',
    color: Colors.onPrimaryContainer,
  },
  textCluster: {
    alignItems: 'center',
    gap: Spacing.stackSm,
  },
  appName: {
    ...Typography.h1,
    color: Colors.onSurface,
    letterSpacing: -0.02,
  },
  tagline: {
    ...Typography.body,
    color: Colors.onSurfaceVariant,
  },
  loaderWrap: {
    marginTop: Spacing.stackLg,
    width: 48,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },
  footer: {
    position: 'absolute',
    bottom: 48,
    ...Typography.labelSm,
    color: Colors.outlineVariant,
    opacity: 0.6,
  },
});
