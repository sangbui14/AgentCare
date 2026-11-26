import AsyncStorage from '@react-native-async-storage/async-storage';
import type { IHealthRepository } from '@/src/storage/repository';
import type {
  CareProtocol,
  ChatMessage,
  MealLog,
  MealPlan,
  ProtocolCheckLog,
  UserProfile,
} from '@/src/types/health';

const KEYS = {
  PROFILE: '@agentcare/profile',
  PROTOCOLS: '@agentcare/protocols',
  CHECK_LOGS: '@agentcare/check_logs',
  MEAL_LOGS: '@agentcare/meal_logs',
  MEAL_PLANS: '@agentcare/meal_plans',
  CHAT_MESSAGES: '@agentcare/chat_messages',
} as const;

async function readJson<T>(key: string, fallback: T): Promise<T> {
  const raw = await AsyncStorage.getItem(key);
  if (!raw) return fallback;
  return JSON.parse(raw) as T;
}

async function writeJson<T>(key: string, data: T): Promise<void> {
  await AsyncStorage.setItem(key, JSON.stringify(data));
}

export class LocalStorageAdapter implements IHealthRepository {
  async getProfile(): Promise<UserProfile | null> {
    return readJson<UserProfile | null>(KEYS.PROFILE, null);
  }

  async saveProfile(profile: UserProfile): Promise<void> {
    await writeJson(KEYS.PROFILE, profile);
  }

  async getProtocols(): Promise<CareProtocol[]> {
    return readJson<CareProtocol[]>(KEYS.PROTOCOLS, []);
  }

  async saveProtocols(protocols: CareProtocol[]): Promise<void> {
    await writeJson(KEYS.PROTOCOLS, protocols);
  }

  async getCheckLogs(): Promise<ProtocolCheckLog[]> {
    return readJson<ProtocolCheckLog[]>(KEYS.CHECK_LOGS, []);
  }

  async saveCheckLogs(logs: ProtocolCheckLog[]): Promise<void> {
    await writeJson(KEYS.CHECK_LOGS, logs);
  }

  async getMealLogs(): Promise<MealLog[]> {
    return readJson<MealLog[]>(KEYS.MEAL_LOGS, []);
  }

  async saveMealLogs(logs: MealLog[]): Promise<void> {
    await writeJson(KEYS.MEAL_LOGS, logs);
  }

  async getMealPlans(): Promise<MealPlan[]> {
    return readJson<MealPlan[]>(KEYS.MEAL_PLANS, []);
  }

  async saveMealPlans(plans: MealPlan[]): Promise<void> {
    await writeJson(KEYS.MEAL_PLANS, plans);
  }

  async getChatMessages(): Promise<ChatMessage[]> {
    return readJson<ChatMessage[]>(KEYS.CHAT_MESSAGES, []);
  }

  async saveChatMessages(messages: ChatMessage[]): Promise<void> {
    await writeJson(KEYS.CHAT_MESSAGES, messages);
  }

  async seedDemoData(): Promise<void> {
    // To be populated with 7-day sample data in feature implementation
  }

  async clearAllData(): Promise<void> {
    await AsyncStorage.multiRemove(Object.values(KEYS));
  }
}

export const healthRepository: IHealthRepository = new LocalStorageAdapter();
