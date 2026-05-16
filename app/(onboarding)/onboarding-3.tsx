import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { TrendingUp, Zap } from 'lucide-react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';
import { Colors, Typography, Spacing, Radius, shadow } from '@/constants/theme';
import { TouchableOpacity } from 'react-native';

export default function Onboarding3() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Animated.View entering={FadeInDown.delay(200).duration(600)} style={styles.headerText}>
          <Text style={styles.title}>Reach your goal faster</Text>
          <Text style={styles.description}>
            Visualize your progress with intelligent charts and daily insights.
          </Text>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(350).duration(600)} style={styles.grid}>
          <View style={styles.ringCard}>
            <View style={styles.ringWrap}>
              <Svg width={160} height={160} viewBox="0 0 160 160">
                <Circle
                  cx={80} cy={80} r={70}
                  fill="transparent"
                  stroke={Colors.surfaceContainer}
                  strokeWidth={12}
                />
                <Circle
                  cx={80} cy={80} r={70}
                  fill="transparent"
                  stroke={Colors.primaryContainer}
                  strokeDasharray="440"
                  strokeDashoffset="110"
                  strokeLinecap="round"
                  strokeWidth={12}
                  transform="rotate(-90 80 80)"
                />
              </Svg>
              <View style={styles.ringCenter}>
                <Text style={styles.ringPct}>75%</Text>
                <Text style={styles.ringLabel}>Daily Goal</Text>
              </View>
            </View>
          </View>

          <View style={styles.miniCard}>
            <View style={styles.miniHeader}>
              <TrendingUp size={20} color={Colors.primary} />
              <Text style={styles.miniLabel}>Weight</Text>
            </View>
            <Text style={styles.miniValue}>-2.4kg</Text>
            <View style={styles.miniChart}>
              <View style={[styles.bar, { height: '66%', backgroundColor: Colors.primaryContainer + '33' }]} />
              <View style={[styles.bar, { height: '100%', backgroundColor: Colors.primaryContainer + '66' }]} />
              <View style={[styles.bar, { height: '75%', backgroundColor: Colors.primaryContainer + '99' }]} />
              <View style={[styles.bar, { height: '50%', backgroundColor: Colors.primaryContainer }]} />
            </View>
          </View>

          <View style={styles.miniCard}>
            <View style={styles.miniHeader}>
              <Zap size={20} color={Colors.tertiary} />
              <Text style={styles.miniLabel}>Energy</Text>
            </View>
            <Text style={styles.miniValue}>+15%</Text>
            <View style={styles.energyBar}>
              <View style={styles.energyFill} />
              <View style={[styles.energyFill, { width: '66%', backgroundColor: Colors.outlineVariant, opacity: 0.5 }]} />
            </View>
          </View>
        </Animated.View>
      </View>

      <Animated.View entering={FadeInDown.delay(500).duration(600)} style={styles.footer}>
        <View style={styles.dots}>
          <View style={styles.dot} />
          <View style={styles.dot} />
          <View style={styles.dotActive} />
        </View>
        <TouchableOpacity
          style={styles.nextBtn}
          onPress={() => router.push('/(onboarding)/sign-up')}
          activeOpacity={0.8}
        >
          <Text style={styles.nextText}>Get Started</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backBtn}>Back</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.containerMargin,
    paddingTop: 48,
    gap: Spacing.stackLg,
  },
  headerText: {
    alignItems: 'center',
    gap: Spacing.stackSm,
    paddingTop: Spacing.stackMd,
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
    maxWidth: 280,
    lineHeight: 24,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.gutter,
  },
  ringCard: {
    width: '100%',
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    alignItems: 'center',
    ...shadow.card,
    borderWidth: 1,
    borderColor: Colors.outlineVariant + '4D',
  },
  ringWrap: {
    position: 'relative',
    width: 160,
    height: 160,
    justifyContent: 'center',
    alignItems: 'center',
  },
  ringCenter: {
    position: 'absolute',
    alignItems: 'center',
  },
  ringPct: {
    ...Typography.display,
    color: Colors.primaryContainer,
    fontSize: 32,
  },
  ringLabel: {
    ...Typography.labelSm,
    color: Colors.onSurfaceVariant,
  },
  miniCard: {
    width: '47%',
    flex: 1,
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    ...shadow.card,
    borderWidth: 1,
    borderColor: Colors.outlineVariant + '4D',
    gap: Spacing.sm,
  },
  miniHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  miniLabel: {
    ...Typography.labelSm,
    color: Colors.onSurfaceVariant,
  },
  miniValue: {
    ...Typography.h2,
    color: Colors.onSurface,
  },
  miniChart: {
    height: 32,
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 4,
    marginTop: Spacing.xs,
  },
  bar: {
    flex: 1,
    borderRadius: 2,
  },
  energyBar: {
    flexDirection: 'row',
    gap: 4,
    marginTop: Spacing.xs,
  },
  energyFill: {
    flex: 1,
    height: 4,
    backgroundColor: Colors.tertiary,
    borderRadius: 2,
  },
  footer: {
    paddingHorizontal: Spacing.containerMargin,
    paddingBottom: 40,
    paddingTop: Spacing.stackLg,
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
    width: 24,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.primaryContainer,
  },
  nextBtn: {
    width: '100%',
    paddingVertical: 16,
    backgroundColor: Colors.primaryContainer,
    borderRadius: Radius.lg,
    alignItems: 'center',
    ...shadow.card,
  },
  nextText: {
    ...Typography.labelLg,
    color: Colors.onPrimaryContainer,
  },
  backBtn: {
    ...Typography.labelLg,
    color: Colors.onSurfaceVariant,
    textAlign: 'center',
    paddingVertical: 8,
  },
});
