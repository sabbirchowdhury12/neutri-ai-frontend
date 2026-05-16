import { useState, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { Send, Sparkles, Bot, RefreshCw, ChevronRight } from 'lucide-react-native';
import { Colors, Typography, Spacing, Radius, shadow } from '@/constants/theme';
import { NutriCard } from '@/components/NutriCard';

type Message = {
  id: string;
  role: 'user' | 'ai';
  text: string;
  suggestions?: Suggestion[];
};

type Suggestion = {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  reason: string;
};

const QUICK_PROMPTS = [
  'High protein dinner ideas',
  'Low carb breakfast',
  'Pre-workout snack',
  'Meal prep for 3 days',
];

const INITIAL_MESSAGES: Message[] = [
  {
    id: 'welcome',
    role: 'ai',
    text: "Hi Alex! I'm your NutriAI assistant. Tell me what you're looking for and I'll suggest meals tailored to your goals. You need **138g protein**, **185g carbs**, and **62g fat** remaining today.",
  },
];

function AISuggestionCard({ suggestion }: { suggestion: Suggestion }) {
  return (
    <NutriCard style={sugStyles.card}>
      <View style={sugStyles.header}>
        <Sparkles size={16} color={Colors.tertiary} />
        <Text style={sugStyles.reason}>{suggestion.reason}</Text>
      </View>
      <Text style={sugStyles.name}>{suggestion.name}</Text>
      <View style={sugStyles.macros}>
        <Text style={sugStyles.macro}>{suggestion.calories} kcal</Text>
        <Text style={sugStyles.macro}>P: {suggestion.protein}g</Text>
        <Text style={sugStyles.macro}>C: {suggestion.carbs}g</Text>
        <Text style={sugStyles.macro}>F: {suggestion.fat}g</Text>
      </View>
      <TouchableOpacity style={sugStyles.addBtn}>
        <Text style={sugStyles.addText}>Add to Log</Text>
        <ChevronRight size={16} color={Colors.onPrimaryContainer} />
      </TouchableOpacity>
    </NutriCard>
  );
}

const sugStyles = StyleSheet.create({
  card: {
    padding: Spacing.md,
    gap: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.outlineVariant,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  reason: {
    ...Typography.small,
    color: Colors.tertiary,
    flex: 1,
  },
  name: {
    ...Typography.h2,
    color: Colors.text,
  },
  macros: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  macro: {
    ...Typography.small,
    color: Colors.textSecondary,
  },
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    backgroundColor: Colors.primaryContainer,
    borderRadius: Radius.md,
    paddingVertical: 10,
    marginTop: 4,
  },
  addText: {
    ...Typography.labelLg,
    color: Colors.onPrimaryContainer,
  },
});

function AIMessage({ message }: { message: Message }) {
  return (
    <View style={msgStyles.wrapper}>
      {message.role === 'ai' && (
        <View style={msgStyles.avatar}>
          <Bot size={18} color={Colors.primary} />
        </View>
      )}
      <View style={[msgStyles.bubble, message.role === 'user' ? msgStyles.userBubble : msgStyles.aiBubble]}>
        <Text style={[msgStyles.text, message.role === 'user' && msgStyles.userText]}>
          {message.text}
        </Text>
      </View>
      {message.suggestions?.map((s) => (
        <AISuggestionCard key={s.id} suggestion={s} />
      ))}
    </View>
  );
}

const msgStyles = StyleSheet.create({
  wrapper: {
    marginBottom: Spacing.stackMd,
    paddingHorizontal: Spacing.containerMargin,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.primaryContainer + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  bubble: {
    borderRadius: Radius.lg,
    padding: Spacing.md,
    maxWidth: '85%',
  },
  aiBubble: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.outlineVariant,
    alignSelf: 'flex-start',
  },
  userBubble: {
    backgroundColor: Colors.primaryContainer,
    alignSelf: 'flex-end',
  },
  text: {
    ...Typography.body,
    color: Colors.text,
    lineHeight: 24,
  },
  userText: {
    color: Colors.onPrimaryContainer,
  },
});

export default function AISuggestScreen() {
  const router = useRouter();
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const scrollRef = useRef<ScrollView>(null);

  const handleSend = () => {
    const text = input.trim();
    if (!text) return;
    setInput('');

    const userMsg: Message = { id: Date.now().toString(), role: 'user', text };
    setMessages((prev) => [...prev, userMsg]);

    setTimeout(() => {
      const aiResponse = generateAIResponse(text);
      setMessages((prev) => [...prev, aiResponse]);
      setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 100);
    }, 1200);
  };

  const handleQuickPrompt = (prompt: string) => {
    setInput(prompt);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
    >
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Bot size={24} color={Colors.primaryContainer} />
          <Text style={styles.headerTitle}>AI Meal Suggester</Text>
        </View>
        <TouchableOpacity onPress={() => router.push('/(main)/ai-coach')}>
          <RefreshCw size={20} color={Colors.primaryContainer} />
        </TouchableOpacity>
      </View>

      <ScrollView
        ref={scrollRef}
        style={styles.chat}
        contentContainerStyle={styles.chatContent}
        showsVerticalScrollIndicator={false}
      >
        {messages.map((msg) => (
          <AIMessage key={msg.id} message={msg} />
        ))}

        {messages.length <= 1 && (
          <View style={styles.quickPromptSection}>
            <Text style={styles.quickPromptLabel}>Try asking:</Text>
            <View style={styles.quickPromptGrid}>
              {QUICK_PROMPTS.map((q) => (
                <TouchableOpacity key={q} style={styles.quickPromptChip} onPress={() => handleQuickPrompt(q)}>
                  <Text style={styles.quickPromptText}>{q}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}
      </ScrollView>

      <View style={styles.inputBar}>
        <TextInput
          style={styles.input}
          placeholder="Ask for meal suggestions..."
          placeholderTextColor={Colors.textMuted}
          value={input}
          onChangeText={setInput}
          multiline
          maxLength={200}
        />
        <TouchableOpacity
          style={[styles.sendBtn, !input.trim() && styles.sendBtnDisabled]}
          onPress={handleSend}
          disabled={!input.trim()}
        >
          <Send size={20} color={input.trim() ? Colors.onPrimaryContainer : Colors.textMuted} />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

function generateAIResponse(userInput: string): Message {
  const lower = userInput.toLowerCase();

  if (lower.includes('protein') || lower.includes('dinner')) {
    return {
      id: Date.now().toString(),
      role: 'ai',
      text: 'Here are some high-protein dinner options that fit your macros:',
      suggestions: [
        {
          id: 's1',
          name: 'Grilled Salmon with Quinoa',
          calories: 520,
          protein: 42,
          carbs: 35,
          fat: 18,
          reason: 'Rich in omega-3s, 42g protein',
        },
        {
          id: 's2',
          name: 'Chicken Stir-fry with Broccoli',
          calories: 450,
          protein: 48,
          carbs: 20,
          fat: 16,
          reason: 'Lean protein + fiber, quick to prep',
        },
        {
          id: 's3',
          name: 'Lean Beef Burrito Bowl',
          calories: 580,
          protein: 44,
          carbs: 52,
          fat: 18,
          reason: 'High protein, balanced macros',
        },
      ],
    };
  }

  if (lower.includes('breakfast') || lower.includes('low carb')) {
    return {
      id: Date.now().toString(),
      role: 'ai',
      text: 'Great choice! Here are low-carb breakfast ideas:',
      suggestions: [
        {
          id: 's1',
          name: 'Egg Muffin Cups',
          calories: 280,
          protein: 24,
          carbs: 4,
          fat: 18,
          reason: 'Low carb, high fat for energy',
        },
        {
          id: 's2',
          name: 'Greek Yogurt Bowl',
          calories: 220,
          protein: 26,
          carbs: 12,
          fat: 8,
          reason: 'Quick, protein-rich, minimal carbs',
        },
        {
          id: 's3',
          name: 'Avocado & Smoked Salmon',
          calories: 350,
          protein: 22,
          carbs: 6,
          fat: 26,
          reason: 'Healthy fats, zero prep needed',
        },
      ],
    };
  }

  if (lower.includes('snack') || lower.includes('pre-workout')) {
    return {
      id: Date.now().toString(),
      role: 'ai',
      text: 'Pre-workout fuel suggestions:',
      suggestions: [
        {
          id: 's1',
          name: 'Banana with Almond Butter',
          calories: 280,
          protein: 8,
          carbs: 32,
          fat: 14,
          reason: 'Quick energy + sustained release',
        },
        {
          id: 's2',
          name: 'Protein Overnight Oats',
          calories: 340,
          protein: 28,
          carbs: 42,
          fat: 8,
          reason: 'Prep ahead, perfect pre-workout',
        },
      ],
    };
  }

  if (lower.includes('meal prep') || lower.includes('3 days')) {
    return {
      id: Date.now().toString(),
      role: 'ai',
      text: 'Here is a 3-day meal prep plan based on your targets:',
      suggestions: [
        {
          id: 's1',
          name: 'Day 1: Chicken & Rice Bowl',
          calories: 620,
          protein: 52,
          carbs: 58,
          fat: 16,
          reason: 'Classic macro-balanced meal prep',
        },
        {
          id: 's2',
          name: 'Day 2: Turkey Meatballs + Veggies',
          calories: 480,
          protein: 46,
          carbs: 22,
          fat: 20,
          reason: 'Lean protein, freezer-friendly',
        },
        {
          id: 's3',
          name: 'Day 3: Baked Cod & Sweet Potato',
          calories: 510,
          protein: 44,
          carbs: 40,
          fat: 14,
          reason: 'Light yet satisfying, rich in fiber',
        },
      ],
    };
  }

  return {
    id: Date.now().toString(),
    role: 'ai',
    text: "I can help with meal suggestions! Try asking for 'high protein dinner', 'low carb breakfast', 'pre-workout snacks', or 'meal prep ideas'. What are you in the mood for?",
  };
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
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  headerTitle: {
    ...Typography.h1Mobile,
    color: Colors.text,
  },
  chat: {
    flex: 1,
  },
  chatContent: {
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.sm,
  },
  quickPromptSection: {
    paddingHorizontal: Spacing.containerMargin,
    marginTop: Spacing.sm,
  },
  quickPromptLabel: {
    ...Typography.labelSm,
    color: Colors.textSecondary,
    marginBottom: Spacing.sm,
  },
  quickPromptGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  quickPromptChip: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.full,
    borderWidth: 1,
    borderColor: Colors.outlineVariant,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  quickPromptText: {
    ...Typography.caption,
    color: Colors.primary,
  },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.containerMargin,
    paddingVertical: Spacing.sm,
    paddingBottom: 32,
    backgroundColor: Colors.background,
    borderTopWidth: 1,
    borderTopColor: Colors.outlineVariant,
  },
  input: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.outlineVariant,
    paddingHorizontal: Spacing.md,
    paddingVertical: 12,
    ...Typography.body,
    color: Colors.text,
    maxHeight: 100,
  },
  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.primaryContainer,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendBtnDisabled: {
    backgroundColor: Colors.surfaceContainerHighest,
  },
});
