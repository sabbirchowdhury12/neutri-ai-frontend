import { View, Text, StyleSheet, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowRight } from 'lucide-react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Colors, Typography, Spacing, Radius, shadow } from '@/constants/theme';
import { TouchableOpacity } from 'react-native';

export default function Onboarding1() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.brand}>
          <View style={styles.brandIcon}>
            <Text style={styles.brandIconText}>N</Text>
          </View>
          <Text style={styles.brandName}>NutriAI</Text>
        </View>
        <TouchableOpacity onPress={() => router.push('/(onboarding)/onboarding-3')}>
          <Text style={styles.skipBtn}>Skip</Text>
        </TouchableOpacity>
      </View>

      <Animated.View entering={FadeInDown.delay(200).duration(600)} style={styles.illustration}>
        <Image
          source={{ uri: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80' }}
          style={styles.foodImage}
          resizeMode="cover"
        />
        <View style={[styles.chip, styles.chipTopRight]}>
          <View style={styles.chipIcon}>
            <Text style={styles.chipIconText}>AI</Text>
          </View>
          <View>
            <Text style={styles.chipLabel}>AI Scan</Text>
            <Text style={styles.chipValue}>98% Accuracy</Text>
          </View>
        </View>
        <View style={[styles.chip, styles.chipBottomLeft]}>
          <View style={styles.chipAvatars}>
            <View style={[styles.avatar, { backgroundColor: Colors.secondaryContainer }]} />
            <View style={[styles.avatar, { backgroundColor: Colors.tertiaryContainer, marginLeft: -8 }]} />
          </View>
          <Text style={styles.chipValue}>542 kcal identified</Text>
        </View>
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(400).duration(600)} style={styles.textContent}>
        <Text style={styles.title}>Track your meals daily</Text>
        <Text style={styles.description}>
          Logging your food has never been easier with our AI-powered scanner. Achieve your goals with precision.
        </Text>
      </Animated.View>

      <View style={styles.footer}>
        <View style={styles.dots}>
          <View style={styles.dotActive} />
          <View style={styles.dot} />
          <View style={styles.dot} />
        </View>
        <TouchableOpacity
          style={styles.nextBtn}
          onPress={() => router.push('/(onboarding)/onboarding-2')}
          activeOpacity={0.8}
        >
          <Text style={styles.nextText}>Next</Text>
          <ArrowRight size={20} color={Colors.onPrimaryContainer} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push('/(onboarding)/onboarding-3')}>
          <Text style={styles.signIn}>
            Already have an account? <Text style={styles.signInLink}>Sign In</Text>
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.containerMargin,
    paddingTop: 56,
    paddingBottom: Spacing.stackMd,
    zIndex: 10,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  brandIcon: {
    width: 32,
    height: 32,
    borderRadius: Radius.md,
    backgroundColor: Colors.primaryContainer,
    justifyContent: 'center',
    alignItems: 'center',
  },
  brandIconText: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.onPrimaryContainer,
  },
  brandName: {
    ...Typography.h2,
    color: Colors.primary,
  },
  skipBtn: {
    ...Typography.labelLg,
    color: Colors.onSurfaceVariant,
  },
  illustration: {
    flex: 1,
    marginHorizontal: Spacing.containerMargin,
    borderRadius: Radius.xxl,
    overflow: 'hidden',
    ...shadow.card,
    borderWidth: 1,
    borderColor: Colors.outlineVariant,
    position: 'relative',
  },
  foodImage: {
    width: '100%',
    height: '100%',
  },
  chip: {
    position: 'absolute',
    backgroundColor: 'rgba(255,255,255,0.85)',
    borderRadius: Radius.lg,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    ...shadow.card,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  chipTopRight: {
    top: 16,
    right: 16,
  },
  chipBottomLeft: {
    bottom: 16,
    left: 16,
  },
  chipIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primaryContainer,
    justifyContent: 'center',
    alignItems: 'center',
  },
  chipIconText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.onPrimaryContainer,
  },
  chipLabel: {
    ...Typography.labelSm,
    color: Colors.onSurfaceVariant,
  },
  chipValue: {
    ...Typography.labelLg,
    color: Colors.onSurface,
  },
  chipAvatars: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Colors.white,
  },
  textContent: {
    paddingHorizontal: Spacing.containerMargin,
    paddingTop: Spacing.stackLg,
    gap: Spacing.stackSm,
  },
  title: {
    ...Typography.h1Mobile,
    color: Colors.onSurface,
    textAlign: 'center',
  },
  description: {
    ...Typography.body,
    color: Colors.onSurfaceVariant,
    textAlign: 'center',
    paddingHorizontal: 24,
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
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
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
