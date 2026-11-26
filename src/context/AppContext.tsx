import React, { createContext, useContext } from 'react';
import type {
  CareProtocol,
  ChatMessage,
  MealLog,
  MealPlan,
  ProtocolCheckLog,
  UserProfile,
} from '@/src/types/health';

export interface AppContextValue {
  isLoading: boolean;
  profile: UserProfile | null;
  protocols: CareProtocol[];
  checkLogs: ProtocolCheckLog[];
  mealLogs: MealLog[];
  mealPlans: MealPlan[];
  chatMessages: ChatMessage[];
}

const AppContext = createContext<AppContextValue>({
  isLoading: false,
  profile: null,
  protocols: [],
  checkLogs: [],
  mealLogs: [],
  mealPlans: [],
  chatMessages: [],
});

export function AppProvider({ children }: { children: React.ReactNode }) {
  const value: AppContextValue = {
    isLoading: false,
    profile: null,
    protocols: [],
    checkLogs: [],
    mealLogs: [],
    mealPlans: [],
    chatMessages: [],
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  return useContext(AppContext);
}
