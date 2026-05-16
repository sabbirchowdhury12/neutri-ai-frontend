import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { Colors, Typography } from '@/constants/theme';

type Props = {
  consumed: number;
  target: number;
  size?: number;
  strokeWidth?: number;
};

export function CalorieRing({ consumed, target, size = 200, strokeWidth = 14 }: Props) {
  const percentage = Math.min(consumed / target, 1);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = circumference * (1 - percentage);

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={Colors.surface}
          strokeWidth={strokeWidth}
          fill="none"
        />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={Colors.primary}
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={progress}
          strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </Svg>
      <View style={styles.center}>
        <Text style={styles.calories}>{consumed}</Text>
        <Text style={styles.label}>kcal</Text>
        <Text style={styles.target}>of {target} kcal</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  center: {
    position: 'absolute',
    alignItems: 'center',
  },
  calories: {
    ...Typography.h1,
    fontSize: 36,
    color: Colors.text,
  },
  label: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginTop: -4,
  },
  target: {
    ...Typography.small,
    color: Colors.textMuted,
    marginTop: 4,
  },
});
