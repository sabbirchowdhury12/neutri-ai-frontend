import { useState, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { Send, Bot, Sparkles, Mic, Info, MoreVertical, ChevronRight } from 'lucide-react-native';
import { Colors, Typography, Spacing, Radius, shadow } from '@/constants/theme';
import { NutriCard } from '@/components/NutriCard';

type FoodCard = {
  name: string;
  carbs: string;
  protein: string;
  fats: string;
  tag: string;
};

type Message = {
  id: string;
  role: 'user' | 'ai';
  text: string;
  time: string;
  foodCard?: FoodCard;
};

const QUICK_CHIPS = [
  'How much protein should I eat?',
  'Suggest a low-carb snack',
  'Explain my fiber intake',
];

export default function AICoachScreen() {
  const router = useRouter();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'ai',
      text: "Hello! I'm NutriAI, your personal vitality assistant. How can I help you reach your health goals today?",
      time: '10:02 AM',
    },
  ]);
  const [input, setInput] = useState('');
  const scrollRef = useRef<ScrollView>(null);

  const handleSend = () => {
    const text = input.trim();
    if (!text) return;
    setInput('');

    const now = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    const userMsg: Message = { id: Date.now().toString(), role: 'user', text, time: now };
    setMessages((prev) => [...prev, userMsg]);

    setTimeout(() => {
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'ai',
        text: "For a keto-friendly energy boost, I recommend a handful of walnuts or a small piece of dark chocolate (85%+ cocoa).",
        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
        foodCard: {
          name: 'Walnut Snack (28g)',
          carbs: '4g',
          protein: '4g',
          fats: '18g',
          tag: 'Keto Approved',
        },
      };
      setMessages((prev) => [...prev, aiMsg]);
      setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 100);
    }, 1000);
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined} keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.avatar}>
            <Image source={{ uri: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100&q=80' }} style={styles.avatarImg} />
          </View>
          <View>
            <Text style={styles.headerTitle}>AI Coach</Text>
            <View style={styles.statusRow}>
              <View style={styles.statusDot} />
              <Text style={styles.statusText}>NutriAI is online</Text>
            </View>
          </View>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity><Info size={22} color={Colors.onSurfaceVariant} /></TouchableOpacity>
          <TouchableOpacity><MoreVertical size={22} color={Colors.onSurfaceVariant} /></TouchableOpacity>
        </View>
      </View>

      <ScrollView ref={scrollRef} style={styles.chat} contentContainerStyle={styles.chatContent} showsVerticalScrollIndicator={false}>
        {messages.map((msg) => (
          <View key={msg.id} style={[styles.messageRow, msg.role === 'user' && styles.userRow]}>
            {msg.role === 'ai' && (
              <View style={styles.aiAvatarMini}>
                <Image source={{ uri: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=50&q=80' }} style={styles.aiAvatarImg} />
              </View>
            )}
            <View style={msg.role === 'user' ? styles.userBubble : styles.aiBubble}>
              <Text style={msg.role === 'user' ? styles.userText : styles.aiText}>{msg.text}</Text>
              {msg.foodCard && (
                <View style={styles.foodCard}>
                  <View style={styles.foodCardHeader}>
                    <Text style={styles.foodCardName}>{msg.foodCard.name}</Text>
                    <View style={styles.foodTag}><Text style={styles.foodTagText}>{msg.foodCard.tag}</Text></View>
                  </View>
                  <View style={styles.foodMacroRow}>
                    <View style={styles.foodMacro}><Text style={styles.foodMacroLabel}>Carbs</Text><Text style={styles.foodMacroValue}>{msg.foodCard.carbs}</Text></View>
                    <View style={styles.foodMacro}><Text style={styles.foodMacroLabel}>Protein</Text><Text style={styles.foodMacroValue}>{msg.foodCard.protein}</Text></View>
                    <View style={styles.foodMacro}><Text style={styles.foodMacroLabel}>Fats</Text><Text style={styles.foodMacroValue}>{msg.foodCard.fats}</Text></View>
                  </View>
                </View>
              )}
              <Text style={styles.timeText}>{msg.time}</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      <View style={styles.bottomBar}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipsContainer}>
          {QUICK_CHIPS.map((chip, i) => (
            <TouchableOpacity key={i} style={styles.chip} onPress={() => { setInput(chip); }}>
              <Text style={styles.chipText}>{chip}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        <View style={styles.inputBar}>
          <View style={styles.inputWrap}>
            <TouchableOpacity><Text style={styles.addIcon}>+</Text></TouchableOpacity>
            <TextInput style={styles.input} placeholder="Message NutriAI..." placeholderTextColor={Colors.textMuted} value={input} onChangeText={setInput} />
            <TouchableOpacity><Mic size={20} color={Colors.onSurfaceVariant} /></TouchableOpacity>
          </View>
          <TouchableOpacity style={[styles.sendBtn, !input.trim() && styles.sendBtnDisabled]} onPress={handleSend} disabled={!input.trim()}>
            <Send size={20} color={input.trim() ? Colors.onPrimaryContainer : Colors.textMuted} />
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: Spacing.containerMargin, paddingTop: 56, paddingBottom: Spacing.stackSm,
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  avatar: { width: 40, height: 40, borderRadius: 20, overflow: 'hidden', borderWidth: 2, borderColor: Colors.primaryContainer },
  avatarImg: { width: '100%', height: '100%' },
  headerTitle: { ...Typography.h1Mobile, color: Colors.primary },
  statusRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  statusDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.primaryContainer },
  statusText: { ...Typography.labelSm, color: Colors.onSurfaceVariant },
  headerRight: { flexDirection: 'row', gap: 4 },
  chat: { flex: 1 },
  chatContent: { paddingVertical: Spacing.lg, paddingBottom: Spacing.sm },
  messageRow: { flexDirection: 'row', alignItems: 'flex-end', gap: 10, marginBottom: Spacing.stackLg, paddingHorizontal: Spacing.containerMargin },
  userRow: { justifyContent: 'flex-end' },
  aiAvatarMini: { width: 32, height: 32, borderRadius: 16, overflow: 'hidden', backgroundColor: Colors.primaryContainer, flexShrink: 0 },
  aiAvatarImg: { width: '100%', height: '100%' },
  aiBubble: { backgroundColor: Colors.surfaceContainerLowest, borderRadius: Radius.xl, borderBottomLeftRadius: 0, borderWidth: 1, borderColor: Colors.outlineVariant, padding: Spacing.md, maxWidth: '85%' },
  userBubble: { backgroundColor: Colors.primaryContainer, borderRadius: Radius.xl, borderBottomRightRadius: 0, padding: Spacing.md, maxWidth: '85%' },
  aiText: { ...Typography.body, color: Colors.text, lineHeight: 24 },
  userText: { ...Typography.body, color: Colors.onPrimaryContainer, lineHeight: 24 },
  timeText: { ...Typography.labelSm, color: Colors.textMuted, opacity: 0.7, marginTop: 6 },
  foodCard: { backgroundColor: Colors.surfaceContainerLow, borderRadius: Radius.lg, padding: Spacing.md, marginTop: Spacing.sm, borderWidth: 1, borderColor: Colors.outlineVariant + '40' },
  foodCardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.sm },
  foodCardName: { ...Typography.labelLg, color: Colors.primary },
  foodTag: { backgroundColor: Colors.primaryContainer, borderRadius: Radius.full, paddingHorizontal: 8, paddingVertical: 2 },
  foodTagText: { ...Typography.small, color: Colors.onPrimaryContainer, fontWeight: '600' },
  foodMacroRow: { flexDirection: 'row', gap: Spacing.md },
  foodMacro: { flex: 1, alignItems: 'center' },
  foodMacroLabel: { ...Typography.labelSm, color: Colors.onSurfaceVariant },
  foodMacroValue: { ...Typography.h2, color: Colors.text },
  bottomBar: { backgroundColor: Colors.background, borderTopWidth: 1, borderTopColor: Colors.outlineVariant + '30' },
  chipsContainer: { paddingHorizontal: Spacing.containerMargin, paddingVertical: Spacing.sm, gap: 8, flexDirection: 'row' },
  chip: { paddingHorizontal: Spacing.md, paddingVertical: Spacing.sm, backgroundColor: Colors.surfaceContainerLowest, borderRadius: Radius.full, borderWidth: 1, borderColor: Colors.outlineVariant },
  chipText: { ...Typography.labelLg, color: Colors.onSurfaceVariant },
  inputBar: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, paddingHorizontal: Spacing.containerMargin, paddingVertical: Spacing.sm, paddingBottom: 32 },
  inputWrap: { flex: 1, flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.surfaceContainerLow, borderRadius: Radius.xl, paddingHorizontal: Spacing.md, gap: 8 },
  addIcon: { fontSize: 22, color: Colors.onSurfaceVariant, fontWeight: '600' },
  input: { flex: 1, ...Typography.body, color: Colors.text, height: 44 },
  sendBtn: { width: 48, height: 48, borderRadius: Radius.lg, backgroundColor: Colors.primaryContainer, justifyContent: 'center', alignItems: 'center' },
  sendBtnDisabled: { backgroundColor: Colors.surfaceContainerHigh },
});
