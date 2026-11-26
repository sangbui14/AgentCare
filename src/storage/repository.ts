import type {
  CareProtocol,
  ChatMessage,
  MealLog,
  MealPlan,
  ProtocolCheckLog,
  UserProfile,
} from '@/src/types/health';

/**
 * Repository interface abstracting persistence so local AsyncStorage
 * can be swapped for a cloud backend (Supabase/Firebase) without UI changes.
 */
export interface IHealthRepository {
  getProfile(): Promise<UserProfile | null>;
  saveProfile(profile: UserProfile): Promise<void>;

  getProtocols(): Promise<CareProtocol[]>;
  saveProtocols(protocols: CareProtocol[]): Promise<void>;

  getCheckLogs(): Promise<ProtocolCheckLog[]>;
  saveCheckLogs(logs: ProtocolCheckLog[]): Promise<void>;

  getMealLogs(): Promise<MealLog[]>;
  saveMealLogs(logs: MealLog[]): Promise<void>;

  getMealPlans(): Promise<MealPlan[]>;
  saveMealPlans(plans: MealPlan[]): Promise<void>;

  getChatMessages(): Promise<ChatMessage[]>;
  saveChatMessages(messages: ChatMessage[]): Promise<void>;

  seedDemoData(): Promise<void>;
  clearAllData(): Promise<void>;
}
