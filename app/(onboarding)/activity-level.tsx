import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Armchair, Footprints, Activity, Dumbbell, ArrowRight, Bell } from 'lucide-react-native';
import { Colors, Typography, Spacing, Radius, shadow } from '@/constants/theme';

const levels = [
  { id: 'sedentary', label: 'Sedentary', icon: Armchair, description: 'Little or no exercise' },
  { id: 'light', label: 'Lightly Active', icon: Footprints, description: '1-3 days/week' },
  { id: 'active', label: 'Active', icon: Activity, description: '3-5 days/week' },
  { id: 'very', label: 'Very Active', icon: Dumbbell, description: '6-7 days/week' },
];

export default function ActivityLevelScreen() {
  const router = useRouter();
  const [selected, setSelected] = useState('active');

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.avatar}>
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80' }}
              style={styles.avatarImg}
            />
          </View>
          <Text style={styles.headerTitle}>NutriAI</Text>
        </View>
        <TouchableOpacity style={styles.notifBtn}>
          <Bell size={22} color={Colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <View style={styles.progressSection}>
          <View style={styles.progressRow}>
            <Text style={styles.progressLabel}>Step 3 of 5</Text>
            <Text style={styles.progressPct}>60% Complete</Text>
          </View>
          <View style={styles.progressBar}>
            <View style={styles.progressFill} />
          </View>
        </View>

        <View style={styles.titleSection}>
          <Text style={styles.title}>How active are you?</Text>
          <Text style={styles.subtitle}>
            This helps us calculate your daily calorie needs and macronutrient distribution more accurately.
          </Text>
        </View>

        <View style={styles.levelsList}>
          {levels.map((l) => {
            const isSelected = selected === l.id;
            const Icon = l.icon;
            return (
              <TouchableOpacity
                key={l.id}
                style={[styles.levelCard, isSelected && styles.levelCardSelected]}
                onPress={() => setSelected(l.id)}
                activeOpacity={0.8}
              >
                <View style={[styles.levelIcon, isSelected && styles.levelIconSelected]}>
                  <Icon size={28} color={isSelected ? Colors.primary : Colors.onSurfaceVariant} />
                </View>
                <View style={styles.levelText}>
                  <Text style={styles.levelLabel}>{l.label}</Text>
                  <Text style={styles.levelDesc}>{l.description}</Text>
                </View>
                <View style={[styles.radio, isSelected && styles.radioSelected]}>
                  {isSelected && <View style={styles.radioInner} />}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        <TouchableOpacity
          style={styles.nextBtn}
          onPress={() => router.push('/(onboarding)/summary')}
          activeOpacity={0.8}
        >
          <Text style={styles.nextText}>Next</Text>
          <ArrowRight size={20} color={Colors.onPrimaryContainer} />
        </TouchableOpacity>

        <Text style={styles.note}>You can always change your activity level later in settings.</Text>
      </ScrollView>

      <View style={styles.bgDecoration}>
        <Image
          source={{ uri: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80' }}
          style={styles.bgImg}
        />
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
    paddingBottom: Spacing.stackSm,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: Colors.surfaceVariant,
  },
  avatarImg: {
    width: '100%',
    height: '100%',
  },
  headerTitle: {
    ...Typography.h1Mobile,
    color: Colors.primary,
  },
  notifBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scroll: {
    flex: 1,
    zIndex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.containerMargin,
    paddingBottom: 40,
  },
  progressSection: {
    marginBottom: Spacing.stackLg,
  },
  progressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  progressLabel: {
    ...Typography.labelLg,
    color: Colors.onSurfaceVariant,
  },
  progressPct: {
    ...Typography.labelLg,
    color: Colors.primary,
  },
  progressBar: {
    height: 8,
    backgroundColor: Colors.surfaceContainerHighest,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    width: '60%',
    height: '100%',
    backgroundColor: Colors.primaryContainer,
    borderRadius: 4,
  },
  titleSection: {
    marginBottom: Spacing.stackLg,
  },
  title: {
    ...Typography.h1Mobile,
    color: Colors.onSurface,
    marginBottom: Spacing.stackSm,
  },
  subtitle: {
    ...Typography.body,
    color: Colors.onSurfaceVariant,
    lineHeight: 24,
  },
  levelsList: {
    gap: Spacing.gutter,
    marginBottom: Spacing.stackLg,
  },
  levelCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: Radius.xl,
    borderWidth: 1,
    borderColor: Colors.outlineVariant,
    padding: Spacing.md,
    gap: Spacing.md,
  },
  levelCardSelected: {
    borderWidth: 2,
    borderColor: Colors.primaryContainer,
    ...shadow.card,
  },
  levelIcon: {
    width: 56,
    height: 56,
    borderRadius: Radius.md,
    backgroundColor: Colors.surfaceContainerLow,
    justifyContent: 'center',
    alignItems: 'center',
  },
  levelIconSelected: {
    backgroundColor: Colors.primaryContainer + '1A',
  },
  levelText: {
    flex: 1,
  },
  levelLabel: {
    ...Typography.h2,
    color: Colors.onSurface,
  },
  levelDesc: {
    ...Typography.body,
    color: Colors.onSurfaceVariant,
  },
  radio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Colors.outlineVariant,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioSelected: {
    borderColor: Colors.primaryContainer,
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.primary,
  },
  nextBtn: {
    width: '100%',
    height: 52,
    backgroundColor: Colors.primaryContainer,
    borderRadius: Radius.lg,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    ...shadow.card,
    marginBottom: Spacing.stackMd,
  },
  nextText: {
    ...Typography.labelLg,
    color: Colors.onPrimaryContainer,
  },
  note: {
    ...Typography.labelSm,
    color: Colors.onSurfaceVariant,
    textAlign: 'center',
  },
  bgDecoration: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: '100%',
    height: '100%',
    opacity: 0.05,
    pointerEvents: 'none',
  },
  bgImg: {
    width: '100%',
    height: '100%',
  },
});
