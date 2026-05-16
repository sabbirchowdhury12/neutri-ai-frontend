import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { Bell, ChevronRight, Flag, Settings, Target, History, BellRing, LogOut, Award, Star, Crown } from 'lucide-react-native';
import { Colors, Typography, Spacing, Radius, shadow } from '@/constants/theme';

const SETTINGS_ITEMS = [
  { icon: 'person_outline', label: 'Personal Info' },
  { icon: 'target', label: 'My Goals' },
  { icon: 'history', label: 'Activity History' },
  { icon: 'notifications', label: 'Reminders' },
];

export default function ProfileScreen() {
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
        <TouchableOpacity><Bell size={22} color={Colors.onSurface} /></TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.profileHero}>
          <View style={styles.heroAvatar}>
            <Image source={{ uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80' }} style={styles.heroAvatarImg} />
          </View>
          <Text style={styles.userName}>John Doe</Text>
          <View style={styles.premiumBadge}>
            <Crown size={14} color={Colors.onPrimaryContainer} />
            <Text style={styles.premiumText}>Premium Member since Jan 2024</Text>
          </View>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Weight</Text>
            <Text style={[styles.statValue, { color: Colors.primary }]}>70kg</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>BMI</Text>
            <Text style={styles.statValue}>22.8</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Streak</Text>
            <Text style={[styles.statValue, { color: Colors.tertiary }]}>12d</Text>
          </View>
        </View>

        <View style={styles.goalCard}>
          <View style={styles.goalHeader}>
            <View style={styles.goalTitleRow}>
              <Flag size={20} color={Colors.primary} />
              <Text style={styles.goalTitle}>Weight Loss Goal</Text>
            </View>
            <Text style={styles.goalPct}>80% Achieved</Text>
          </View>
          <View style={styles.progressBar}>
            <View style={styles.progressFill} />
          </View>
          <View style={styles.goalValues}>
            <View>
              <Text style={styles.goalLabel}>Current</Text>
              <Text style={styles.goalCurrent}>70.0 <Text style={styles.goalUnit}>kg</Text></Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.goalLabel}>Goal</Text>
              <Text style={styles.goalTarget}>65.0 <Text style={styles.goalUnit}>kg</Text></Text>
            </View>
          </View>
        </View>

        <View style={styles.quickLinks}>
          <TouchableOpacity style={styles.quickLink} onPress={() => router.push('/(main)/streak-badges')}>
            <View style={[styles.quickLinkIcon, { backgroundColor: Colors.primaryContainer + '20' }]}>
              <Award size={22} color={Colors.primary} />
            </View>
            <View style={styles.quickLinkText}>
              <Text style={styles.quickLinkLabel}>Streaks & Badges</Text>
              <Text style={styles.quickLinkDesc}>12 day streak, 8 badges earned</Text>
            </View>
            <ChevronRight size={18} color={Colors.textMuted} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickLink} onPress={() => router.push('/(main)/subscription')}>
            <View style={[styles.quickLinkIcon, { backgroundColor: Colors.warning + '15' }]}>
              <Star size={22} color={Colors.warning} />
            </View>
            <View style={styles.quickLinkText}>
              <Text style={styles.quickLinkLabel}>NutriAI Pro</Text>
              <Text style={styles.quickLinkDesc}>Unlock premium features</Text>
            </View>
            <ChevronRight size={18} color={Colors.textMuted} />
          </TouchableOpacity>
        </View>

        <View style={styles.settingsSection}>
          <Text style={styles.settingsSectionTitle}>Settings</Text>
          <View style={styles.settingsList}>
            {SETTINGS_ITEMS.map((item, i) => (
              <TouchableOpacity
                key={item.label}
                style={styles.settingsItem}
                onPress={() => {
                  if (item.label === 'Reminders') router.push('/(main)/settings');
                }}
              >
                <Text style={styles.settingsIcon}>{item.icon === 'person_outline' ? '👤' : item.icon === 'target' ? '🎯' : item.icon === 'history' ? '📋' : '🔔'}</Text>
                <Text style={styles.settingsLabel}>{item.label}</Text>
                <ChevronRight size={18} color={Colors.outlineVariant} />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <TouchableOpacity style={styles.logoutBtn}>
          <LogOut size={20} color={Colors.error} />
          <Text style={styles.logoutText}>Logout</Text>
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
  profileHero: { alignItems: 'center', marginTop: Spacing.md, marginBottom: Spacing.lg },
  heroAvatar: { width: 72, height: 72, borderRadius: 36, overflow: 'hidden', borderWidth: 3, borderColor: Colors.primaryContainer, marginBottom: Spacing.sm },
  heroAvatarImg: { width: '100%', height: '100%' },
  userName: { ...Typography.h1Mobile, color: Colors.text },
  premiumBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: Colors.primaryContainer + '20', borderRadius: Radius.full, paddingHorizontal: Spacing.md, paddingVertical: 4, marginTop: 4 },
  premiumText: { ...Typography.labelSm, color: Colors.onPrimaryContainer },
  statsRow: { flexDirection: 'row', gap: Spacing.sm, marginHorizontal: Spacing.containerMargin, marginBottom: Spacing.lg },
  statCard: { flex: 1, backgroundColor: Colors.surfaceContainerLowest, borderRadius: Radius.lg, borderWidth: 1, borderColor: Colors.outlineVariant, padding: Spacing.md, alignItems: 'center', gap: 4 },
  statLabel: { ...Typography.labelSm, color: Colors.onSurfaceVariant },
  statValue: { ...Typography.h2, color: Colors.text },
  goalCard: {
    marginHorizontal: Spacing.containerMargin, backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: Radius.lg, borderWidth: 1, borderColor: Colors.outlineVariant,
    padding: Spacing.md, marginBottom: Spacing.lg,
  },
  goalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.sm },
  goalTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  goalTitle: { ...Typography.labelLg, color: Colors.text },
  goalPct: { ...Typography.labelSm, color: Colors.onSurfaceVariant },
  progressBar: { height: 10, backgroundColor: Colors.surfaceContainer, borderRadius: Radius.full, overflow: 'hidden', marginBottom: Spacing.md },
  progressFill: { width: '80%', height: '100%', backgroundColor: Colors.primaryContainer, borderRadius: Radius.full },
  goalValues: { flexDirection: 'row', justifyContent: 'space-between' },
  goalLabel: { ...Typography.labelSm, color: Colors.onSurfaceVariant },
  goalCurrent: { ...Typography.h2, color: Colors.text },
  goalTarget: { ...Typography.h2, color: Colors.primary },
  goalUnit: { ...Typography.labelSm, color: Colors.onSurfaceVariant },
  quickLinks: { marginHorizontal: Spacing.containerMargin, gap: Spacing.sm, marginBottom: Spacing.lg },
  quickLink: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.md,
    backgroundColor: Colors.surfaceContainerLowest, borderRadius: Radius.lg,
    borderWidth: 1, borderColor: Colors.outlineVariant, padding: Spacing.md,
  },
  quickLinkIcon: { width: 44, height: 44, borderRadius: Radius.lg, justifyContent: 'center', alignItems: 'center' },
  quickLinkText: { flex: 1 },
  quickLinkLabel: { ...Typography.bodyBold, color: Colors.text },
  quickLinkDesc: { ...Typography.labelSm, color: Colors.onSurfaceVariant },
  settingsSection: { marginHorizontal: Spacing.containerMargin, marginBottom: Spacing.lg },
  settingsSectionTitle: { ...Typography.labelLg, color: Colors.onSurfaceVariant, marginBottom: Spacing.sm, paddingLeft: 4 },
  settingsList: { backgroundColor: Colors.surfaceContainerLowest, borderRadius: Radius.lg, borderWidth: 1, borderColor: Colors.outlineVariant, overflow: 'hidden' },
  settingsItem: { flexDirection: 'row', alignItems: 'center', padding: Spacing.md, borderBottomWidth: 1, borderBottomColor: Colors.outlineVariant },
  settingsIcon: { fontSize: 20, width: 32 },
  settingsLabel: { flex: 1, ...Typography.body, color: Colors.text },
  logoutBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
    marginHorizontal: Spacing.containerMargin, paddingVertical: Spacing.md,
    borderRadius: Radius.lg, borderWidth: 1, borderColor: Colors.errorContainer,
    backgroundColor: Colors.errorContainer + '20',
  },
  logoutText: { ...Typography.bodyBold, color: Colors.error },
});
