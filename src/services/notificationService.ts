import { Platform } from 'react-native';
import type { ProtocolItem } from '@/src/types/health';

export const ANDROID_CHANNEL_ID = 'agentcare-reminders';

/**
 * Configure Android notification channel and request permissions when on native.
 */
export async function initializeNotifications(): Promise<boolean> {
  if (Platform.OS === 'web') return false;
  // TODO: Configure expo-notifications channel & permissions
  return true;
}

/**
 * Schedule daily repeating local notification for a protocol item.
 */
export async function scheduleProtocolItemReminder(
  _item: ProtocolItem
): Promise<string | null> {
  if (Platform.OS === 'web') return null;
  // TODO: Implement daily trigger via expo-notifications
  return null;
}

/**
 * Cancel all scheduled AgentCare reminders.
 */
export async function cancelAllReminders(): Promise<void> {
  if (Platform.OS === 'web') return;
  // TODO: Cancel scheduled notifications
}
