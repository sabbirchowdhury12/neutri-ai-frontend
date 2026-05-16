import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { TrendingDown, TrendingUp, Scale, ArrowLeft, HelpCircle, ArrowRight } from 'lucide-react-native';
import { Colors, Typography, Spacing, Radius, shadow } from '@/constants/theme';

const goals = [
  { id: 'lose', label: 'Lose Weight', icon: TrendingDown, description: 'Burn fat and get leaner through a sustainable calorie deficit.' },
  { id: 'maintain', label: 'Maintain Weight', icon: Scale, description: 'Keep your current physique while optimizing your metabolic health.' },
  { id: 'gain', label: 'Gain Weight', icon: TrendingUp, description: 'Build muscle mass and strength with a healthy calorie surplus.' },
];

export default function GoalSelectionScreen() {
  const router = useRouter();
  const [selected, setSelected] = useState('lose');

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <ArrowLeft size={24} color={Colors.primary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>NutriAI</Text>
        </View>
        <View style={styles.helpBtn}>
          <HelpCircle size={24} color={Colors.onSurfaceVariant} />
        </View>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <View style={styles.titleSection}>
          <Text style={styles.title}>What is your goal?</Text>
          <Text style={styles.subtitle}>We will tailor your plan based on this.</Text>
        </View>

        <View style={styles.goalsList}>
          {goals.map((g) => {
            const isSelected = selected === g.id;
            const Icon = g.icon;
            return (
              <TouchableOpacity
                key={g.id}
                style={[styles.goalCard, isSelected && styles.goalCardSelected]}
                onPress={() => setSelected(g.id)}
                activeOpacity={0.8}
              >
                <View style={styles.goalContent}>
                  <View style={[styles.goalIcon, isSelected && styles.goalIconSelected]}>
                    <Icon size={28} color={isSelected ? Colors.primaryContainer : Colors.secondary} />
                  </View>
                  <View style={styles.goalText}>
                    <Text style={styles.goalLabel}>{g.label}</Text>
                    <Text style={styles.goalDesc}>{g.description}</Text>
                  </View>
                </View>
                {isSelected && (
                  <View style={styles.checkCircle}>
                    <Text style={styles.checkMark}>✓</Text>
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.foodImage}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80' }}
            style={styles.foodImg}
            resizeMode="cover"
          />
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.nextBtn}
          onPress={() => router.push('/(onboarding)/body-info')}
          activeOpacity={0.8}
        >
          <Text style={styles.nextText}>Next</Text>
          <ArrowRight size={20} color={Colors.onPrimaryContainer} />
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
    backgroundColor: Colors.background,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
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
  helpBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.surfaceContainer,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.containerMargin,
    paddingBottom: 100,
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
  goalsList: {
    gap: Spacing.stackMd,
    marginBottom: Spacing.stackLg,
  },
  goalCard: {
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: Radius.xl,
    borderWidth: 1,
    borderColor: Colors.outlineVariant,
    padding: Spacing.md,
    ...shadow.card,
    position: 'relative',
  },
  goalCardSelected: {
    borderWidth: 2,
    borderColor: Colors.primaryContainer,
  },
  goalContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.md,
  },
  goalIcon: {
    width: 48,
    height: 48,
    borderRadius: Radius.md,
    backgroundColor: Colors.surfaceContainer,
    justifyContent: 'center',
    alignItems: 'center',
  },
  goalIconSelected: {
    backgroundColor: Colors.primaryContainer + '1A',
  },
  goalText: {
    flex: 1,
    paddingRight: 24,
  },
  goalLabel: {
    ...Typography.h2,
    color: Colors.onSurface,
    marginBottom: 4,
  },
  goalDesc: {
    ...Typography.body,
    color: Colors.onSurfaceVariant,
    lineHeight: 24,
  },
  checkCircle: {
    position: 'absolute',
    top: 16,
    right: 16,
  },
  checkMark: {
    fontSize: 20,
    color: Colors.primaryContainer,
    fontWeight: '700',
  },
  foodImage: {
    height: 120,
    borderRadius: Radius.lg,
    overflow: 'hidden',
    backgroundColor: Colors.surfaceContainer,
  },
  foodImg: {
    width: '100%',
    height: '100%',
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
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    ...shadow.card,
  },
  nextText: {
    ...Typography.labelLg,
    color: Colors.onPrimaryContainer,
  },
});
