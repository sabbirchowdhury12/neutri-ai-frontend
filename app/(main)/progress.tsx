import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { Flame, TrendingDown, Bell, ChevronRight, Award, Zap, Dumbbell, Lock } from 'lucide-react-native';
import { Colors, Typography, Spacing, Radius, shadow } from '@/constants/theme';
import { NutriCard } from '@/components/NutriCard';

const DAYS = ['Day 1', 'Day 15', 'Day 30'];
const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const BAR_H = [60, 85, 95, 70, 100, 90, 45];
const BAR_COLORS = [true, true, true, true, false, true, true]; // false = error (Fri overate)

const BADGES = [
  { name: 'First Week Clean', icon: '🏅', color: Colors.tertiaryContainer, unlocked: true },
  { name: 'Early Bird', icon: '⚡', color: Colors.secondaryContainer, unlocked: true },
  { name: 'Gym Regular', icon: '💪', color: Colors.primaryContainer, unlocked: true },
  { name: 'Locked', icon: '🔒', color: Colors.surfaceVariant, unlocked: false },
];

export default function ProgressScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.avatar}>
            <Image source={{ uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80' }} style={styles.avatarImg} />
          </View>
          <Text style={styles.headerTitle}>VitalTrack</Text>
        </View>
        <TouchableOpacity><Bell size={22} color={Colors.primary} /></TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.bentoRow}>
          <View style={styles.streakCard}>
            <View>
              <Text style={styles.streakLabel}>Consistency King</Text>
              <Text style={styles.streakValue}>12 Day Streak</Text>
            </View>
            <View style={styles.streakIcon}><Flame size={32} color={Colors.onPrimaryContainer} /></View>
          </View>
          <View style={styles.weightCard}>
            <Text style={styles.weightLabel}>Weight Target</Text>
            <View style={styles.weightRow}>
              <Text style={styles.weightValue}>70</Text>
              <TrendingDown size={16} color={Colors.primary} />
              <Text style={styles.weightTarget}>65kg</Text>
            </View>
            <View style={styles.weightRing}>
              <View style={styles.weightRingFill} />
              <Text style={styles.weightRingText}>75%</Text>
            </View>
          </View>
        </View>

        <NutriCard style={styles.chartCard}>
          <View style={styles.chartHeader}>
            <Text style={styles.chartTitle}>Weight Trends</Text>
            <Text style={styles.chartPeriod}>Last 30 Days</Text>
          </View>
          <View style={styles.lineChart}>
            <SvgLineChart />
          </View>
        </NutriCard>

        <NutriCard style={styles.chartCard}>
          <View style={styles.chartHeader}>
            <Text style={styles.chartTitle}>Calorie Intake</Text>
            <Text style={styles.chartPeriod}>Last 7 Days</Text>
          </View>
          <View style={styles.barChart}>
            {WEEKDAYS.map((day, i) => (
              <View key={day} style={styles.barColumn}>
                <View style={[styles.bar, { height: `${BAR_H[i]}%`, backgroundColor: BAR_COLORS[i] ? Colors.primaryContainer : Colors.errorContainer }]} />
                <Text style={styles.barLabel}>{day}</Text>
              </View>
            ))}
          </View>
        </NutriCard>

        <View style={styles.badgesSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Badges Earned</Text>
            <TouchableOpacity onPress={() => router.push('/(main)/streak-badges')}>
              <Text style={styles.viewAll}>View All <ChevronRight size={14} color={Colors.primaryContainer} /></Text>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.badgesScroll}>
            {BADGES.map((badge, i) => (
              <View key={i} style={[styles.badgeCard, !badge.unlocked && styles.badgeLocked]}>
                <View style={[styles.badgeIcon, { backgroundColor: badge.color }]}>
                  <Text style={styles.badgeEmoji}>{badge.icon}</Text>
                </View>
                <Text style={styles.badgeName}>{badge.name}</Text>
              </View>
            ))}
          </ScrollView>
        </View>
      </ScrollView>
    </View>
  );
}

function SvgLineChart() {
  return (
    <View style={lineStyles.container}>
      <View style={lineStyles.grid}>
        {[0, 1, 2, 3].map((i) => <View key={i} style={lineStyles.gridLine} />)}
      </View>
      <View style={lineStyles.linePath} />
      <View style={lineStyles.areaPath} />
      <View style={lineStyles.labels}>
        {DAYS.map((d) => <Text key={d} style={lineStyles.label}>{d}</Text>)}
      </View>
    </View>
  );
}

const lineStyles = StyleSheet.create({
  container: { height: 160, position: 'relative', marginTop: Spacing.sm },
  grid: { ...StyleSheet.absoluteFillObject, justifyContent: 'space-between' },
  gridLine: { borderTopWidth: 1, borderTopColor: Colors.surfaceContainerHighest, opacity: 0.3 },
  linePath: {
    position: 'absolute', bottom: 24, left: 0, right: 0, height: 3,
    backgroundColor: Colors.primary, borderRadius: 2,
    transform: [{ translateY: -80 }],
    opacity: 0.6,
  },
  areaPath: {
    position: 'absolute', bottom: 24, left: 0, right: 0,
    height: 100, backgroundColor: Colors.primaryContainer + '15',
  },
  labels: { position: 'absolute', bottom: 0, left: 0, right: 0, flexDirection: 'row', justifyContent: 'space-between' },
  label: { ...Typography.labelSm, fontSize: 10, color: Colors.onSurfaceVariant },
});

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: Spacing.containerMargin, paddingTop: 56, paddingBottom: Spacing.stackSm,
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  avatar: { width: 40, height: 40, borderRadius: 20, overflow: 'hidden' },
  avatarImg: { width: '100%', height: '100%' },
  headerTitle: { ...Typography.h1Mobile, color: Colors.primary },
  scrollContent: { paddingBottom: 40 },
  bentoRow: { flexDirection: 'row', gap: Spacing.gutter, marginHorizontal: Spacing.containerMargin, marginTop: Spacing.stackMd, marginBottom: Spacing.gutter },
  streakCard: {
    flex: 1, backgroundColor: Colors.primaryContainer, borderRadius: Radius.lg, padding: Spacing.md,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
  },
  streakLabel: { ...Typography.labelSm, color: Colors.onPrimaryContainer, opacity: 0.9, marginBottom: 4 },
  streakValue: { ...Typography.h2, color: Colors.onPrimaryContainer },
  streakIcon: { backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: Radius.full, padding: 10 },
  weightCard: {
    flex: 1, backgroundColor: Colors.surfaceContainerLowest, borderRadius: Radius.lg, borderWidth: 1,
    borderColor: Colors.outlineVariant, padding: Spacing.md, justifyContent: 'space-between',
  },
  weightLabel: { ...Typography.labelSm, color: Colors.onSurfaceVariant },
  weightRow: { flexDirection: 'row', alignItems: 'baseline', gap: 4 },
  weightValue: { ...Typography.h2, color: Colors.text },
  weightTarget: { ...Typography.labelLg, color: Colors.secondary },
  weightRing: { width: 48, height: 48, borderRadius: 24, borderWidth: 3, borderColor: Colors.primaryContainer, justifyContent: 'center', alignItems: 'center', alignSelf: 'flex-end', marginTop: -16 },
  weightRingFill: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, borderRadius: 24, borderWidth: 3, borderColor: Colors.primary, borderRightColor: 'transparent', borderBottomColor: 'transparent' },
  weightRingText: { fontSize: 10, fontWeight: '700', color: Colors.primary },
  chartCard: { marginHorizontal: Spacing.containerMargin, marginBottom: Spacing.gutter, padding: Spacing.md },
  chartHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.sm },
  chartTitle: { ...Typography.h2, color: Colors.text },
  chartPeriod: { ...Typography.labelSm, color: Colors.onSurfaceVariant },
  lineChart: { height: 180 },
  barChart: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-around', height: 120 },
  barColumn: { flex: 1, alignItems: 'center', gap: 6 },
  bar: { width: '70%', borderRadius: Radius.sm, minHeight: 4 },
  barLabel: { ...Typography.labelSm, fontSize: 10, color: Colors.onSurfaceVariant },
  badgesSection: { marginHorizontal: Spacing.containerMargin, marginBottom: Spacing.gutter },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.sm },
  sectionTitle: { ...Typography.h2, color: Colors.text },
  viewAll: { ...Typography.labelSm, color: Colors.primaryContainer, flexDirection: 'row', alignItems: 'center' },
  badgesScroll: { gap: Spacing.md, paddingBottom: 4 },
  badgeCard: { width: 100, alignItems: 'center', gap: 6, padding: Spacing.sm, backgroundColor: Colors.surfaceContainerLow, borderRadius: Radius.lg, borderWidth: 1, borderColor: Colors.outlineVariant },
  badgeLocked: { opacity: 0.4 },
  badgeIcon: { width: 48, height: 48, borderRadius: 24, justifyContent: 'center', alignItems: 'center' },
  badgeEmoji: { fontSize: 22 },
  badgeName: { ...Typography.labelSm, fontSize: 11, textAlign: 'center', lineHeight: 14 },
});
