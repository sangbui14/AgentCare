/// <reference types="jest" />
import {
  calculateBMI,
  calculateBMR,
  calculateHealthMetrics,
  classifyBMI,
} from '@/src/utils/healthCalculator';
/// <reference types="jest" />
import { buildProtocolSheetCsv, UTF8_BOM } from '@/src/services/sheetExportService';
import type { CareProtocol, UserProfile } from '@/src/types/health';

describe('healthCalculator', () => {
  it('computes BMI and Vietnamese classification', () => {
    const bmi = calculateBMI(65, 170);
    expect(bmi).toBe(22.5);
    expect(classifyBMI(bmi)).toBe('Bình thường');
  });

  it('computes BMR using Mifflin-St Jeor and full health metrics', () => {
    const bmr = calculateBMR(65, 170, 28, 'male');
    expect(bmr).toBe(1578);

    const profile: UserProfile = {
      id: 'u1',
      name: 'Minh',
      age: 28,
      sex: 'male',
      heightCm: 170,
      weightKg: 65,
      activityLevel: 'moderate',
      goal: 'wellness',
      allergies: [],
      conditions: [],
      notificationsEnabled: true,
      updatedAt: '2026-11-26T00:00:00.000Z',
    };

    const metrics = calculateHealthMetrics(profile);
    expect(metrics.tdee).toBe(2446);
    expect(metrics.targets.calories).toBe(2446);
  });
});

describe('sheetExportService', () => {
  it('prepends UTF-8 BOM for Vietnamese CSV export', () => {
    const protocol: CareProtocol = {
      id: 'p1',
      title: 'Phác đồ Phục hồi',
      summary: 'Bổ sung vi chất',
      durationDays: 14,
      createdAt: '2026-11-26T00:00:00.000Z',
      isActive: true,
      items: [
        {
          id: 'i1',
          name: 'Vitamin D3',
          dosage: '1000 IU',
          timeOfDay: '08:00',
          timingNote: 'Sau ăn sáng',
          reminderEnabled: true,
        },
      ],
    };

    const csv = buildProtocolSheetCsv(
      protocol,
      ['2026-11-26'],
      [
        {
          id: 'c1',
          protocolId: 'p1',
          itemId: 'i1',
          date: '2026-11-26',
          completed: true,
        },
      ]
    );

    expect(csv.startsWith(UTF8_BOM)).toBe(true);
    expect(csv).toContain('Vitamin D3');
    expect(csv).toContain('Đã uống');
  });
});
