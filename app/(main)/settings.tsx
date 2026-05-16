import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Switch } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeft, ChevronRight, Mail, Lock, Bell, Dumbbell, Globe, HelpCircle, FileText, Gavel, Trash2 } from 'lucide-react-native';
import { Colors, Typography, Spacing, Radius, shadow } from '@/constants/theme';

export default function SettingsScreen() {
  const router = useRouter();
  const [notifications, setNotifications] = useState(true);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <ArrowLeft size={24} color={Colors.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Settings</Text>
        </View>
        <View style={styles.avatar}>
          <Image source={{ uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80' }} style={styles.avatarImg} />
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>
          <View style={styles.sectionCard}>
            <TouchableOpacity style={styles.row}>
              <View style={[styles.rowIcon, { backgroundColor: Colors.secondaryContainer }]}>
                <Mail size={20} color={Colors.onSecondaryContainer} />
              </View>
              <View style={styles.rowText}>
                <Text style={styles.rowLabel}>Email</Text>
                <Text style={styles.rowValue}>alex.rivera@vitaltrack.io</Text>
              </View>
              <ChevronRight size={18} color={Colors.outline} />
            </TouchableOpacity>
            <View style={styles.divider} />
            <TouchableOpacity style={styles.row}>
              <View style={[styles.rowIcon, { backgroundColor: Colors.secondaryContainer }]}>
                <Lock size={20} color={Colors.onSecondaryContainer} />
              </View>
              <View style={styles.rowText}>
                <Text style={styles.rowLabel}>Password</Text>
                <Text style={styles.rowValue}>Last changed 3 months ago</Text>
              </View>
              <ChevronRight size={18} color={Colors.outline} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preferences</Text>
          <View style={styles.sectionCard}>
            <View style={styles.row}>
              <View style={[styles.rowIcon, { backgroundColor: Colors.tertiaryContainer }]}>
                <Bell size={20} color={Colors.onTertiaryContainer} />
              </View>
              <Text style={[styles.rowLabel, { flex: 1 }]}>Notifications</Text>
              <Switch
                value={notifications}
                onValueChange={setNotifications}
                trackColor={{ false: Colors.surfaceContainerHighest, true: Colors.primaryContainer }}
                thumbColor={Colors.white}
              />
            </View>
            <View style={styles.divider} />
            <TouchableOpacity style={styles.row}>
              <View style={[styles.rowIcon, { backgroundColor: Colors.tertiaryContainer }]}>
                <Dumbbell size={20} color={Colors.onTertiaryContainer} />
              </View>
              <View style={styles.rowText}>
                <Text style={styles.rowLabel}>Unit System</Text>
              </View>
              <Text style={styles.rowValueRight}>Metric (kg)</Text>
              <ChevronRight size={18} color={Colors.outline} />
            </TouchableOpacity>
            <View style={styles.divider} />
            <TouchableOpacity style={styles.row}>
              <View style={[styles.rowIcon, { backgroundColor: Colors.tertiaryContainer }]}>
                <Globe size={20} color={Colors.onTertiaryContainer} />
              </View>
              <View style={styles.rowText}>
                <Text style={styles.rowLabel}>Language</Text>
              </View>
              <Text style={styles.rowValueRight}>English (US)</Text>
              <ChevronRight size={18} color={Colors.outline} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Support</Text>
          <View style={styles.sectionCard}>
            <TouchableOpacity style={styles.row}>
              <View style={[styles.rowIcon, { backgroundColor: Colors.surfaceContainerHigh }]}>
                <HelpCircle size={20} color={Colors.onSurfaceVariant} />
              </View>
              <View style={styles.rowText}>
                <Text style={styles.rowLabel}>Help Center</Text>
              </View>
              <ChevronRight size={18} color={Colors.outline} />
            </TouchableOpacity>
            <View style={styles.divider} />
            <TouchableOpacity style={styles.row}>
              <View style={[styles.rowIcon, { backgroundColor: Colors.surfaceContainerHigh }]}>
                <FileText size={20} color={Colors.onSurfaceVariant} />
              </View>
              <View style={styles.rowText}>
                <Text style={styles.rowLabel}>Privacy Policy</Text>
              </View>
              <ChevronRight size={18} color={Colors.outline} />
            </TouchableOpacity>
            <View style={styles.divider} />
            <TouchableOpacity style={styles.row}>
              <View style={[styles.rowIcon, { backgroundColor: Colors.surfaceContainerHigh }]}>
                <Gavel size={20} color={Colors.onSurfaceVariant} />
              </View>
              <View style={styles.rowText}>
                <Text style={styles.rowLabel}>Terms of Service</Text>
              </View>
              <ChevronRight size={18} color={Colors.outline} />
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity style={styles.deleteBtn}>
          <Trash2 size={18} color={Colors.outline} />
          <Text style={styles.deleteText}>Delete Account</Text>
        </TouchableOpacity>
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
  backBtn: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center', marginLeft: -8 },
  headerTitle: { ...Typography.h1Mobile, color: Colors.primary },
  avatar: { width: 40, height: 40, borderRadius: 20, overflow: 'hidden' },
  avatarImg: { width: '100%', height: '100%' },
  scrollContent: { paddingBottom: 40 },
  section: { marginHorizontal: Spacing.containerMargin, marginBottom: Spacing.lg },
  sectionTitle: { ...Typography.labelLg, color: Colors.onSurfaceVariant, paddingLeft: 4, marginBottom: Spacing.sm },
  sectionCard: { backgroundColor: Colors.surfaceContainerLowest, borderRadius: Radius.lg, borderWidth: 1, borderColor: Colors.outlineVariant, overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', padding: Spacing.md, gap: 12 },
  rowIcon: { width: 40, height: 40, borderRadius: Radius.md, justifyContent: 'center', alignItems: 'center' },
  rowText: { flex: 1 },
  rowLabel: { ...Typography.bodyBold, color: Colors.text },
  rowValue: { ...Typography.labelSm, color: Colors.onSurfaceVariant, marginTop: 1 },
  rowValueRight: { ...Typography.labelLg, color: Colors.primary, marginRight: 4 },
  divider: { height: 1, backgroundColor: Colors.outlineVariant, marginHorizontal: Spacing.md },
  deleteBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
    paddingVertical: Spacing.md, marginBottom: Spacing.xl,
  },
  deleteText: { ...Typography.labelLg, color: Colors.outline },
});
