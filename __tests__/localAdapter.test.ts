/// <reference types="jest" />
import {
  formatDateKey,
  getPastDateKeys,
  LocalStorageAdapter,
} from '@/src/storage/localAdapter';

const memoryStore = new Map<string, string>();

jest.mock('@react-native-async-storage/async-storage', () => ({
  __esModule: true,
  default: {
    getItem: jest.fn(async (key: string) => memoryStore.get(key) ?? null),
    setItem: jest.fn(async (key: string, value: string) => {
      memoryStore.set(key, value);
    }),
    removeItem: jest.fn(async (key: string) => {
      memoryStore.delete(key);
    }),
    multiRemove: jest.fn(async (keys: string[]) => {
      keys.forEach((key) => {
        memoryStore.delete(key);
      });
    }),
    clear: jest.fn(async () => {
      memoryStore.clear();
    }),
  },
}));

describe('date key helpers', () => {
  it('formats a Date as YYYY-MM-DD with zero-padded month and day', () => {
    expect(formatDateKey(new Date(2026, 0, 5))).toBe('2026-01-05');
    expect(formatDateKey(new Date(2026, 10, 26))).toBe('2026-11-26');
  });

  it('returns 7 ordered YYYY-MM-DD keys ending on the reference date', () => {
    const referenceDate = new Date(2026, 10, 26);
    const keys = getPastDateKeys(7, referenceDate);

    expect(keys).toHaveLength(7);
    expect(keys).toEqual([
      '2026-11-20',
      '2026-11-21',
      '2026-11-22',
      '2026-11-23',
      '2026-11-24',
      '2026-11-25',
      '2026-11-26',
    ]);
    keys.forEach((key) => {
      expect(key).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    });
    expect(keys[keys.length - 1]).toBe(formatDateKey(referenceDate));
  });
});

describe('LocalStorageAdapter', () => {
  let adapter: LocalStorageAdapter;

  beforeEach(() => {
    memoryStore.clear();
    jest.clearAllMocks();
    adapter = new LocalStorageAdapter();
  });

  it('seedDemoData populates profile, active protocol (3 items), 21 check logs, 28 meal logs, 1 meal plan, and 1 welcome chat message with medical disclaimer', async () => {
    await adapter.seedDemoData();

    const [profile, protocols, checkLogs, mealLogs, mealPlans, chatMessages] =
      await Promise.all([
        adapter.getProfile(),
        adapter.getProtocols(),
        adapter.getCheckLogs(),
        adapter.getMealLogs(),
        adapter.getMealPlans(),
        adapter.getChatMessages(),
      ]);

    expect(profile).not.toBeNull();
    expect(profile?.name).toBe('Nguyễn Minh');

    expect(protocols).toHaveLength(1);
    const activeProtocol = protocols[0];
    expect(activeProtocol.isActive).toBe(true);
    expect(activeProtocol.items).toHaveLength(3);

    expect(checkLogs).toHaveLength(21);
    const checkDates = new Set(checkLogs.map((log) => log.date));
    expect(checkDates.size).toBe(7);

    expect(mealLogs).toHaveLength(28);
    const mealDates = new Set(mealLogs.map((log) => log.date));
    expect(mealDates.size).toBe(7);

    expect(mealPlans).toHaveLength(1);
    expect(mealPlans[0].days).toHaveLength(1);

    expect(chatMessages).toHaveLength(1);
    expect(chatMessages[0].role).toBe('assistant');
    expect(chatMessages[0].content).toContain('Lưu ý y khoa');
    expect(chatMessages[0].content).toContain('không thay thế chẩn đoán');
  });

  it('clearAllData clears all keys back to defaults (null / [])', async () => {
    await adapter.seedDemoData();
    await adapter.clearAllData();

    const [profile, protocols, checkLogs, mealLogs, mealPlans, chatMessages] =
      await Promise.all([
        adapter.getProfile(),
        adapter.getProtocols(),
        adapter.getCheckLogs(),
        adapter.getMealLogs(),
        adapter.getMealPlans(),
        adapter.getChatMessages(),
      ]);

    expect(profile).toBeNull();
    expect(protocols).toEqual([]);
    expect(checkLogs).toEqual([]);
    expect(mealLogs).toEqual([]);
    expect(mealPlans).toEqual([]);
    expect(chatMessages).toEqual([]);
    expect(memoryStore.size).toBe(0);
  });
});
