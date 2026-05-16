import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { Bell, Flame, CheckCircle, Share2, Award, Zap, Star, Lock, Calendar, Scale } from 'lucide-react-native';
import { Colors, Typography, Spacing, Radius, shadow } from '@/constants/theme';

const WEEK_DAYS = [
  { label: 'M', done: true, number: null },
  { label: 'T', done: true, number: null },
  { label: 'W', done: true, number: null },
  { label: 'T', done: true, number: 12 },
  { label: 'F', done: false, number: null },
  { label: 'S', done: false, number: null },
  { label: 'S', done: false, number: null },
];

const BADGES = [
  { name: '7 Day Warrior', icon: '🏅', unlocked: true, gradient: [Colors.primaryContainer, Colors.primary] },
  { name: 'First Scan', icon: '📷', unlocked: true, gradient: [Colors.tertiaryContainer, Colors.tertiary] },
  { name: 'Morning Hero', icon: '⭐', unlocked: true, gradient: ['#FBBF24', '#F59E0B'] },
  { name: '30 Day Master', icon: '🏆', unlocked: false },
  { name: 'Macro Pro', icon: '🥗', unlocked: false },
  { name: 'Champion', icon: '👑', unlocked: false },
];

const MILESTONES = [
  { label: '15 Day Streak', current: 12, target: 15, icon: Calendar, color: Colors.primaryContainer },
  { label: 'Weight Goal Halfway', current: 4, target: 10, icon: Scale, color: Colors.tertiaryContainer },
];

export default function StreakBadgesScreen() {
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
        <View style={styles.streakHero}>
          <View style={styles.streakGlow} />
          <Flame size={64} color={Colors.primaryContainer} />
          <Text style={styles.streakCount}>12 Day Streak</Text>
          <Text style={styles.streakSubtext}>You're on fire! 3 days until your next milestone.</Text>

          <View style={styles.weekRow}>
            {WEEK_DAYS.map((d, i) => (
              <View key={i} style={styles.weekDayCol}>
                <View style={[
                  styles.weekDayCircle,
                  d.number !== null && styles.weekDayActive,
                  d.done && !d.number && styles.weekDayDone,
                  !d.done && !d.number && styles.weekDayEmpty,
                ]}>
                  {d.number ? (
                    <Text style={styles.weekDayNumber}>{d.number}</Text>
                  ) : d.done ? (
                    <CheckCircle size={20} color={Colors.onPrimaryContainer} />
                  ) : null}
                </View>
                <Text style={[styles.weekDayLabel, d.number !== null && { color: Colors.primary, fontWeight: '700' }]}>{d.label}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.badgesSection}>
          <View style={styles.badgesHeader}>
            <Text style={styles.sectionTitle}>Your Badges</Text>
            <Text style={styles.badgesCount}>8 / 24</Text>
          </View>
          <View style={styles.badgesGrid}>
            {BADGES.map((badge, i) => (
              <View key={i} style={[styles.badgeCard, !badge.unlocked && styles.badgeLocked]}>
                <View style={[
                  styles.badgeCircle,
                  badge.unlocked ? { backgroundColor: badge.gradient?.[0] || Colors.primaryContainer } : styles.badgeCircleLocked,
                ]}>
                  <Text style={styles.badgeEmoji}>{badge.icon}</Text>
                </View>
                <Text style={[styles.badgeName, !badge.unlocked && { color: Colors.onSurfaceVariant }]}>{badge.name}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.milestonesSection}>
          <Text style={styles.sectionTitle}>Upcoming Milestones</Text>
          <View style={styles.milestonesList}>
            {MILESTONES.map((m, i) => {
              const Icon = m.icon;
              const pct = (m.current / m.target) * 100;
              return (
                <View key={i} style={styles.milestoneCard}>
                  <View style={[styles.milestoneIcon, { backgroundColor: m.color + '20' }]}>
                    <Icon size={22} color={m.color === Colors.primaryContainer ? Colors.primary : Colors.tertiary} />
                  </View>
                  <View style={styles.milestoneContent}>
                    <View style={styles.milestoneHeader}>
                      <Text style={styles.milestoneLabel}>{m.label}</Text>
                      <Text style={styles.milestoneProgress}>{m.current}/{m.target}</Text>
                    </View>
                    <View style={styles.milestoneBar}>
                      <View style={[styles.milestoneFill, { width: `${pct}%`, backgroundColor: m.color }]} />
                    </View>
                  </View>
                </View>
              );
            })}
          </View>
        </View>

        <TouchableOpacity style={styles.shareBtn}>
          <Share2 size={20} color={Colors.onPrimaryContainer} />
          <Text style={styles.shareText}>Share Streak</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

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
  streakHero: {
    alignItems: 'center', marginHorizontal: Spacing.containerMargin, marginBottom: Spacing.lg,
    backgroundColor: Colors.surfaceContainerLowest, borderRadius: Radius.xl,
    borderWidth: 1, borderColor: Colors.outlineVariant + '40', padding: Spacing.lg,
    position: 'relative', overflow: 'hidden',
  },
  streakGlow: {
    position: 'absolute', top: -40, right: -40, width: 120, height: 120,
    borderRadius: 60, backgroundColor: Colors.primaryContainer + '15',
  },
  streakCount: { ...Typography.display, color: Colors.text, marginTop: Spacing.sm, fontSize: 36 },
  streakSubtext: { ...Typography.body, color: Colors.onSurfaceVariant, textAlign: 'center', marginTop: 4 },
  weekRow: { flexDirection: 'row', justifyContent: 'space-between', width: '100%', marginTop: Spacing.lg },
  weekDayCol: { alignItems: 'center', gap: 6 },
  weekDayCircle: { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  weekDayDone: { backgroundColor: Colors.primaryContainer },
  weekDayActive: { backgroundColor: Colors.primaryContainer, borderWidth: 2, borderColor: Colors.primaryContainer },
  weekDayEmpty: { backgroundColor: Colors.surfaceContainerHigh },
  weekDayNumber: { ...Typography.labelLg, color: Colors.onPrimaryContainer, fontWeight: '700' },
  weekDayLabel: { ...Typography.labelSm, color: Colors.onSurfaceVariant },
  badgesSection: { marginHorizontal: Spacing.containerMargin, marginBottom: Spacing.lg },
  badgesHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.md },
  sectionTitle: { ...Typography.h2, color: Colors.text },
  badgesCount: { ...Typography.labelLg, color: Colors.primary },
  badgesGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.gutter },
  badgeCard: { width: '30%', alignItems: 'center', gap: 6 },
  badgeLocked: { opacity: 0.4 },
  badgeCircle: { width: 72, height: 72, borderRadius: 36, justifyContent: 'center', alignItems: 'center' },
  badgeCircleLocked: { backgroundColor: Colors.surfaceContainerHigh, borderWidth: 2, borderStyle: 'dashed', borderColor: Colors.outlineVariant },
  badgeEmoji: { fontSize: 28 },
  badgeName: { ...Typography.labelLg, textAlign: 'center', lineHeight: 18 },
  milestonesSection: { marginHorizontal: Spacing.containerMargin, marginBottom: Spacing.lg },
  milestonesList: { gap: Spacing.sm, marginTop: Spacing.sm },
  milestoneCard: {
    flexDirection: 'row', gap: Spacing.md, alignItems: 'center',
    backgroundColor: Colors.surfaceContainerLowest, borderRadius: Radius.lg,
    borderWidth: 1, borderColor: Colors.outlineVariant + '40', padding: Spacing.md,
  },
  milestoneIcon: { width: 48, height: 48, borderRadius: Radius.md, justifyContent: 'center', alignItems: 'center' },
  milestoneContent: { flex: 1 },
  milestoneHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  milestoneLabel: { ...Typography.labelLg, color: Colors.text },
  milestoneProgress: { ...Typography.labelSm, color: Colors.onSurfaceVariant },
  milestoneBar: { height: 8, backgroundColor: Colors.surfaceContainerHigh, borderRadius: Radius.full, overflow: 'hidden' },
  milestoneFill: { height: '100%', borderRadius: Radius.full },
  shareBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
    marginHorizontal: Spacing.containerMargin, backgroundColor: Colors.primaryContainer,
    borderRadius: Radius.lg, paddingVertical: Spacing.md,
  },
  shareText: { ...Typography.h2, color: Colors.onPrimaryContainer },
});
