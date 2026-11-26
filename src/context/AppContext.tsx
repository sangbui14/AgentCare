import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { healthRepository } from '@/src/storage/localAdapter';
import type {
  CareProtocol,
  ChatMessage,
  HealthMetrics,
  MealLog,
  MealPlan,
  ProtocolCheckLog,
  UserProfile,
} from '@/src/types/health';
import { calculateHealthMetrics } from '@/src/utils/healthCalculator';

interface AppDataState {
  profile: UserProfile | null;
  protocols: CareProtocol[];
  checkLogs: ProtocolCheckLog[];
  mealLogs: MealLog[];
  mealPlans: MealPlan[];
  chatMessages: ChatMessage[];
}

export interface AppContextValue extends AppDataState {
  isLoading: boolean;
  healthMetrics: HealthMetrics | null;
  activeProtocol: CareProtocol | null;
  saveProfile: (profile: UserProfile) => Promise<void>;
  applyProtocol: (protocol: CareProtocol) => Promise<void>;
  toggleProtocolCheck: (
    protocolId: string,
    itemId: string,
    date: string
  ) => Promise<void>;
  addMealLog: (meal: MealLog) => Promise<void>;
  saveMealPlan: (plan: MealPlan) => Promise<void>;
  addChatMessage: (message: ChatMessage) => Promise<void>;
  resetDemoData: () => Promise<void>;
  clearAllData: () => Promise<void>;
}

const EMPTY_STATE: AppDataState = {
  profile: null,
  protocols: [],
  checkLogs: [],
  mealLogs: [],
  mealPlans: [],
  chatMessages: [],
};

const noopAsync = async (): Promise<void> => {};

const AppContext = createContext<AppContextValue>({
  ...EMPTY_STATE,
  isLoading: false,
  healthMetrics: null,
  activeProtocol: null,
  saveProfile: noopAsync,
  applyProtocol: noopAsync,
  toggleProtocolCheck: noopAsync,
  addMealLog: noopAsync,
  saveMealPlan: noopAsync,
  addChatMessage: noopAsync,
  resetDemoData: noopAsync,
  clearAllData: noopAsync,
});

async function fetchAllFromRepository(): Promise<AppDataState> {
  const [profile, protocols, checkLogs, mealLogs, mealPlans, chatMessages] =
    await Promise.all([
      healthRepository.getProfile(),
      healthRepository.getProtocols(),
      healthRepository.getCheckLogs(),
      healthRepository.getMealLogs(),
      healthRepository.getMealPlans(),
      healthRepository.getChatMessages(),
    ]);

  return {
    profile,
    protocols,
    checkLogs,
    mealLogs,
    mealPlans,
    chatMessages,
  };
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [state, setState] = useState<AppDataState>(EMPTY_STATE);
  const stateRef = useRef<AppDataState>(EMPTY_STATE);

  const commitState = useCallback((next: AppDataState) => {
    stateRef.current = next;
    setState(next);
  }, []);

  useEffect(() => {
    let isMounted = true;

    async function initialize(): Promise<void> {
      try {
        let loaded = await fetchAllFromRepository();
        if (!loaded.profile) {
          await healthRepository.seedDemoData();
          loaded = await fetchAllFromRepository();
        }
        if (!isMounted) return;
        commitState(loaded);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }

    void initialize();
    return () => {
      isMounted = false;
    };
  }, [commitState]);

  const saveProfile = useCallback(
    async (profile: UserProfile): Promise<void> => {
      commitState({ ...stateRef.current, profile });
      await healthRepository.saveProfile(profile);
    },
    [commitState]
  );

  const applyProtocol = useCallback(
    async (protocol: CareProtocol): Promise<void> => {
      const normalized: CareProtocol = { ...protocol, isActive: true };
      const deactivated = stateRef.current.protocols
        .filter((item) => item.id !== normalized.id)
        .map((item) => (item.isActive ? { ...item, isActive: false } : item));
      const nextProtocols = [normalized, ...deactivated];

      commitState({ ...stateRef.current, protocols: nextProtocols });
      await healthRepository.saveProtocols(nextProtocols);
    },
    [commitState]
  );

  const toggleProtocolCheck = useCallback(
    async (protocolId: string, itemId: string, date: string): Promise<void> => {
      const currentLogs = stateRef.current.checkLogs;
      const existingIndex = currentLogs.findIndex(
        (log) =>
          log.protocolId === protocolId && log.itemId === itemId && log.date === date
      );

      let nextLogs: ProtocolCheckLog[];
      if (existingIndex >= 0) {
        const existing = currentLogs[existingIndex];
        const nextCompleted = !existing.completed;
        const updatedLog: ProtocolCheckLog = {
          ...existing,
          completed: nextCompleted,
          completedAt: nextCompleted ? new Date().toISOString() : undefined,
        };
        nextLogs = currentLogs.map((log, index) =>
          index === existingIndex ? updatedLog : log
        );
      } else {
        const createdLog: ProtocolCheckLog = {
          id: `check_${date}_${itemId}_${Date.now()}`,
          protocolId,
          itemId,
          date,
          completed: true,
          completedAt: new Date().toISOString(),
        };
        nextLogs = [...currentLogs, createdLog];
      }

      commitState({ ...stateRef.current, checkLogs: nextLogs });
      await healthRepository.saveCheckLogs(nextLogs);
    },
    [commitState]
  );

  const addMealLog = useCallback(
    async (meal: MealLog): Promise<void> => {
      const nextMealLogs = [meal, ...stateRef.current.mealLogs];
      commitState({ ...stateRef.current, mealLogs: nextMealLogs });
      await healthRepository.saveMealLogs(nextMealLogs);
    },
    [commitState]
  );

  const saveMealPlan = useCallback(
    async (plan: MealPlan): Promise<void> => {
      const remaining = stateRef.current.mealPlans.filter((item) => item.id !== plan.id);
      const nextMealPlans = [plan, ...remaining];
      commitState({ ...stateRef.current, mealPlans: nextMealPlans });
      await healthRepository.saveMealPlans(nextMealPlans);
    },
    [commitState]
  );

  const addChatMessage = useCallback(
    async (message: ChatMessage): Promise<void> => {
      const nextChatMessages = [...stateRef.current.chatMessages, message];
      commitState({ ...stateRef.current, chatMessages: nextChatMessages });
      await healthRepository.saveChatMessages(nextChatMessages);
    },
    [commitState]
  );

  const resetDemoData = useCallback(async (): Promise<void> => {
    setIsLoading(true);
    try {
      await healthRepository.seedDemoData();
      const loaded = await fetchAllFromRepository();
      commitState(loaded);
    } finally {
      setIsLoading(false);
    }
  }, [commitState]);

  const clearAllData = useCallback(async (): Promise<void> => {
    setIsLoading(true);
    try {
      await healthRepository.clearAllData();
      commitState(EMPTY_STATE);
    } finally {
      setIsLoading(false);
    }
  }, [commitState]);

  const healthMetrics = useMemo<HealthMetrics | null>(
    () => (state.profile ? calculateHealthMetrics(state.profile) : null),
    [state.profile]
  );

  const activeProtocol = useMemo<CareProtocol | null>(
    () => state.protocols.find((protocol) => protocol.isActive) ?? null,
    [state.protocols]
  );

  const value = useMemo<AppContextValue>(
    () => ({
      isLoading,
      profile: state.profile,
      healthMetrics,
      protocols: state.protocols,
      activeProtocol,
      checkLogs: state.checkLogs,
      mealLogs: state.mealLogs,
      mealPlans: state.mealPlans,
      chatMessages: state.chatMessages,
      saveProfile,
      applyProtocol,
      toggleProtocolCheck,
      addMealLog,
      saveMealPlan,
      addChatMessage,
      resetDemoData,
      clearAllData,
    }),
    [
      isLoading,
      state.profile,
      healthMetrics,
      state.protocols,
      activeProtocol,
      state.checkLogs,
      state.mealLogs,
      state.mealPlans,
      state.chatMessages,
      saveProfile,
      applyProtocol,
      toggleProtocolCheck,
      addMealLog,
      saveMealPlan,
      addChatMessage,
      resetDemoData,
      clearAllData,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  return useContext(AppContext);
}
