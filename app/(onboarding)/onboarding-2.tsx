import { View, Text, StyleSheet, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowRight, Utensils, Sparkles } from 'lucide-react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Colors, Typography, Spacing, Radius, shadow } from '@/constants/theme';
import { TouchableOpacity } from 'react-native';

export default function Onboarding2() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.topAction}>
        <TouchableOpacity onPress={() => router.push('/(onboarding)/onboarding-3')}>
          <Text style={styles.skipBtn}>Skip</Text>
        </TouchableOpacity>
      </View>

      <Animated.View entering={FadeInDown.delay(200).duration(600)} style={styles.illustration}>
        <View style={styles.glowBg} />
        <Image
          source={{ uri: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&q=80' }}
          style={styles.robotImage}
          resizeMode="contain"
        />
        <View style={[styles.floatingIcon, styles.floatingTopRight]}>
          <Utensils size={20} color={Colors.primary} />
        </View>
        <View style={[styles.floatingIcon, styles.floatingBottomLeft]}>
          <Sparkles size={20} color={Colors.tertiary} />
        </View>
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(400).duration(600)} style={styles.textContent}>
        <Text style={styles.title}>Get AI-powered meal plans</Text>
        <Text style={styles.description}>
          Personalized nutrition plans tailored to your specific body goals.
        </Text>
      </Animated.View>

      <View style={styles.footer}>
        <View style={styles.dots}>
          <View style={styles.dot} />
          <View style={styles.dotActive} />
          <View style={styles.dot} />
        </View>
        <TouchableOpacity
          style={styles.nextBtn}
          onPress={() => router.push('/(onboarding)/onboarding-3')}
          activeOpacity={0.8}
        >
          <Text style={styles.nextText}>Next</Text>
          <ArrowRight size={20} color={Colors.onPrimaryContainer} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push('/(onboarding)/onboarding-3')}>
          <Text style={styles.signIn}>
            Already have an account? <Text style={styles.signInLink}>Log in</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  topAction: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: Spacing.containerMargin,
    paddingTop: 56,
    paddingBottom: Spacing.stackSm,
  },
  skipBtn: {
    ...Typography.labelLg,
    color: Colors.secondary,
  },
  illustration: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  glowBg: {
    position: 'absolute',
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: Colors.primaryContainer,
    opacity: 0.05,
  },
  robotImage: {
    width: '80%',
    height: '80%',
  },
  floatingIcon: {
    position: 'absolute',
    backgroundColor: Colors.surfaceContainerLowest,
    padding: 12,
    borderRadius: Radius.lg,
    ...shadow.card,
    borderWidth: 1,
    borderColor: Colors.outlineVariant,
  },
  floatingTopRight: {
    top: 40,
    right: 40,
  },
  floatingBottomLeft: {
    bottom: 64,
    left: 32,
  },
  textContent: {
    paddingHorizontal: Spacing.containerMargin,
    gap: Spacing.stackSm,
  },
  title: {
    ...Typography.h1Mobile,
    color: Colors.onSurface,
  },
  description: {
    ...Typography.body,
    color: Colors.onSurfaceVariant,
    maxWidth: '90%',
    lineHeight: 24,
  },
  footer: {
    paddingHorizontal: Spacing.containerMargin,
    paddingBottom: 40,
    paddingTop: Spacing.stackMd,
    gap: Spacing.stackMd,
    alignItems: 'center',
  },
  dots: {
    flexDirection: 'row',
    gap: 8,
    width: '100%',
  },
  dot: {
    width: 16,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.outlineVariant,
  },
  dotActive: {
    width: 32,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.primaryContainer,
  },
  nextBtn: {
    width: '100%',
    paddingVertical: 16,
    backgroundColor: Colors.primaryContainer,
    borderRadius: Radius.lg,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    ...shadow.card,
  },
  nextText: {
    ...Typography.labelLg,
    color: Colors.onPrimaryContainer,
  },
  signIn: {
    ...Typography.labelSm,
    color: Colors.onSurfaceVariant,
    textAlign: 'center',
  },
  signInLink: {
    color: Colors.primary,
    fontWeight: '700',
  },
});
