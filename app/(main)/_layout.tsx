import { Tabs } from 'expo-router';
import { Home, ClipboardList, Bot, LineChart, User } from 'lucide-react-native';
import { Colors, Typography } from '@/constants/theme';

export default function MainTabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: Colors.primaryContainer,
        tabBarInactiveTintColor: Colors.onSurfaceVariant,
        tabBarStyle: {
          backgroundColor: Colors.surfaceContainerLowest,
          borderTopWidth: 1,
          borderTopColor: Colors.outlineVariant,
          paddingBottom: 8,
          paddingTop: 6,
          height: 64,
        },
        tabBarLabelStyle: {
          ...Typography.labelSm,
          fontSize: 11,
        },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: ({ color, size }) => <Home size={size} color={color} /> }} />
      <Tabs.Screen name="food-log" options={{ title: 'Log', tabBarIcon: ({ color, size }) => <ClipboardList size={size} color={color} /> }} />
      <Tabs.Screen name="add-food" options={{ title: 'Add Food', href: null }} />
      <Tabs.Screen name="scan" options={{ title: 'Scan', href: null }} />
      <Tabs.Screen name="ai-suggest" options={{ title: 'AI', tabBarIcon: ({ color, size }) => <Bot size={size} color={color} /> }} />
      <Tabs.Screen name="progress" options={{ title: 'Progress', tabBarIcon: ({ color, size }) => <LineChart size={size} color={color} /> }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile', tabBarIcon: ({ color, size }) => <User size={size} color={color} /> }} />
      <Tabs.Screen name="water-tracker" options={{ title: 'Water', href: null }} />
      <Tabs.Screen name="ai-coach" options={{ title: 'AI Coach', href: null }} />
      <Tabs.Screen name="meal-plan" options={{ title: 'Meal Plan', href: null }} />
      <Tabs.Screen name="settings" options={{ title: 'Settings', href: null }} />
      <Tabs.Screen name="streak-badges" options={{ title: 'Streaks', href: null }} />
      <Tabs.Screen name="subscription" options={{ title: 'Pro', href: null }} />
    </Tabs>
  );
}
