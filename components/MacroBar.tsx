import { View, Text, StyleSheet } from 'react-native';
import { Colors, Radius, Spacing, Typography } from '@/constants/theme';

type Macro = {
  label: string;
  current: number;
  target: number;
  color: string;
};

type Props = {
  macros: Macro[];
};

export function MacroBar({ macros }: Props) {
  return (
    <View style={styles.container}>
      {macros.map((macro) => {
        const pct = Math.min(macro.current / macro.target, 1);
        return (
          <View key={macro.label} style={styles.macro}>
            <View style={styles.header}>
              <Text style={styles.label}>{macro.label}</Text>
              <Text style={styles.value}>
                {macro.current}g / {macro.target}g
              </Text>
            </View>
            <View style={styles.track}>
              <View style={[styles.fill, { width: `${pct * 100}%`, backgroundColor: macro.color }]} />
            </View>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.sm + 2,
  },
  macro: {
    gap: 4,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  label: {
    ...Typography.caption,
    fontWeight: '500',
    color: Colors.text,
  },
  value: {
    ...Typography.small,
    color: Colors.textSecondary,
  },
  track: {
    height: 8,
    backgroundColor: Colors.surfaceContainerHighest,
    borderRadius: Radius.full,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: Radius.full,
  },
});
