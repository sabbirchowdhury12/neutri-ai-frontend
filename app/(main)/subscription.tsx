import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { X, CheckCircle, XCircle, Sparkles, Star, Shield, Verified, Cloud, ChevronRight } from 'lucide-react-native';
import { Colors, Typography, Spacing, Radius, shadow } from '@/constants/theme';

const FREE_FEATURES = [
  { text: 'Basic Calorie Tracking', included: true },
  { text: 'Standard Food Database', included: true },
  { text: 'AI Meal Scanning', included: false },
  { text: 'Personalized Weekly Plans', included: false },
];

const PRO_FEATURES = [
  { text: 'AI Meal Scanning', included: true },
  { text: 'Unlimited AI Coaching', included: true },
  { text: 'Personalized Weekly Plans', included: true },
  { text: 'Advanced Analytics & Exports', included: true },
  { text: 'Ad-Free Experience', included: true },
];

export default function SubscriptionScreen() {
  const router = useRouter();
  const [plan, setPlan] = useState<'monthly' | 'yearly'>('monthly');

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={() => router.back()} style={styles.closeBtn}>
            <X size={24} color={Colors.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>VitalTrack</Text>
        </View>
        <View style={styles.avatar}>
          <Image source={{ uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80' }} style={styles.avatarImg} />
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.heroSection}>
          <View style={styles.proBadge}>
            <Sparkles size={16} color={Colors.onPrimaryContainer} />
            <Text style={styles.proBadgeText}>NutriAI Pro</Text>
          </View>
          <Text style={styles.heroTitle}>Unlock Your Full Potential</Text>
          <Text style={styles.heroSubtext}>
            Join thousands of users who reached their goals 3x faster with our advanced AI nutrition suite.
          </Text>
        </View>

        <View style={styles.toggleRow}>
          <View style={styles.toggleGroup}>
            <TouchableOpacity
              style={[styles.toggleBtn, plan === 'monthly' && styles.toggleActive]}
              onPress={() => setPlan('monthly')}
            >
              <Text style={[styles.toggleText, plan === 'monthly' && styles.toggleTextActive]}>Monthly</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.toggleBtn, plan === 'yearly' && styles.toggleActive]}
              onPress={() => setPlan('yearly')}
            >
              <Text style={[styles.toggleText, plan === 'yearly' && styles.toggleTextActive]}>Yearly</Text>
              <View style={styles.saveBadge}><Text style={styles.saveText}>Save 25%</Text></View>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.plansRow}>
          <View style={styles.planCard}>
            <Text style={styles.planName}>Starter</Text>
            <View style={styles.planPrice}>
              <Text style={styles.planPriceValue}>$0</Text>
              <Text style={styles.planPricePeriod}>/month</Text>
            </View>
            <Text style={styles.planDesc}>Perfect for beginners just starting their journey.</Text>
            <View style={styles.featureList}>
              {FREE_FEATURES.map((f, i) => (
                <View key={i} style={styles.featureRow}>
                  {f.included ? (
                    <CheckCircle size={18} color={Colors.primary} />
                  ) : (
                    <XCircle size={18} color={Colors.outlineVariant} />
                  )}
                  <Text style={[styles.featureText, !f.included && styles.featureDisabled]}>{f.text}</Text>
                </View>
              ))}
            </View>
            <TouchableOpacity style={styles.currentPlanBtn}>
              <Text style={styles.currentPlanText}>Current Plan</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.planCardPro}>
            <View style={styles.recommendedBadge}>
              <Text style={styles.recommendedText}>RECOMMENDED</Text>
            </View>
            <View style={styles.planNameRow}>
              <Sparkles size={20} color={Colors.primary} />
              <Text style={styles.planNamePro}>NutriAI Pro</Text>
            </View>
            <View style={styles.planPrice}>
              <Text style={styles.planPriceValue}>$9.99</Text>
              <Text style={styles.planPricePeriod}>/month</Text>
            </View>
            <Text style={styles.planDesc}>Complete suite for advanced health optimization.</Text>
            <View style={styles.featureList}>
              {PRO_FEATURES.map((f, i) => (
                <View key={i} style={styles.featureRow}>
                  <CheckCircle size={18} color={Colors.primary} />
                  <Text style={styles.featureText}>{f.text}</Text>
                </View>
              ))}
            </View>
            <TouchableOpacity style={styles.trialBtn}>
              <Text style={styles.trialText}>Start 7-Day Free Trial</Text>
            </TouchableOpacity>
            <Text style={styles.trialFineprint}>Then $9.99/mo. Cancel anytime.</Text>
          </View>
        </View>

        <View style={styles.trustRow}>
          <View style={styles.trustItem}>
            <Shield size={16} color={Colors.outline} />
            <Text style={styles.trustText}>Secure Payment</Text>
          </View>
          <View style={styles.trustItem}>
            <Verified size={16} color={Colors.outline} />
            <Text style={styles.trustText}>Privacy Guaranteed</Text>
          </View>
          <View style={styles.trustItem}>
            <Cloud size={16} color={Colors.outline} />
            <Text style={styles.trustText}>Cloud Sync</Text>
          </View>
        </View>

        <View style={styles.testimonialCard}>
          <View style={styles.testimonialAvatar}>
            <Image source={{ uri: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80' }} style={styles.testimonialImg} />
          </View>
          <View style={styles.testimonialStars}>
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} size={16} color={Colors.primary} />
            ))}
          </View>
          <Text style={styles.testimonialText}>
            "The AI meal scanning in NutriAI Pro is a game changer. I've lost 15lbs since I stopped manually entering every single ingredient."
          </Text>
          <Text style={styles.testimonialAuthor}>— Sarah Jenkins, Pro Member</Text>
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
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  closeBtn: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center', marginLeft: -8 },
  headerTitle: { ...Typography.h1Mobile, color: Colors.primary },
  avatar: { width: 40, height: 40, borderRadius: 20, overflow: 'hidden' },
  avatarImg: { width: '100%', height: '100%' },
  scrollContent: { paddingBottom: 40 },
  heroSection: { alignItems: 'center', paddingHorizontal: Spacing.containerMargin, marginTop: Spacing.lg, marginBottom: Spacing.lg },
  proBadge: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: Colors.primaryContainer + '20', borderRadius: Radius.full, paddingHorizontal: Spacing.md, paddingVertical: 4, marginBottom: Spacing.sm },
  proBadgeText: { ...Typography.labelLg, color: Colors.onPrimaryContainer },
  heroTitle: { ...Typography.display, color: Colors.text, textAlign: 'center', fontSize: 32, marginBottom: Spacing.sm },
  heroSubtext: { ...Typography.bodyLg, color: Colors.onSurfaceVariant, textAlign: 'center', lineHeight: 26 },
  toggleRow: { alignItems: 'center', marginBottom: Spacing.lg },
  toggleGroup: { flexDirection: 'row', backgroundColor: Colors.surfaceContainerLow, borderRadius: Radius.lg, padding: 4 },
  toggleBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: Spacing.lg, paddingVertical: Spacing.sm, borderRadius: Radius.md },
  toggleActive: { backgroundColor: Colors.surfaceContainerLowest },
  toggleText: { ...Typography.labelLg, color: Colors.onSurfaceVariant },
  toggleTextActive: { color: Colors.text },
  saveBadge: { backgroundColor: Colors.primary, borderRadius: Radius.full, paddingHorizontal: 6, paddingVertical: 1 },
  saveText: { fontSize: 10, color: Colors.white, fontWeight: '700' },
  plansRow: { marginHorizontal: Spacing.containerMargin, gap: Spacing.gutter, marginBottom: Spacing.lg },
  planCard: {
    backgroundColor: Colors.surfaceContainerLowest, borderRadius: Radius.xl,
    borderWidth: 1, borderColor: Colors.outlineVariant, padding: Spacing.lg,
  },
  planName: { ...Typography.h2, color: Colors.text },
  planPrice: { flexDirection: 'row', alignItems: 'baseline', gap: 4, marginTop: Spacing.sm },
  planPriceValue: { ...Typography.display, fontSize: 32, color: Colors.text },
  planPricePeriod: { ...Typography.body, color: Colors.onSurfaceVariant },
  planDesc: { ...Typography.body, color: Colors.onSurfaceVariant, marginTop: Spacing.sm, marginBottom: Spacing.md },
  featureList: { gap: Spacing.md, marginBottom: Spacing.lg },
  featureRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  featureText: { ...Typography.body, color: Colors.text },
  featureDisabled: { color: Colors.onSurfaceVariant, textDecorationLine: 'line-through' },
  currentPlanBtn: {
    borderWidth: 2, borderColor: Colors.primary, borderRadius: Radius.md,
    paddingVertical: Spacing.md, alignItems: 'center',
  },
  currentPlanText: { ...Typography.labelLg, color: Colors.primary },
  planCardPro: {
    backgroundColor: Colors.surfaceContainerLowest, borderRadius: Radius.xl,
    borderWidth: 2, borderColor: Colors.primary, padding: Spacing.lg,
    position: 'relative', marginTop: Spacing.sm,
  },
  recommendedBadge: {
    position: 'absolute', top: 0, right: 0,
    backgroundColor: Colors.primary, paddingHorizontal: Spacing.md, paddingVertical: 4,
    borderBottomLeftRadius: Radius.md,
  },
  recommendedText: { ...Typography.labelSm, color: Colors.onPrimary, fontWeight: '700' },
  planNameRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  planNamePro: { ...Typography.h2, color: Colors.text },
  trialBtn: {
    backgroundColor: Colors.primary, borderRadius: Radius.md, paddingVertical: Spacing.md,
    alignItems: 'center',
  },
  trialText: { ...Typography.labelLg, color: Colors.onPrimary, fontWeight: '700' },
  trialFineprint: { textAlign: 'center', ...Typography.labelSm, color: Colors.onSurfaceVariant, marginTop: Spacing.sm },
  trustRow: { flexDirection: 'row', justifyContent: 'center', gap: Spacing.lg, marginBottom: Spacing.lg, opacity: 0.6 },
  trustItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  trustText: { ...Typography.labelSm, color: Colors.outline },
  testimonialCard: {
    marginHorizontal: Spacing.containerMargin, backgroundColor: Colors.surfaceContainerLow,
    borderRadius: Radius.xl, padding: Spacing.lg, alignItems: 'center',
  },
  testimonialAvatar: { width: 56, height: 56, borderRadius: 28, overflow: 'hidden', marginBottom: Spacing.sm },
  testimonialImg: { width: '100%', height: '100%' },
  testimonialStars: { flexDirection: 'row', gap: 2, marginBottom: Spacing.sm },
  testimonialText: { ...Typography.body, color: Colors.text, textAlign: 'center', lineHeight: 24, fontStyle: 'italic' },
  testimonialAuthor: { ...Typography.labelLg, color: Colors.text, marginTop: Spacing.sm },
});
