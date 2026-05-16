import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useRouter } from 'expo-router';
import Svg, { Path, Defs, LinearGradient, Stop } from 'react-native-svg';
import { Bell, Sparkles, Home, Plus, Bot, LineChart, User } from 'lucide-react-native';
import { Colors, Typography, Spacing, Radius, shadow } from '@/constants/theme';

export default function SummaryScreen() {
  const router = useRouter();

  const handleStart = () => {
    router.replace('/(main)');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.avatar}>
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80' }}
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
            <Text style={styles.progressLabel}>Profile Setup</Text>
            <Text style={styles.progressPct}>100%</Text>
          </View>
          <View style={styles.progressBar}>
            <View style={styles.progressFillFull} />
          </View>
        </View>

        <View style={styles.titleSection}>
          <Text style={styles.title}>Your Personal Plan</Text>
          <Text style={styles.subtitle}>Based on your data, here is your daily target.</Text>
        </View>

        <View style={styles.calorieCard}>
          <Text style={styles.calorieLabel}>Daily Calorie Target</Text>
          <View style={styles.calorieValueRow}>
            <Text style={styles.calorieValue}>1,850</Text>
            <Text style={styles.calorieUnit}>kcal</Text>
          </View>
          <View style={styles.macroRow}>
            <View style={styles.macroItem}>
              <Text style={styles.macroLabel}>Protein</Text>
              <Text style={styles.macroValue}>138g</Text>
            </View>
            <View style={[styles.macroItem, styles.macroBorder]}>
              <Text style={styles.macroLabel}>Carbs</Text>
              <Text style={styles.macroValue}>185g</Text>
            </View>
            <View style={styles.macroItem}>
              <Text style={styles.macroLabel}>Fats</Text>
              <Text style={styles.macroValue}>62g</Text>
            </View>
          </View>
        </View>

        <View style={styles.bmiCard}>
          <View style={styles.bmiHeader}>
            <View>
              <Text style={styles.bmiTitle}>BMI Result</Text>
              <Text style={styles.bmiValue}>24.2 (Normal)</Text>
            </View>
            <View style={styles.bmiIcon}>
              <LineChart size={24} color={Colors.onSecondaryContainer} />
            </View>
          </View>
          <View style={styles.bmiScale}>
            <Svg width="100%" height={8} viewBox="0 0 300 8">
              <Defs>
                <LinearGradient id="bmiGrad" x1="0" y1="0" x2="1" y2="0">
                  <Stop offset="0" stopColor="#60A5FA" />
                  <Stop offset="0.33" stopColor="#22C55E" />
                  <Stop offset="0.66" stopColor="#EAB308" />
                  <Stop offset="1" stopColor="#EF4444" />
                </LinearGradient>
              </Defs>
              <Path d="M0,4 L300,4" stroke="url(#bmiGrad)" strokeWidth={8} strokeLinecap="round" />
            </Svg>
            <View style={styles.bmiIndicator}>
              <View style={styles.bmiDot} />
            </View>
            <View style={styles.bmiLabels}>
              <Text style={styles.bmiLabel}>18.5</Text>
              <Text style={styles.bmiLabel}>25</Text>
              <Text style={styles.bmiLabel}>30</Text>
            </View>
          </View>
        </View>

        <View style={styles.motivationCard}>
          <Text style={styles.motivationTitle}>You're on the right track!</Text>
          <Text style={styles.motivationText}>
            Consistency is the key to longevity. We've optimized your macros to support muscle retention while maintaining a steady deficit.
          </Text>
          <View style={styles.motivationBg}>
            <Sparkles size={80} color={Colors.primaryContainer} />
          </View>
        </View>

        <View style={styles.insightCard}>
          <View style={styles.insightIcon}>
            <Sparkles size={20} color={Colors.onTertiaryContainer} />
          </View>
          <View style={styles.insightText}>
            <Text style={styles.insightTitle}>NutriAI Insight</Text>
            <Text style={styles.insightDesc}>
              Your metabolic profile suggests a high response to morning protein intake. We recommend allocating 30% of your target protein to breakfast.
            </Text>
          </View>
        </View>

        <TouchableOpacity style={styles.startBtn} onPress={handleStart} activeOpacity={0.8}>
          <Text style={styles.startText}>Let's Start</Text>
        </TouchableOpacity>
      </ScrollView>

      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Home size={22} color={Colors.primaryContainer} />
          <Text style={[styles.navLabel, { color: Colors.primaryContainer }]}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Plus size={22} color={Colors.onSurfaceVariant} />
          <Text style={styles.navLabel}>Log</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Bot size={22} color={Colors.onSurfaceVariant} />
          <Text style={styles.navLabel}>AI</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <LineChart size={22} color={Colors.onSurfaceVariant} />
          <Text style={styles.navLabel}>Progress</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <User size={22} color={Colors.onSurfaceVariant} />
          <Text style={styles.navLabel}>Profile</Text>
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
    backgroundColor: Colors.surfaceContainer,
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
  },
  scrollContent: {
    paddingHorizontal: Spacing.containerMargin,
    paddingBottom: 120,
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
    ...Typography.labelSm,
    color: Colors.onSurfaceVariant,
  },
  progressPct: {
    ...Typography.labelSm,
    color: Colors.primary,
    fontWeight: '700',
  },
  progressBar: {
    height: 6,
    backgroundColor: Colors.surfaceContainer,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFillFull: {
    width: '100%',
    height: '100%',
    backgroundColor: Colors.primaryContainer,
    borderRadius: 3,
  },
  titleSection: {
    marginBottom: Spacing.stackLg,
  },
  title: {
    ...Typography.h1Mobile,
    color: Colors.onSurface,
    marginBottom: 4,
  },
  subtitle: {
    ...Typography.body,
    color: Colors.onSurfaceVariant,
  },
  calorieCard: {
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.outlineVariant + '4D',
    padding: Spacing.lg,
    alignItems: 'center',
    ...shadow.card,
    marginBottom: Spacing.gutter,
  },
  calorieLabel: {
    ...Typography.labelLg,
    color: Colors.onPrimaryContainer,
    marginBottom: Spacing.sm,
  },
  calorieValueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 6,
    marginBottom: Spacing.stackMd,
  },
  calorieValue: {
    ...Typography.display,
    color: Colors.primary,
    fontSize: 40,
  },
  calorieUnit: {
    ...Typography.h2,
    color: Colors.primary,
  },
  macroRow: {
    flexDirection: 'row',
    width: '100%',
    maxWidth: 280,
  },
  macroItem: {
    flex: 1,
    alignItems: 'center',
  },
  macroBorder: {
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: Colors.outlineVariant + '4D',
  },
  macroLabel: {
    ...Typography.labelSm,
    color: Colors.onSurfaceVariant,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  macroValue: {
    ...Typography.h2,
    color: Colors.onSurface,
  },
  bmiCard: {
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.outlineVariant + '4D',
    padding: Spacing.lg,
    ...shadow.card,
    marginBottom: Spacing.gutter,
  },
  bmiHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.stackMd,
  },
  bmiTitle: {
    ...Typography.h2,
    color: Colors.onSurface,
  },
  bmiValue: {
    ...Typography.labelSm,
    color: Colors.onSurfaceVariant,
  },
  bmiIcon: {
    padding: 8,
    backgroundColor: Colors.secondaryContainer,
    borderRadius: Radius.md,
  },
  bmiScale: {
    position: 'relative',
    paddingTop: 24,
    paddingBottom: 8,
  },
  bmiIndicator: {
    position: 'absolute',
    top: 16,
    left: '48%',
    alignItems: 'center',
  },
  bmiDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: Colors.white,
    borderWidth: 2,
    borderColor: Colors.primary,
    ...shadow.card,
  },
  bmiLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  bmiLabel: {
    ...Typography.labelSm,
    color: Colors.onSurfaceVariant,
  },
  motivationCard: {
    backgroundColor: Colors.surfaceContainerHighest,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    position: 'relative',
    overflow: 'hidden',
    marginBottom: Spacing.gutter,
  },
  motivationTitle: {
    ...Typography.h2,
    color: Colors.primaryContainer,
    marginBottom: Spacing.sm,
  },
  motivationText: {
    ...Typography.body,
    color: Colors.onSurfaceVariant,
    lineHeight: 24,
    maxWidth: '90%',
  },
  motivationBg: {
    position: 'absolute',
    right: -16,
    bottom: -16,
    opacity: 0.1,
  },
  insightCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.outlineVariant + '4D',
    padding: Spacing.md,
    gap: Spacing.gutter,
    ...shadow.card,
    marginBottom: Spacing.stackLg,
  },
  insightIcon: {
    width: 48,
    height: 48,
    borderRadius: Radius.lg,
    backgroundColor: Colors.tertiaryContainer,
    justifyContent: 'center',
    alignItems: 'center',
  },
  insightText: {
    flex: 1,
  },
  insightTitle: {
    ...Typography.labelLg,
    color: Colors.onSurface,
    marginBottom: 4,
  },
  insightDesc: {
    ...Typography.body,
    color: Colors.onSurfaceVariant,
    lineHeight: 24,
  },
  startBtn: {
    width: '100%',
    height: 52,
    backgroundColor: Colors.primaryContainer,
    borderRadius: Radius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    ...shadow.card,
    marginBottom: Spacing.stackMd,
  },
  startText: {
    ...Typography.h2,
    color: Colors.onPrimaryContainer,
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: 10,
    paddingBottom: 24,
    backgroundColor: Colors.surfaceContainerLowest,
    borderTopLeftRadius: Radius.lg,
    borderTopRightRadius: Radius.lg,
    ...shadow.card,
  },
  navItem: {
    alignItems: 'center',
    gap: 2,
  },
  navLabel: {
    ...Typography.labelSm,
    color: Colors.onSurfaceVariant,
  },
});
