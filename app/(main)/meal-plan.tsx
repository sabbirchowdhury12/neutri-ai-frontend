import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { Bell, RefreshCw, ChevronRight, Flame, Sparkles } from 'lucide-react-native';
import { Colors, Typography, Spacing, Radius, shadow } from '@/constants/theme';

const WEEK = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const DATES = ['12', '13', '14', '15', '16', '17', '18'];
const CURRENT_DAY = 2;

const MEALS = [
  { type: 'Breakfast', name: 'Berry Greek Yogurt Bowl', kcal: 320, image: 'https://images.unsplash.com/photo-1511690656952-34342bb7c2f1?w=200&q=80', tag: 'High Protein', tagColor: Colors.tertiary + '20', tagTextColor: Colors.tertiary },
  { type: 'Lunch', name: 'Mediterranean Quinoa Salad', kcal: 450, image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=200&q=80', tag: 'Plant Based', tagColor: Colors.primaryContainer + '20', tagTextColor: Colors.primary },
  { type: 'Dinner', name: 'Grilled Salmon & Asparagus', kcal: 580, image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=200&q=80', tag: 'Keto Friendly', tagColor: Colors.secondaryContainer + '40', tagTextColor: Colors.secondary },
  { type: 'Snack', name: 'Add Snack', kcal: null, image: null, tag: null, tagColor: null, tagTextColor: null },
];

export default function MealPlanScreen() {
  const [selectedDay, setSelectedDay] = useState(CURRENT_DAY);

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
        <View style={styles.topSection}>
          <View>
            <Text style={styles.pageTitle}>Weekly Meal Plan</Text>
            <Text style={styles.pageSubtitle}>Personalized for weight maintenance</Text>
          </View>
          <TouchableOpacity style={styles.generateBtn}>
            <RefreshCw size={18} color={Colors.onPrimaryContainer} />
            <Text style={styles.generateText}>Generate New Plan</Text>
          </TouchableOpacity>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.weekScroll}>
          {WEEK.map((day, i) => (
            <TouchableOpacity
              key={day}
              style={[styles.dayCard, selectedDay === i && styles.dayCardActive]}
              onPress={() => setSelectedDay(i)}
            >
              <Text style={[styles.dayName, selectedDay === i && styles.dayTextActive]}>{day}</Text>
              <Text style={[styles.dayDate, selectedDay === i && styles.dayTextActive]}>{DATES[i]}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.nutritionChips}>
          <View style={styles.nutritionChip}>
            <Flame size={16} color={Colors.primary} />
            <Text style={styles.nutritionChipText}>Daily: <Text style={{ color: Colors.text }}>1,850 kcal</Text></Text>
          </View>
          <View style={styles.nutritionChip}>
            <Sparkles size={16} color={Colors.secondary} />
            <Text style={styles.nutritionChipText}>Protein: <Text style={{ color: Colors.text }}>120g</Text></Text>
          </View>
        </View>

        <View style={styles.mealsList}>
          {MEALS.map((meal, i) => (
            <TouchableOpacity key={i} style={[styles.mealCard, !meal.image && styles.mealCardDashed]} activeOpacity={0.7}>
              <View style={styles.mealImageWrap}>
                {meal.image ? (
                  <Image source={{ uri: meal.image }} style={styles.mealImage} />
                ) : (
                  <View style={styles.mealImagePlaceholder}>
                    <Text style={styles.plusIcon}>+</Text>
                  </View>
                )}
              </View>
              <View style={styles.mealInfo}>
                <View style={styles.mealTypeRow}>
                  <Text style={styles.mealType}>{meal.type}</Text>
                  <ChevronRight size={18} color={Colors.onSurfaceVariant} />
                </View>
                <Text style={styles.mealName}>{meal.name}</Text>
                <View style={styles.mealBottom}>
                  {meal.kcal && <Text style={styles.mealKcal}>{meal.kcal} kcal</Text>}
                  {meal.tag && (
                    <View style={[styles.mealTag, { backgroundColor: meal.tagColor }]}>
                      <Text style={[styles.mealTagText, { color: meal.tagTextColor }]}>{meal.tag}</Text>
                    </View>
                  )}
                </View>
              </View>
            </TouchableOpacity>
          ))}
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
  topSection: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginHorizontal: Spacing.containerMargin, marginBottom: Spacing.lg },
  pageTitle: { ...Typography.h2, color: Colors.text },
  pageSubtitle: { ...Typography.labelSm, color: Colors.onSurfaceVariant, marginTop: 2 },
  generateBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: Colors.primaryContainer, borderRadius: Radius.md, paddingHorizontal: Spacing.md, paddingVertical: 10,
  },
  generateText: { ...Typography.labelLg, color: Colors.onPrimaryContainer },
  weekScroll: { paddingHorizontal: Spacing.containerMargin, gap: 8, marginBottom: Spacing.lg },
  dayCard: {
    alignItems: 'center', paddingVertical: 12, paddingHorizontal: 16, borderRadius: Radius.lg,
    backgroundColor: Colors.surfaceContainerLowest, borderWidth: 1, borderColor: Colors.outlineVariant + '40',
    minWidth: 56,
  },
  dayCardActive: { backgroundColor: Colors.primaryContainer, borderColor: Colors.primaryContainer },
  dayName: { ...Typography.labelSm, color: Colors.onSurfaceVariant },
  dayDate: { ...Typography.h2, color: Colors.text, marginTop: 2 },
  dayTextActive: { color: Colors.onPrimaryContainer },
  nutritionChips: { flexDirection: 'row', gap: Spacing.md, marginHorizontal: Spacing.containerMargin, marginBottom: Spacing.lg },
  nutritionChip: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: Colors.primary + '08', borderWidth: 1, borderColor: Colors.primary + '15',
    borderRadius: Radius.full, paddingHorizontal: Spacing.md, paddingVertical: Spacing.sm,
  },
  nutritionChipText: { ...Typography.labelLg, color: Colors.onSurfaceVariant },
  mealsList: { marginHorizontal: Spacing.containerMargin, gap: Spacing.md },
  mealCard: {
    flexDirection: 'row', gap: Spacing.md, backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: Radius.lg, padding: Spacing.md, borderWidth: 1, borderColor: Colors.outlineVariant + '30',
  },
  mealCardDashed: { borderStyle: 'dashed', backgroundColor: Colors.surfaceContainerLowest + '80' },
  mealImageWrap: { width: 88, height: 88, borderRadius: Radius.md, overflow: 'hidden' },
  mealImage: { width: '100%', height: '100%' },
  mealImagePlaceholder: { width: '100%', height: '100%', backgroundColor: Colors.surfaceContainerLow, justifyContent: 'center', alignItems: 'center' },
  plusIcon: { fontSize: 28, color: Colors.onSurfaceVariant + '60' },
  mealInfo: { flex: 1, justifyContent: 'space-between', paddingVertical: 2 },
  mealTypeRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  mealType: { ...Typography.labelSm, color: Colors.primary, textTransform: 'uppercase', letterSpacing: 0.5 },
  mealName: { ...Typography.h2, color: Colors.text, marginTop: 2 },
  mealBottom: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  mealKcal: { ...Typography.labelLg, color: Colors.onSurfaceVariant },
  mealTag: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  mealTagText: { fontSize: 10, fontWeight: '700', textTransform: 'uppercase' },
});
