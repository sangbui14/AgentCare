import { Tabs } from 'expo-router';
import {
  LayoutDashboard,
  MessageSquareHeart,
  ClipboardList,
  Utensils,
  UserCog,
} from 'lucide-react-native';
import { COLORS } from '@/src/constants/theme';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textMuted,
        tabBarStyle: {
          backgroundColor: COLORS.surface,
          borderTopColor: COLORS.border,
        },
        headerStyle: {
          backgroundColor: COLORS.surface,
        },
        headerTitleStyle: {
          color: COLORS.text,
          fontWeight: '700',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Tổng quan',
          tabBarIcon: ({ color, size }) => (
            <LayoutDashboard color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="chat"
        options={{
          title: 'Chuyên gia AI',
          tabBarIcon: ({ color, size }) => (
            <MessageSquareHeart color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="protocol"
        options={{
          title: 'Phác đồ & Sheet',
          tabBarIcon: ({ color, size }) => (
            <ClipboardList color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="meals"
        options={{
          title: 'Bữa ăn & Thực đơn',
          tabBarIcon: ({ color, size }) => <Utensils color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Hồ sơ & Cài đặt',
          tabBarIcon: ({ color, size }) => <UserCog color={color} size={size} />,
        }}
      />
    </Tabs>
  );
}
