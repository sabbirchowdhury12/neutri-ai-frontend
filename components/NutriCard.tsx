import { View, StyleSheet, type ViewProps } from 'react-native';
import { Colors, Radius, Spacing } from '@/constants/theme';

type Props = ViewProps & {
  padded?: boolean;
};

export function NutriCard({ style, padded = true, children, ...props }: Props) {
  return (
    <View style={[styles.card, padded && styles.padded, style]} {...props}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    overflow: 'hidden',
  },
  padded: {
    padding: Spacing.md,
  },
});
