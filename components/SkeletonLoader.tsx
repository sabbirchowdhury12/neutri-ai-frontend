import { View, StyleSheet } from 'react-native';
import { Colors, Radius } from '@/constants/theme';

type Props = {
  width?: number | string;
  height?: number;
  borderRadius?: number;
  style?: any;
};

export function SkeletonLoader({ width = '100%', height = 20, borderRadius = Radius.sm, style }: Props) {
  return (
    <View
      style={[
        styles.skeleton,
        {
          width: width as any,
          height,
          borderRadius,
        },
        style,
      ]}
    />
  );
}

export function MealSkeleton() {
  return (
    <View style={styles.mealSkeleton}>
      <View style={styles.mealSkeletonLeft}>
        <SkeletonLoader width={140} height={16} />
        <SkeletonLoader width={100} height={12} style={{ marginTop: 4 }} />
      </View>
      <SkeletonLoader width={60} height={16} />
    </View>
  );
}

const styles = StyleSheet.create({
  skeleton: {
    backgroundColor: Colors.surfaceContainerHighest,
  },
  mealSkeleton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: Radius.md,
    padding: 16,
  },
  mealSkeletonLeft: {
    gap: 4,
  },
});
