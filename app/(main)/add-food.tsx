import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import { Search, Camera, ChevronRight, Check, X } from 'lucide-react-native';
import { Colors, Typography, Spacing, Radius, shadow } from '@/constants/theme';
import { NutriCard } from '@/components/NutriCard';
import { NutriButton } from '@/components/NutriButton';

type FoodItem = {
  id: string;
  name: string;
  serving: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
};

const RECENT_FOODS: FoodItem[] = [
  { id: '1', name: 'Oatmeal', serving: '1 cup (250g)', calories: 320, protein: 12, carbs: 52, fat: 6 },
  { id: '2', name: 'Grilled Chicken Breast', serving: '1 fillet (150g)', calories: 250, protein: 42, carbs: 0, fat: 8 },
  { id: '3', name: 'Brown Rice', serving: '1 cup (180g)', calories: 210, protein: 5, carbs: 45, fat: 2 },
  { id: '4', name: 'Banana', serving: '1 medium (120g)', calories: 105, protein: 1, carbs: 27, fat: 0 },
  { id: '5', name: 'Greek Yogurt', serving: '1 cup (200g)', calories: 140, protein: 20, carbs: 8, fat: 2 },
  { id: '6', name: 'Salmon Fillet', serving: '1 fillet (170g)', calories: 360, protein: 38, carbs: 0, fat: 22 },
  { id: '7', name: 'Eggs (Scrambled)', serving: '2 eggs', calories: 210, protein: 18, carbs: 2, fat: 14 },
  { id: '8', name: 'Avocado', serving: '1/2 medium', calories: 160, protein: 2, carbs: 9, fat: 15 },
  { id: '9', name: 'Sweet Potato', serving: '1 medium (150g)', calories: 130, protein: 3, carbs: 30, fat: 0 },
  { id: '10', name: 'Almonds', serving: '1 oz (28g)', calories: 165, protein: 6, carbs: 6, fat: 14 },
];

function SearchBar({ value, onChangeText }: { value: string; onChangeText: (t: string) => void }) {
  return (
    <View style={sbar.container}>
      <Search size={20} color={Colors.textMuted} />
      <TextInput
        style={sbar.input}
        placeholder="Search foods..."
        placeholderTextColor={Colors.textMuted}
        value={value}
        onChangeText={onChangeText}
        autoCapitalize="none"
        autoCorrect={false}
      />
      {value.length > 0 && (
        <TouchableOpacity onPress={() => onChangeText('')}>
          <X size={18} color={Colors.textMuted} />
        </TouchableOpacity>
      )}
    </View>
  );
}

const sbar = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.outlineVariant,
    paddingHorizontal: Spacing.md,
    height: 48,
    gap: 10,
  },
  input: {
    flex: 1,
    ...Typography.body,
    color: Colors.text,
    height: '100%',
  },
});

export default function AddFoodScreen() {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<FoodItem | null>(null);

  const filtered = search
    ? RECENT_FOODS.filter((f) => f.name.toLowerCase().includes(search.toLowerCase()))
    : RECENT_FOODS;

  const handleAdd = () => {
    router.back();
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <X size={24} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Add Food</Text>
        <TouchableOpacity onPress={() => router.push('/(main)/scan')} style={styles.scanBtn}>
          <Camera size={22} color={Colors.onPrimaryContainer} />
        </TouchableOpacity>
      </View>

      <View style={styles.searchWrap}>
        <SearchBar value={search} onChangeText={setSearch} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.sectionLabel}>
          {search ? 'Search Results' : 'Recent Foods'}
        </Text>

        {filtered.map((food) => {
          const isSelected = selected?.id === food.id;
          return (
            <TouchableOpacity
              key={food.id}
              onPress={() => setSelected(isSelected ? null : food)}
              activeOpacity={0.7}
            >
              <NutriCard style={[styles.foodItem, isSelected && styles.foodItemSelected]}>
                <View style={styles.foodRow}>
                  <View style={styles.foodInfo}>
                    <Text style={styles.foodName}>{food.name}</Text>
                    <Text style={styles.foodServing}>{food.serving}</Text>
                    <Text style={styles.foodMacros}>
                      P: {food.protein}g · C: {food.carbs}g · F: {food.fat}g
                    </Text>
                  </View>
                  <View style={styles.foodRight}>
                    <Text style={styles.foodCalories}>{food.calories}</Text>
                    <Text style={styles.foodCalLabel}>kcal</Text>
                  </View>
                </View>
                {isSelected && (
                  <View style={styles.selectedBadge}>
                    <Check size={16} color={Colors.onPrimaryContainer} />
                  </View>
                )}
              </NutriCard>
            </TouchableOpacity>
          );
        })}

        {selected && (
          <View style={styles.addSection}>
            <NutriButton title={`Log ${selected.name}`} onPress={handleAdd} />
          </View>
        )}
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
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.containerMargin,
    paddingTop: 56,
    paddingBottom: Spacing.stackSm,
  },
  backBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: -8,
  },
  headerTitle: {
    ...Typography.h1Mobile,
    color: Colors.text,
    flex: 1,
    textAlign: 'center',
  },
  scanBtn: {
    width: 44,
    height: 44,
    borderRadius: Radius.lg,
    backgroundColor: Colors.primaryContainer,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchWrap: {
    paddingHorizontal: Spacing.containerMargin,
    marginBottom: Spacing.stackMd,
  },
  scrollContent: {
    paddingHorizontal: Spacing.containerMargin,
    paddingBottom: 40,
  },
  sectionLabel: {
    ...Typography.labelLg,
    color: Colors.textSecondary,
    marginBottom: Spacing.sm,
  },
  foodItem: {
    marginBottom: 8,
    position: 'relative',
    overflow: 'visible',
  },
  foodItemSelected: {
    borderWidth: 2,
    borderColor: Colors.primaryContainer,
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
  foodRight: {
    alignItems: 'flex-end',
  },
  foodCalories: {
    ...Typography.h2,
    color: Colors.primary,
  },
  foodCalLabel: {
    ...Typography.small,
    color: Colors.textMuted,
  },
  selectedBadge: {
    position: 'absolute',
    top: -8,
    right: -8,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.primaryContainer,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addSection: {
    marginTop: Spacing.sm,
    marginBottom: Spacing.xl,
  },
});
