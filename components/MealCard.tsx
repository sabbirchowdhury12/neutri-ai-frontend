import { View, Text, StyleSheet } from 'react-native';
import { Colors, Radius, Spacing, Typography } from '@/constants/theme';

type Props = {
  name: string;
  calories: number;
  protein?: number;
  carbs?: number;
  fat?: number;
  time?: string;
};

export function MealCard({ name, calories, protein, carbs, fat, time }: Props) {
  return (
    <View style={styles.card}>
      <View style={styles.left}>
        <Text style={styles.name}>{name}</Text>
        {time && <Text style={styles.time}>{time}</Text>}
        {protein && (
          <Text style={styles.macros}>
            P: {protein}g · C: {carbs}g · F: {fat}g
          </Text>
        )}
      </View>
      <Text style={styles.calories}>{calories} kcal</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: Radius.md,
    padding: Spacing.md,
  },
  left: {
    flex: 1,
    gap: 2,
  },
  name: {
    ...Typography.bodyBold,
    color: Colors.text,
  },
  time: {
    ...Typography.small,
    color: Colors.textMuted,
  },
  macros: {
    ...Typography.small,
    color: Colors.textSecondary,
  },
  calories: {
    ...Typography.bodyBold,
    color: Colors.primary,
  },
});
