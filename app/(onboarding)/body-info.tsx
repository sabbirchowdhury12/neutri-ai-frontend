import { View, Text, TextInput, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ArrowLeft, Verified } from 'lucide-react-native';
import { Colors, Typography, Spacing, Radius } from '@/constants/theme';

export default function BodyInfoScreen() {
  const router = useRouter();
  const [age, setAge] = useState('');
  const [height, setHeight] = useState('');
  const [currentWeight, setCurrentWeight] = useState('');
  const [targetWeight, setTargetWeight] = useState('');

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <ArrowLeft size={24} color={Colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>NutriAI</Text>
        <View style={styles.backBtn} />
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <View style={styles.progressBar}>
          <View style={styles.progressFill} />
        </View>

        <View style={styles.titleSection}>
          <Text style={styles.title}>Tell us about yourself</Text>
          <Text style={styles.subtitle}>Help us calculate your calorie needs.</Text>
        </View>

        <View style={styles.grid}>
          <View style={styles.card}>
            <View style={styles.field}>
              <Text style={styles.label}>Age</Text>
              <View style={styles.inputWrap}>
                <TextInput
                  style={styles.input}
                  placeholder="25"
                  placeholderTextColor={Colors.outlineVariant}
                  value={age}
                  onChangeText={setAge}
                  keyboardType="numeric"
                />
                <Text style={styles.unit}>years</Text>
              </View>
            </View>
            <View style={styles.field}>
              <Text style={styles.label}>Height</Text>
              <View style={styles.inputWrap}>
                <TextInput
                  style={styles.input}
                  placeholder="175"
                  placeholderTextColor={Colors.outlineVariant}
                  value={height}
                  onChangeText={setHeight}
                  keyboardType="numeric"
                />
                <Text style={styles.unit}>cm</Text>
              </View>
            </View>
          </View>

          <View style={styles.card}>
            <View style={styles.field}>
              <Text style={styles.label}>Current Weight</Text>
              <View style={styles.inputWrap}>
                <TextInput
                  style={styles.input}
                  placeholder="70"
                  placeholderTextColor={Colors.outlineVariant}
                  value={currentWeight}
                  onChangeText={setCurrentWeight}
                  keyboardType="numeric"
                />
                <Text style={styles.unit}>kg</Text>
              </View>
            </View>
            <View style={styles.field}>
              <Text style={styles.label}>Target Weight</Text>
              <View style={styles.inputWrap}>
                <TextInput
                  style={styles.input}
                  placeholder="65"
                  placeholderTextColor={Colors.outlineVariant}
                  value={targetWeight}
                  onChangeText={setTargetWeight}
                  keyboardType="numeric"
                />
                <Text style={styles.unit}>kg</Text>
              </View>
            </View>
          </View>

          <View style={styles.visualCard}>
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80' }}
              style={styles.visualImg}
              resizeMode="cover"
            />
            <View style={styles.visualOverlay} />
            <View style={styles.visualContent}>
              <View style={styles.visualRow}>
                <Verified size={16} color={Colors.primary} />
                <Text style={styles.visualTitle}>Precision Algorithms</Text>
              </View>
              <Text style={styles.visualDesc}>
                We use the Mifflin-St Jeor formula for basal metabolic rate calculation.
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.nextBtn}
          onPress={() => router.push('/(onboarding)/activity-level')}
          activeOpacity={0.8}
        >
          <Text style={styles.nextText}>Next</Text>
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
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    ...Typography.h1Mobile,
    color: Colors.primary,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.containerMargin,
    paddingBottom: 100,
  },
  progressBar: {
    width: '100%',
    height: 6,
    backgroundColor: Colors.surfaceContainerHigh,
    borderRadius: 3,
    marginTop: Spacing.stackMd,
    marginBottom: Spacing.stackLg,
    overflow: 'hidden',
  },
  progressFill: {
    width: '66%',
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
    marginBottom: Spacing.stackSm,
  },
  subtitle: {
    ...Typography.body,
    color: Colors.onSurfaceVariant,
  },
  grid: {
    gap: Spacing.gutter,
  },
  card: {
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: Radius.xl,
    borderWidth: 1,
    borderColor: Colors.outlineVariant + '4D',
    padding: Spacing.gutter,
    gap: Spacing.stackMd,
  },
  field: {
    gap: 6,
  },
  label: {
    ...Typography.labelLg,
    color: Colors.onSurfaceVariant,
  },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surfaceContainerLow,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    height: 52,
  },
  input: {
    flex: 1,
    ...Typography.body,
    color: Colors.onSurface,
  },
  unit: {
    ...Typography.labelSm,
    color: Colors.onSurfaceVariant,
    marginLeft: 8,
  },
  visualCard: {
    height: 120,
    borderRadius: Radius.lg,
    overflow: 'hidden',
    position: 'relative',
  },
  visualImg: {
    width: '100%',
    height: '100%',
    opacity: 0.4,
  },
  visualOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: Colors.background,
    opacity: 0.3,
  },
  visualContent: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: Spacing.md,
    gap: 4,
  },
  visualRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  visualTitle: {
    ...Typography.labelLg,
    color: Colors.primary,
  },
  visualDesc: {
    ...Typography.labelSm,
    color: Colors.onSurfaceVariant,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: Spacing.containerMargin,
    paddingVertical: Spacing.stackMd,
    backgroundColor: 'rgba(249,249,250,0.85)',
  },
  nextBtn: {
    width: '100%',
    height: 52,
    backgroundColor: Colors.primaryContainer,
    borderRadius: Radius.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  nextText: {
    ...Typography.labelLg,
    color: Colors.onPrimaryContainer,
  },
});
