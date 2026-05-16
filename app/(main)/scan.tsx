import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { Camera, ScanLine, X, Sparkles, Check } from 'lucide-react-native';
import { Colors, Typography, Spacing, Radius, shadow } from '@/constants/theme';
import { NutriCard } from '@/components/NutriCard';
import { NutriButton } from '@/components/NutriButton';

type ScanResult = {
  name: string;
  serving: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  confidence: number;
};

export default function ScanScreen() {
  const router = useRouter();
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState<ScanResult | null>(null);

  const handleScan = () => {
    setScanning(true);
    setResult(null);
    setTimeout(() => {
      setScanning(false);
      setResult({
        name: 'Grilled Chicken Salad',
        serving: '1 plate (350g)',
        calories: 420,
        protein: 38,
        carbs: 12,
        fat: 22,
        confidence: 94,
      });
    }, 2000);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <X size={24} color={Colors.white} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Food Scanner</Text>
        <View style={{ width: 40 }} />
      </View>

      <View style={styles.viewfinder}>
        <Image
          source={{ uri: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&q=80' }}
          style={styles.cameraPreview}
        />
        <View style={styles.viewfinderOverlay}>
          <View style={styles.scanFrame}>
            <View style={[styles.corner, styles.cornerTL]} />
            <View style={[styles.corner, styles.cornerTR]} />
            <View style={[styles.corner, styles.cornerBL]} />
            <View style={[styles.corner, styles.cornerBR]} />
          </View>
        </View>
      </View>

      <View style={styles.bottomSection}>
        {scanning && (
          <View style={styles.scanningOverlay}>
            <ActivityIndicator size="large" color={Colors.primaryContainer} />
            <Text style={styles.scanningText}>Analyzing your food...</Text>
          </View>
        )}

        {result && !scanning && (
          <NutriCard style={styles.resultCard}>
            <View style={styles.resultHeader}>
              <Sparkles size={20} color={Colors.primaryContainer} />
              <Text style={styles.resultConfidence}>{result.confidence}% match</Text>
            </View>
            <Text style={styles.resultName}>{result.name}</Text>
            <Text style={styles.resultServing}>{result.serving}</Text>
            <View style={styles.resultMacros}>
              <View style={styles.resultMacro}>
                <Text style={styles.resultMacroValue}>{result.calories}</Text>
                <Text style={styles.resultMacroLabel}>kcal</Text>
              </View>
              <View style={styles.resultDivider} />
              <View style={styles.resultMacro}>
                <Text style={styles.resultMacroValue}>{result.protein}g</Text>
                <Text style={styles.resultMacroLabel}>Protein</Text>
              </View>
              <View style={styles.resultDivider} />
              <View style={styles.resultMacro}>
                <Text style={styles.resultMacroValue}>{result.carbs}g</Text>
                <Text style={styles.resultMacroLabel}>Carbs</Text>
              </View>
              <View style={styles.resultDivider} />
              <View style={styles.resultMacro}>
                <Text style={styles.resultMacroValue}>{result.fat}g</Text>
                <Text style={styles.resultMacroLabel}>Fat</Text>
              </View>
            </View>
            <View style={styles.resultActions}>
              <NutriButton title="Log This Food" onPress={() => router.back()} />
              <TouchableOpacity style={styles.rescanBtn} onPress={handleScan}>
                <Text style={styles.rescanText}>Scan Again</Text>
              </TouchableOpacity>
            </View>
          </NutriCard>
        )}

        {!result && !scanning && (
          <View style={styles.scanPrompt}>
            <Camera size={40} color={Colors.primaryContainer} />
            <Text style={styles.scanPromptTitle}>Ready to Scan</Text>
            <Text style={styles.scanPromptDesc}>
              Position your food in the frame and tap scan
            </Text>
            <TouchableOpacity style={styles.scanButton} onPress={handleScan} activeOpacity={0.8}>
              <ScanLine size={28} color={Colors.onPrimaryContainer} />
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.containerMargin,
    paddingTop: 56,
    paddingBottom: Spacing.stackSm,
    zIndex: 10,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    ...Typography.h1Mobile,
    color: Colors.white,
  },
  viewfinder: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  cameraPreview: {
    flex: 1,
    resizeMode: 'cover',
  },
  viewfinderOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scanFrame: {
    width: 260,
    height: 260,
  },
  corner: {
    position: 'absolute',
    width: 28,
    height: 28,
    borderColor: Colors.primaryContainer,
  },
  cornerTL: {
    top: 0,
    left: 0,
    borderTopWidth: 3,
    borderLeftWidth: 3,
    borderTopLeftRadius: 8,
  },
  cornerTR: {
    top: 0,
    right: 0,
    borderTopWidth: 3,
    borderRightWidth: 3,
    borderTopRightRadius: 8,
  },
  cornerBL: {
    bottom: 0,
    left: 0,
    borderBottomWidth: 3,
    borderLeftWidth: 3,
    borderBottomLeftRadius: 8,
  },
  cornerBR: {
    bottom: 0,
    right: 0,
    borderBottomWidth: 3,
    borderRightWidth: 3,
    borderBottomRightRadius: 8,
  },
  bottomSection: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: Spacing.containerMargin,
    paddingBottom: 48,
  },
  scanningOverlay: {
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: 'rgba(0,0,0,0.7)',
    borderRadius: Radius.lg,
    padding: Spacing.lg,
  },
  scanningText: {
    ...Typography.body,
    color: Colors.white,
  },
  resultCard: {
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  resultHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  resultConfidence: {
    ...Typography.labelSm,
    color: Colors.primaryContainer,
  },
  resultName: {
    ...Typography.h2,
    color: Colors.text,
  },
  resultServing: {
    ...Typography.small,
    color: Colors.textSecondary,
  },
  resultMacros: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingVertical: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.outlineVariant,
  },
  resultMacro: {
    alignItems: 'center',
  },
  resultMacroValue: {
    ...Typography.h2,
    color: Colors.text,
  },
  resultMacroLabel: {
    ...Typography.small,
    color: Colors.textSecondary,
  },
  resultDivider: {
    width: 1,
    height: 28,
    backgroundColor: Colors.outlineVariant,
  },
  resultActions: {
    gap: Spacing.sm,
  },
  rescanBtn: {
    alignItems: 'center',
    paddingVertical: 10,
  },
  rescanText: {
    ...Typography.labelLg,
    color: Colors.primaryContainer,
  },
  scanPrompt: {
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: Radius.lg,
    padding: Spacing.lg,
  },
  scanPromptTitle: {
    ...Typography.h2,
    color: Colors.white,
  },
  scanPromptDesc: {
    ...Typography.body,
    color: 'rgba(255,255,255,0.7)',
    textAlign: 'center',
  },
  scanButton: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: Colors.primaryContainer,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: Spacing.sm,
    borderWidth: 4,
    borderColor: 'rgba(255,255,255,0.3)',
  },
});
