import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { Bell, Plus, Droplets, TrendingUp, Lightbulb, Clock } from 'lucide-react-native';
import { Colors, Typography, Spacing, Radius, shadow } from '@/constants/theme';
import { NutriCard } from '@/components/NutriCard';

const LOGS = [
  { icon: '💧', label: 'Glass of water', time: 'Today, 2:15 PM', amount: '+250 ml' },
  { icon: '🧴', label: 'Large Bottle', time: 'Today, 11:30 AM', amount: '+500 ml' },
  { icon: '💧', label: 'Glass of water', time: 'Today, 9:15 AM', amount: '+250 ml' },
];

export default function WaterTrackerScreen() {
  const [total, setTotal] = useState(1500);
  const goal = 2500;
  const pct = Math.min(total / goal, 1);

  const addWater = (ml: number) => setTotal((prev) => Math.min(prev + ml, goal));

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.avatar}>
            <Image source={{ uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80' }} style={styles.avatarImg} />
          </View>
          <Text style={styles.headerTitle}>VitalTrack</Text>
        </View>
        <TouchableOpacity><Bell size={22} color={Colors.onSurfaceVariant} /></TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.heroSection}>
          <Text style={styles.goalLabel}>Daily Goal</Text>
          <Text style={styles.goalValue}>{goal} ml</Text>
        </View>

        <View style={styles.dropContainer}>
          <View style={styles.dropOuter}>
            <View style={styles.dropBg} />
            <View style={[styles.dropFill, { height: `${pct * 100}%` }]}>
              <View style={styles.dropWave} />
              <Text style={styles.dropAmount}>{total}</Text>
              <Text style={styles.dropLabel}>ml logged</Text>
            </View>
          </View>
        </View>

        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.addBtnOutline} onPress={() => addWater(250)}>
            <Plus size={20} color={Colors.primary} />
            <Text style={styles.addBtnOutlineText}>250ml</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.addBtnPrimary} onPress={() => addWater(500)}>
            <Plus size={20} color={Colors.onPrimaryContainer} />
            <Text style={styles.addBtnPrimaryText}>500ml</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.insightsRow}>
          <NutriCard style={styles.insightCard}>
            <Clock size={16} color={Colors.primary} />
            <Text style={styles.insightLabel}>Last Drink</Text>
            <Text style={styles.insightValue}>45m ago</Text>
          </NutriCard>
          <NutriCard style={styles.insightCard}>
            <TrendingUp size={16} color={Colors.tertiary} />
            <Text style={styles.insightLabel}>Completion</Text>
            <Text style={styles.insightValue}>{Math.round(pct * 100)}%</Text>
          </NutriCard>
        </View>

        <View style={styles.historySection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Hydration History</Text>
            <Text style={styles.viewAll}>View All</Text>
          </View>
          <View style={styles.historyList}>
            {LOGS.map((log, i) => (
              <View key={i} style={styles.historyItem}>
                <View style={styles.historyLeft}>
                  <View style={styles.historyIcon}><Text style={{ fontSize: 20 }}>{log.icon}</Text></View>
                  <View>
                    <Text style={styles.historyLabel}>{log.label}</Text>
                    <Text style={styles.historyTime}>{log.time}</Text>
                  </View>
                </View>
                <Text style={styles.historyAmount}>{log.amount}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.tipCard}>
          <View style={styles.tipContent}>
            <Text style={styles.tipLabel}>Vital Tip</Text>
            <Text style={styles.tipText}>Sipping water slowly is better for absorption than gulping.</Text>
          </View>
          <Lightbulb size={80} color={Colors.primaryContainer} style={styles.tipBg} />
        </View>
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
  heroSection: { alignItems: 'center', marginTop: Spacing.lg, marginBottom: Spacing.md },
  goalLabel: { ...Typography.labelLg, color: Colors.onSurfaceVariant, marginBottom: 4 },
  goalValue: { ...Typography.h1Mobile, color: Colors.text, fontWeight: '800' },
  dropContainer: { alignItems: 'center', marginBottom: Spacing.lg },
  dropOuter: {
    width: 200, height: 260,
    borderTopLeftRadius: 80, borderTopRightRadius: 80,
    borderBottomLeftRadius: 100, borderBottomRightRadius: 100,
    backgroundColor: Colors.surfaceContainerHigh,
    overflow: 'hidden',
    position: 'relative',
  },
  dropBg: { ...StyleSheet.absoluteFillObject, backgroundColor: Colors.secondaryContainer, opacity: 0.3 },
  dropFill: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    backgroundColor: Colors.primaryContainer,
    alignItems: 'center', justifyContent: 'center',
  },
  dropWave: {
    position: 'absolute', top: -8, left: 0, right: 0, height: 16,
    backgroundColor: Colors.primaryContainer,
    borderRadius: 8,
    opacity: 0.5,
  },
  dropAmount: { ...Typography.display, color: Colors.onPrimaryContainer, fontSize: 36 },
  dropLabel: { ...Typography.labelLg, color: Colors.onPrimaryContainer },
  buttonRow: { flexDirection: 'row', gap: Spacing.gutter, marginHorizontal: Spacing.containerMargin, marginBottom: Spacing.lg },
  addBtnOutline: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6,
    backgroundColor: Colors.surfaceContainerLowest, borderRadius: Radius.lg, borderWidth: 1,
    borderColor: Colors.outlineVariant, paddingVertical: 16,
  },
  addBtnOutlineText: { ...Typography.labelLg, color: Colors.primary },
  addBtnPrimary: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6,
    backgroundColor: Colors.primaryContainer, borderRadius: Radius.lg, paddingVertical: 16,
  },
  addBtnPrimaryText: { ...Typography.labelLg, color: Colors.onPrimaryContainer },
  insightsRow: { flexDirection: 'row', gap: Spacing.gutter, marginHorizontal: Spacing.containerMargin, marginBottom: Spacing.lg },
  insightCard: { flex: 1, alignItems: 'center', gap: 4, paddingVertical: Spacing.md },
  insightLabel: { ...Typography.labelSm, color: Colors.onSurfaceVariant },
  insightValue: { ...Typography.h2, color: Colors.text },
  historySection: { marginHorizontal: Spacing.containerMargin, marginBottom: Spacing.lg },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.sm },
  sectionTitle: { ...Typography.h2, color: Colors.text },
  viewAll: { ...Typography.labelSm, color: Colors.primaryContainer },
  historyList: { gap: Spacing.sm },
  historyItem: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    backgroundColor: Colors.surfaceContainerLowest, borderRadius: Radius.lg,
    borderWidth: 1, borderColor: Colors.outlineVariant, padding: Spacing.md,
  },
  historyLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  historyIcon: { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.secondaryContainer, justifyContent: 'center', alignItems: 'center' },
  historyLabel: { ...Typography.labelLg, color: Colors.text },
  historyTime: { ...Typography.labelSm, color: Colors.onSurfaceVariant },
  historyAmount: { ...Typography.labelLg, color: Colors.primary },
  tipCard: {
    marginHorizontal: Spacing.containerMargin, backgroundColor: Colors.primary,
    borderRadius: Radius.xl, padding: Spacing.lg, position: 'relative', overflow: 'hidden',
  },
  tipContent: { position: 'relative', zIndex: 10, gap: 4 },
  tipLabel: { ...Typography.labelSm, color: Colors.white, opacity: 0.8, textTransform: 'uppercase', letterSpacing: 1 },
  tipText: { ...Typography.h2, color: Colors.white, lineHeight: 28 },
  tipBg: { position: 'absolute', right: -12, bottom: -12, opacity: 0.15 },
});
