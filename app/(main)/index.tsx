import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { Bell, ChevronRight, Droplets, Flame } from 'lucide-react-native';
import { Colors, Typography, Spacing, Radius, shadow } from '@/constants/theme';
import { CalorieRing } from '@/components/CalorieRing';
import { MacroBar } from '@/components/MacroBar';
import { MealCard } from '@/components/MealCard';

const todayDate = new Date().toLocaleDateString('en-US', {
  weekday: 'long',
  month: 'long',
  day: 'numeric',
});

const caloriesConsumed = 1450;
const caloriesTarget = 1850;

const macros = [
  { label: 'Protein', current: 98, target: 138, color: '#EF4444' },
  { label: 'Carbs', current: 142, target: 185, color: '#F59E0B' },
  { label: 'Fat', current: 48, target: 62, color: '#3B82F6' },
];

const recentMeals = [
  { name: 'Oatmeal with Berries', calories: 320, protein: 12, carbs: 52, fat: 6, time: '8:30 AM' },
  { name: 'Grilled Chicken Salad', calories: 420, protein: 38, carbs: 12, fat: 22, time: '12:30 PM' },
  { name: 'Salmon with Vegetables', calories: 510, protein: 42, carbs: 18, fat: 28, time: '7:00 PM' },
];

const waterIntake = 4;
const waterTarget = 8;

export default function HomeDashboard() {
  const router = useRouter();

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
          <View>
            <Text style={styles.greeting}>Hello, Alex</Text>
            <Text style={styles.date}>{todayDate}</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.notifBtn}>
          <Bell size={22} color={Colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.ringSection}>
          <CalorieRing consumed={caloriesConsumed} target={caloriesTarget} size={180} strokeWidth={12} />
          <Text style={styles.remainingText}>{caloriesTarget - caloriesConsumed} kcal remaining</Text>
        </View>

        <View style={styles.macroCard}>
          <View style={styles.macroHeader}>
            <Text style={styles.macroTitle}>Today's Macros</Text>
            <TouchableOpacity onPress={() => router.push('/(main)/progress')}>
              <Text style={styles.seeAll}>Details</Text>
            </TouchableOpacity>
          </View>
          <MacroBar macros={macros} />
        </View>

        <View style={styles.quickStats}>
          <TouchableOpacity style={styles.statCard} onPress={() => router.push('/(main)/water-tracker')}>
            <Droplets size={20} color={Colors.primary} />
            <Text style={styles.statValue}>{waterIntake}/{waterTarget}</Text>
            <Text style={styles.statLabel}>Water</Text>
          </TouchableOpacity>
          <View style={styles.statCard}>
            <Flame size={20} color={Colors.warning} />
            <Text style={styles.statValue}>{caloriesConsumed}</Text>
            <Text style={styles.statLabel}>Calories</Text>
          </View>
        </View>

        <View style={styles.mealsSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Today's Meals</Text>
            <TouchableOpacity onPress={() => router.push('/(main)/food-log')}>
              <Text style={styles.seeAll}>
                View All <ChevronRight size={14} color={Colors.primaryContainer} />
              </Text>
            </TouchableOpacity>
          </View>
          <View style={styles.mealsList}>
            {recentMeals.map((meal, i) => (
              <MealCard key={i} {...meal} />
            ))}
          </View>
        </View>

        <View style={styles.insightCard}>
          <Text style={styles.insightTitle}>NutriAI Tip</Text>
          <Text style={styles.insightDesc}>
            You're 70% through your protein goal. Consider adding a protein-rich snack like Greek yogurt or cottage cheese to your evening.
          </Text>
        </View>
      </ScrollView>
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
    gap: 12,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    overflow: 'hidden',
    backgroundColor: Colors.surfaceContainer,
  },
  avatarImg: {
    width: '100%',
    height: '100%',
  },
  greeting: {
    ...Typography.h2,
    color: Colors.text,
  },
  date: {
    ...Typography.small,
    color: Colors.textSecondary,
    marginTop: 1,
  },
  notifBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContent: {
    paddingBottom: 40,
  },
  ringSection: {
    alignItems: 'center',
    paddingVertical: Spacing.lg,
  },
  remainingText: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginTop: Spacing.sm,
  },
  macroCard: {
    marginHorizontal: Spacing.containerMargin,
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.outlineVariant,
    padding: Spacing.md,
    marginBottom: Spacing.gutter,
  },
  macroHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm + 2,
  },
  macroTitle: {
    ...Typography.labelLg,
    color: Colors.text,
  },
  seeAll: {
    ...Typography.labelSm,
    color: Colors.primaryContainer,
  },
  quickStats: {
    flexDirection: 'row',
    gap: Spacing.gutter,
    marginHorizontal: Spacing.containerMargin,
    marginBottom: Spacing.gutter,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.outlineVariant,
    padding: Spacing.md,
    alignItems: 'center',
    gap: 4,
  },
  statValue: {
    ...Typography.h2,
    color: Colors.text,
  },
  statLabel: {
    ...Typography.labelSm,
    color: Colors.textSecondary,
  },
  mealsSection: {
    marginHorizontal: Spacing.containerMargin,
    marginBottom: Spacing.gutter,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  sectionTitle: {
    ...Typography.labelLg,
    color: Colors.text,
  },
  mealsList: {
    gap: 6,
  },
  insightCard: {
    marginHorizontal: Spacing.containerMargin,
    backgroundColor: Colors.tertiaryContainer + '20',
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.tertiaryContainer + '40',
    padding: Spacing.md,
  },
  insightTitle: {
    ...Typography.labelLg,
    color: Colors.tertiary,
    marginBottom: 4,
  },
  insightDesc: {
    ...Typography.body,
    color: Colors.onSurfaceVariant,
    lineHeight: 24,
  },
});
