import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SectionList } from 'react-native';
import { useRouter } from 'expo-router';
import { Plus, Camera, ChevronRight, Utensils } from 'lucide-react-native';
import { Colors, Typography, Spacing, Radius, shadow } from '@/constants/theme';
import { NutriCard } from '@/components/NutriCard';

type FoodItem = {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  serving: string;
};

type MealSection = {
  title: string;
  icon: string;
  data: FoodItem[];
};

const todayDate = new Date().toLocaleDateString('en-US', {
  weekday: 'long',
  month: 'long',
  day: 'numeric',
});

const DEMO_MEALS: MealSection[] = [
  {
    title: 'Breakfast',
    icon: '🌅',
    data: [
      { id: 'b1', name: 'Oatmeal with Berries', calories: 320, protein: 12, carbs: 52, fat: 6, serving: '1 bowl' },
      { id: 'b2', name: 'Scrambled Eggs', calories: 210, protein: 18, carbs: 2, fat: 14, serving: '2 eggs' },
    ],
  },
  {
    title: 'Lunch',
    icon: '☀️',
    data: [
      { id: 'l1', name: 'Grilled Chicken Salad', calories: 420, protein: 38, carbs: 12, fat: 22, serving: '1 plate' },
      { id: 'l2', name: 'Quinoa', calories: 220, protein: 8, carbs: 39, fat: 4, serving: '1 cup' },
    ],
  },
  {
    title: 'Dinner',
    icon: '🌙',
    data: [
      { id: 'd1', name: 'Salmon with Vegetables', calories: 510, protein: 42, carbs: 18, fat: 28, serving: '1 fillet' },
    ],
  },
  {
    title: 'Snacks',
    icon: '🍿',
    data: [
      { id: 's1', name: 'Greek Yogurt', calories: 140, protein: 20, carbs: 8, fat: 2, serving: '1 cup' },
      { id: 's2', name: 'Almonds', calories: 165, protein: 6, carbs: 6, fat: 14, serving: '1 oz' },
    ],
  },
];

export default function FoodLogScreen() {
  const router = useRouter();
  const [meals] = useState<MealSection[]>(DEMO_MEALS);

  const totalCalories = meals.reduce(
    (sum, section) => sum + section.data.reduce((s, f) => s + f.calories, 0),
    0
  );
  const totalProtein = meals.reduce(
    (sum, section) => sum + section.data.reduce((s, f) => s + f.protein, 0),
    0
  );
  const totalCarbs = meals.reduce(
    (sum, section) => sum + section.data.reduce((s, f) => s + f.carbs, 0),
    0
  );
  const totalFat = meals.reduce(
    (sum, section) => sum + section.data.reduce((s, f) => s + f.fat, 0),
    0
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Food Log</Text>
          <Text style={styles.headerDate}>{todayDate}</Text>
        </View>
        <TouchableOpacity style={styles.scanBtn} onPress={() => router.push('/(main)/scan')}>
          <Camera size={22} color={Colors.onPrimaryContainer} />
        </TouchableOpacity>
      </View>

      <View style={styles.summaryCard}>
        <View style={styles.summaryRow}>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryValue}>{totalCalories}</Text>
            <Text style={styles.summaryLabel}>Calories</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryItem}>
            <Text style={styles.summaryValue}>{totalProtein}g</Text>
            <Text style={styles.summaryLabel}>Protein</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryItem}>
            <Text style={styles.summaryValue}>{totalCarbs}g</Text>
            <Text style={styles.summaryLabel}>Carbs</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryItem}>
            <Text style={styles.summaryValue}>{totalFat}g</Text>
            <Text style={styles.summaryLabel}>Fat</Text>
          </View>
        </View>
      </View>

      <SectionList
        sections={meals}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderSectionHeader={({ section: { title, icon } }) => (
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionIcon}>{icon}</Text>
            <Text style={styles.sectionTitle}>{title}</Text>
          </View>
        )}
        renderItem={({ item }) => (
          <NutriCard style={styles.foodCard}>
            <View style={styles.foodRow}>
              <View style={styles.foodInfo}>
                <Text style={styles.foodName}>{item.name}</Text>
                <Text style={styles.foodServing}>{item.serving}</Text>
                <Text style={styles.foodMacros}>
                  P: {item.protein}g · C: {item.carbs}g · F: {item.fat}g
                </Text>
              </View>
              <Text style={styles.foodCalories}>{item.calories}</Text>
            </View>
          </NutriCard>
        )}
        renderSectionFooter={({ section }) => {
          const sectionCals = section.data.reduce((s, f) => s + f.calories, 0);
          return (
            <View style={styles.sectionFooter}>
              <Text style={styles.sectionTotal}>{sectionCals} kcal</Text>
            </View>
          );
        }}
        ListEmptyComponent={
          <View style={styles.emptyWrap}>
            <Utensils size={48} color={Colors.outlineVariant} />
            <Text style={styles.emptyTitle}>No meals logged</Text>
            <Text style={styles.emptyDesc}>Tap + to add your first meal today</Text>
          </View>
        }
      />

      <TouchableOpacity
        style={styles.fab}
        onPress={() => router.push('/(main)/add-food')}
        activeOpacity={0.8}
      >
        <Plus size={26} color={Colors.onPrimaryContainer} />
      </TouchableOpacity>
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
  headerTitle: {
    ...Typography.h1Mobile,
    color: Colors.text,
  },
  headerDate: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  scanBtn: {
    width: 44,
    height: 44,
    borderRadius: Radius.lg,
    backgroundColor: Colors.primaryContainer,
    justifyContent: 'center',
    alignItems: 'center',
  },
  summaryCard: {
    marginHorizontal: Spacing.containerMargin,
    marginBottom: Spacing.stackMd,
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.outlineVariant,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  summaryItem: {
    flex: 1,
    alignItems: 'center',
  },
  summaryDivider: {
    width: 1,
    height: 32,
    backgroundColor: Colors.outlineVariant,
  },
  summaryValue: {
    ...Typography.h2,
    color: Colors.primary,
  },
  summaryLabel: {
    ...Typography.labelSm,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  listContent: {
    paddingHorizontal: Spacing.containerMargin,
    paddingBottom: 100,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginTop: Spacing.stackSm,
    marginBottom: Spacing.sm,
  },
  sectionIcon: {
    fontSize: 18,
  },
  sectionTitle: {
    ...Typography.labelLg,
    color: Colors.text,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  foodCard: {
    marginBottom: 6,
  },
  foodRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  foodInfo: {
    flex: 1,
    gap: 2,
  },
  foodName: {
    ...Typography.bodyBold,
    color: Colors.text,
  },
  foodServing: {
    ...Typography.small,
    color: Colors.textMuted,
  },
  foodMacros: {
    ...Typography.small,
    color: Colors.textSecondary,
  },
  foodCalories: {
    ...Typography.bodyBold,
    color: Colors.primary,
  },
  sectionFooter: {
    alignItems: 'flex-end',
    paddingRight: Spacing.xs,
    marginBottom: Spacing.sm,
    marginTop: -2,
  },
  sectionTotal: {
    ...Typography.small,
    color: Colors.textMuted,
  },
  emptyWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
    gap: Spacing.sm,
  },
  emptyTitle: {
    ...Typography.h2,
    color: Colors.text,
  },
  emptyDesc: {
    ...Typography.body,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: Spacing.containerMargin,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.primaryContainer,
    justifyContent: 'center',
    alignItems: 'center',
    ...shadow.card,
  },
});
