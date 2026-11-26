import AsyncStorage from '@react-native-async-storage/async-storage';
import type { IHealthRepository } from '@/src/storage/repository';
import type {
  CareProtocol,
  ChatMessage,
  MealLog,
  MealPlan,
  MicronutrientItem,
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

const DEMO_DAYS_COUNT = 7;

const MISSED_CHECK_SLOTS: ReadonlySet<string> = new Set([
  '1:item_magie',
  '3:item_omega3',
  '6:item_omega3',
  '6:item_magie',
]);

interface DemoMealTemplate {
  mealType: MealLog['mealType'];
  hourUtc: string;
  description: string;
  recognizedFoods: string[];
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  fiberG: number;
  micronutrients: MicronutrientItem[];
  protocolCompatibilityNote?: string;
}

const DEMO_WEEK_MEALS: readonly (readonly DemoMealTemplate[])[] = [
  [
    {
      mealType: 'breakfast',
      hourUtc: '01:00:00.000Z',
      description: 'Phở bò tái chín ít bánh, thêm hành lá và giá đỗ',
      recognizedFoods: ['Bánh phở', 'Thịt bò tái chín', 'Giá đỗ', 'Hành lá'],
      calories: 480,
      proteinG: 30,
      carbsG: 56,
      fatG: 14,
      fiberG: 3,
      micronutrients: [
        { name: 'Sắt', amount: 4.2, unit: 'mg', dailyValuePercent: 23 },
        { name: 'Kẽm', amount: 4.8, unit: 'mg', dailyValuePercent: 44 },
        { name: 'Vitamin B12', amount: 2.1, unit: 'mcg', dailyValuePercent: 88 },
      ],
      protocolCompatibilityNote: 'Phù hợp dùng kèm Vitamin D3 1000 IU sau bữa sáng.',
    },
    {
      mealType: 'lunch',
      hourUtc: '05:30:00.000Z',
      description: 'Cơm gạo lứt ức gà áp chảo & bông cải xanh hấp',
      recognizedFoods: ['Cơm gạo lứt', 'Ức gà áp chảo', 'Bông cải xanh'],
      calories: 590,
      proteinG: 46,
      carbsG: 64,
      fatG: 15,
      fiberG: 8,
      micronutrients: [
        { name: 'Vitamin C', amount: 65, unit: 'mg', dailyValuePercent: 72 },
        { name: 'Magie', amount: 95, unit: 'mg', dailyValuePercent: 23 },
        { name: 'Kali', amount: 720, unit: 'mg', dailyValuePercent: 15 },
      ],
      protocolCompatibilityNote: 'Bữa trưa cân bằng, an toàn với dị ứng hải sản có vỏ.',
    },
    {
      mealType: 'dinner',
      hourUtc: '12:00:00.000Z',
      description: 'Cá hồi áp chảo sốt chanh leo & khoai lang nướng',
      recognizedFoods: ['Cá hồi Na Uy', 'Khoai lang', 'Chanh leo', 'Dầu oliu'],
      calories: 620,
      proteinG: 40,
      carbsG: 52,
      fatG: 26,
      fiberG: 7,
      micronutrients: [
        { name: 'Vitamin D', amount: 450, unit: 'IU', dailyValuePercent: 56 },
        { name: 'Omega-3', amount: 1800, unit: 'mg', dailyValuePercent: 112 },
        { name: 'Vitamin C', amount: 32, unit: 'mg', dailyValuePercent: 36 },
      ],
    },
    {
      mealType: 'snack',
      hourUtc: '08:30:00.000Z',
      description: 'Sữa chua Hy Lạp không đường, hạt chia & việt quất',
      recognizedFoods: ['Sữa chua Hy Lạp', 'Hạt chia', 'Việt quất'],
      calories: 240,
      proteinG: 14,
      carbsG: 24,
      fatG: 9,
      fiberG: 5,
      micronutrients: [
        { name: 'Canxi', amount: 180, unit: 'mg', dailyValuePercent: 14 },
        { name: 'Magie', amount: 55, unit: 'mg', dailyValuePercent: 13 },
      ],
    },
  ],
  [
    {
      mealType: 'breakfast',
      hourUtc: '01:00:00.000Z',
      description: 'Bánh mì nguyên cám trứng ốp la & quả bơ',
      recognizedFoods: ['Bánh mì nguyên cám', 'Trứng gà', 'Quả bơ'],
      calories: 460,
      proteinG: 22,
      carbsG: 44,
      fatG: 21,
      fiberG: 6,
      micronutrients: [
        { name: 'Vitamin D', amount: 85, unit: 'IU', dailyValuePercent: 11 },
        { name: 'Kali', amount: 520, unit: 'mg', dailyValuePercent: 11 },
      ],
    },
    {
      mealType: 'lunch',
      hourUtc: '05:30:00.000Z',
      description: 'Bún thịt nạc nướng, chả giò chay & rau sống',
      recognizedFoods: ['Bún tươi', 'Thịt heo nạc nướng', 'Xà lách', 'Đậu phộng'],
      calories: 610,
      proteinG: 34,
      carbsG: 72,
      fatG: 19,
      fiberG: 6,
      micronutrients: [
        { name: 'Vitamin C', amount: 28, unit: 'mg', dailyValuePercent: 31 },
        { name: 'Kẽm', amount: 3.1, unit: 'mg', dailyValuePercent: 28 },
      ],
    },
    {
      mealType: 'dinner',
      hourUtc: '12:00:00.000Z',
      description: 'Canh chua cá lóc, rau muống xào tỏi & cơm trắng',
      recognizedFoods: ['Cá lóc', 'Cà chua', 'Rau muống', 'Cơm trắng'],
      calories: 560,
      proteinG: 36,
      carbsG: 68,
      fatG: 15,
      fiberG: 7,
      micronutrients: [
        { name: 'Sắt', amount: 3.6, unit: 'mg', dailyValuePercent: 20 },
        { name: 'Vitamin C', amount: 48, unit: 'mg', dailyValuePercent: 53 },
      ],
    },
    {
      mealType: 'snack',
      hourUtc: '08:30:00.000Z',
      description: 'Chuối chín & 20g hạnh nhân rang',
      recognizedFoods: ['Chuối', 'Hạnh nhân'],
      calories: 230,
      proteinG: 6,
      carbsG: 28,
      fatG: 11,
      fiberG: 4,
      micronutrients: [
        { name: 'Magie', amount: 82, unit: 'mg', dailyValuePercent: 20 },
        { name: 'Kali', amount: 460, unit: 'mg', dailyValuePercent: 10 },
      ],
    },
  ],
  [
    {
      mealType: 'breakfast',
      hourUtc: '01:00:00.000Z',
      description: 'Cháo yến mạch thịt heo bằm & hành lá',
      recognizedFoods: ['Yến mạch', 'Thịt heo nạc bằm', 'Hành lá'],
      calories: 420,
      proteinG: 24,
      carbsG: 54,
      fatG: 11,
      fiberG: 6,
      micronutrients: [
        { name: 'Magie', amount: 74, unit: 'mg', dailyValuePercent: 18 },
        { name: 'Sắt', amount: 2.8, unit: 'mg', dailyValuePercent: 16 },
      ],
    },
    {
      mealType: 'lunch',
      hourUtc: '05:30:00.000Z',
      description: 'Cơm gạo lứt thịt bò xào bông cải xanh & cà rốt',
      recognizedFoods: ['Cơm gạo lứt', 'Thịt bò nạc', 'Bông cải xanh', 'Cà rốt'],
      calories: 650,
      proteinG: 42,
      carbsG: 70,
      fatG: 21,
      fiberG: 8,
      micronutrients: [
        { name: 'Sắt', amount: 5.1, unit: 'mg', dailyValuePercent: 28 },
        { name: 'Kẽm', amount: 5.5, unit: 'mg', dailyValuePercent: 50 },
        { name: 'Vitamin C', amount: 58, unit: 'mg', dailyValuePercent: 64 },
      ],
    },
    {
      mealType: 'dinner',
      hourUtc: '12:00:00.000Z',
      description: 'Đậu hũ non hấp trứng, canh bí đỏ & cơm',
      recognizedFoods: ['Đậu hũ non', 'Trứng gà', 'Bí đỏ', 'Cơm trắng'],
      calories: 520,
      proteinG: 28,
      carbsG: 62,
      fatG: 17,
      fiberG: 6,
      micronutrients: [
        { name: 'Canxi', amount: 210, unit: 'mg', dailyValuePercent: 16 },
        { name: 'Vitamin A', amount: 420, unit: 'mcg', dailyValuePercent: 47 },
      ],
    },
    {
      mealType: 'snack',
      hourUtc: '08:30:00.000Z',
      description: 'Sinh tố bơ sữa hạt óc chó không đường',
      recognizedFoods: ['Quả bơ', 'Sữa hạt óc chó'],
      calories: 280,
      proteinG: 7,
      carbsG: 22,
      fatG: 18,
      fiberG: 6,
      micronutrients: [{ name: 'Kali', amount: 540, unit: 'mg', dailyValuePercent: 11 }],
    },
  ],
  [
    {
      mealType: 'breakfast',
      hourUtc: '01:00:00.000Z',
      description: 'Bún bò Huế thịt nạc ít béo',
      recognizedFoods: ['Bún sợi to', 'Thịt bò nạc', 'Rau thơm', 'Hành tây'],
      calories: 540,
      proteinG: 34,
      carbsG: 64,
      fatG: 16,
      fiberG: 4,
      micronutrients: [
        { name: 'Sắt', amount: 4.5, unit: 'mg', dailyValuePercent: 25 },
        { name: 'Kẽm', amount: 4.2, unit: 'mg', dailyValuePercent: 38 },
      ],
    },
    {
      mealType: 'lunch',
      hourUtc: '05:30:00.000Z',
      description: 'Cơm gà xé Hội An & gỏi bắp cải rau răm',
      recognizedFoods: ['Cơm nghệ', 'Thịt gà xé', 'Bắp cải', 'Rau răm'],
      calories: 620,
      proteinG: 40,
      carbsG: 72,
      fatG: 18,
      fiberG: 5,
      micronutrients: [
        { name: 'Vitamin C', amount: 34, unit: 'mg', dailyValuePercent: 38 },
        { name: 'Kali', amount: 590, unit: 'mg', dailyValuePercent: 13 },
      ],
    },
    {
      mealType: 'dinner',
      hourUtc: '12:00:00.000Z',
      description: 'Cá thu kho nhạt, cải thìa luộc & cơm gạo lứt',
      recognizedFoods: ['Cá thu', 'Cải thìa', 'Cơm gạo lứt'],
      calories: 580,
      proteinG: 38,
      carbsG: 62,
      fatG: 19,
      fiberG: 7,
      micronutrients: [
        { name: 'Vitamin D', amount: 380, unit: 'IU', dailyValuePercent: 48 },
        { name: 'Canxi', amount: 190, unit: 'mg', dailyValuePercent: 15 },
      ],
    },
    {
      mealType: 'snack',
      hourUtc: '08:30:00.000Z',
      description: 'Cam sành tươi & 15g hạt óc chó',
      recognizedFoods: ['Cam sành', 'Hạt óc chó'],
      calories: 210,
      proteinG: 5,
      carbsG: 22,
      fatG: 12,
      fiberG: 4,
      micronutrients: [
        { name: 'Vitamin C', amount: 72, unit: 'mg', dailyValuePercent: 80 },
      ],
    },
  ],
  [
    {
      mealType: 'breakfast',
      hourUtc: '01:00:00.000Z',
      description: 'Xôi đậu xanh & ruốc thịt heo nạc',
      recognizedFoods: ['Gạo nếp', 'Đậu xanh', 'Ruốc thịt nạc'],
      calories: 490,
      proteinG: 22,
      carbsG: 74,
      fatG: 11,
      fiberG: 5,
      micronutrients: [{ name: 'Magie', amount: 68, unit: 'mg', dailyValuePercent: 16 }],
    },
    {
      mealType: 'lunch',
      hourUtc: '05:30:00.000Z',
      description: 'Mì Ý sốt bò bằm cà chua & salad dầu oliu',
      recognizedFoods: ['Mì Ý', 'Thịt bò bằm', 'Cà chua', 'Xà lách'],
      calories: 660,
      proteinG: 36,
      carbsG: 78,
      fatG: 22,
      fiberG: 6,
      micronutrients: [
        { name: 'Sắt', amount: 4.4, unit: 'mg', dailyValuePercent: 24 },
        { name: 'Vitamin C', amount: 26, unit: 'mg', dailyValuePercent: 29 },
      ],
    },
    {
      mealType: 'dinner',
      hourUtc: '12:00:00.000Z',
      description: 'Gỏi cuốn thịt heo luộc, bún & rau thơm (không tôm)',
      recognizedFoods: ['Bánh tráng', 'Thịt heo luộc', 'Xà lách', 'Dưa leo'],
      calories: 480,
      proteinG: 30,
      carbsG: 58,
      fatG: 14,
      fiberG: 6,
      micronutrients: [{ name: 'Kali', amount: 480, unit: 'mg', dailyValuePercent: 10 }],
      protocolCompatibilityNote:
        'Đã thay nhân tôm bằng thịt nạc để tránh dị ứng hải sản có vỏ.',
    },
    {
      mealType: 'snack',
      hourUtc: '08:30:00.000Z',
      description: 'Sữa đậu nành ít đường & 1 quả táo đỏ',
      recognizedFoods: ['Sữa đậu nành', 'Táo'],
      calories: 210,
      proteinG: 10,
      carbsG: 28,
      fatG: 6,
      fiberG: 4,
      micronutrients: [{ name: 'Canxi', amount: 150, unit: 'mg', dailyValuePercent: 12 }],
    },
  ],
  [
    {
      mealType: 'breakfast',
      hourUtc: '01:00:00.000Z',
      description: 'Phở gà ta thịt ức bỏ da',
      recognizedFoods: ['Bánh phở', 'Thịt ức gà', 'Hành lá', 'Rau mùi'],
      calories: 450,
      proteinG: 32,
      carbsG: 54,
      fatG: 11,
      fiberG: 3,
      micronutrients: [{ name: 'Kẽm', amount: 2.9, unit: 'mg', dailyValuePercent: 26 }],
    },
    {
      mealType: 'lunch',
      hourUtc: '05:30:00.000Z',
      description: 'Cơm tấm sườn nạc nướng mật ong & dưa leo cà chua',
      recognizedFoods: ['Cơm tấm', 'Sườn nạc nướng', 'Dưa leo', 'Cà chua'],
      calories: 680,
      proteinG: 40,
      carbsG: 80,
      fatG: 21,
      fiberG: 4,
      micronutrients: [
        { name: 'Vitamin C', amount: 22, unit: 'mg', dailyValuePercent: 24 },
        { name: 'Kẽm', amount: 3.8, unit: 'mg', dailyValuePercent: 35 },
      ],
    },
    {
      mealType: 'dinner',
      hourUtc: '12:00:00.000Z',
      description: 'Cá hồi áp chảo măng tây & khoai tây nghiền',
      recognizedFoods: ['Cá hồi', 'Măng tây', 'Khoai tây'],
      calories: 610,
      proteinG: 40,
      carbsG: 50,
      fatG: 26,
      fiberG: 6,
      micronutrients: [
        { name: 'Vitamin D', amount: 430, unit: 'IU', dailyValuePercent: 54 },
        { name: 'Kali', amount: 810, unit: 'mg', dailyValuePercent: 17 },
      ],
    },
    {
      mealType: 'snack',
      hourUtc: '08:30:00.000Z',
      description: 'Sữa chua nha đam & 15g hạt bí xanh',
      recognizedFoods: ['Sữa chua', 'Nha đam', 'Hạt bí xanh'],
      calories: 220,
      proteinG: 11,
      carbsG: 24,
      fatG: 9,
      fiberG: 3,
      micronutrients: [{ name: 'Magie', amount: 90, unit: 'mg', dailyValuePercent: 21 }],
    },
  ],
  [
    {
      mealType: 'breakfast',
      hourUtc: '01:00:00.000Z',
      description: 'Phở bò tái nạm vừa bánh & nhiều hành giá',
      recognizedFoods: ['Bánh phở', 'Thịt bò tái nạm', 'Giá đỗ', 'Hành lá'],
      calories: 510,
      proteinG: 32,
      carbsG: 58,
      fatG: 16,
      fiberG: 3,
      micronutrients: [
        { name: 'Sắt', amount: 4.6, unit: 'mg', dailyValuePercent: 26 },
        { name: 'Kẽm', amount: 4.9, unit: 'mg', dailyValuePercent: 45 },
      ],
      protocolCompatibilityNote:
        'Bổ sung đủ đạm sáng, hợp lý để uống Vitamin D3 1000 IU.',
    },
    {
      mealType: 'lunch',
      hourUtc: '05:30:00.000Z',
      description: 'Cơm gạo lứt ức gà sốt tiêu đen & cải thìa luộc',
      recognizedFoods: ['Cơm gạo lứt', 'Ức gà', 'Cải thìa'],
      calories: 600,
      proteinG: 48,
      carbsG: 65,
      fatG: 15,
      fiberG: 8,
      micronutrients: [
        { name: 'Vitamin C', amount: 44, unit: 'mg', dailyValuePercent: 49 },
        { name: 'Canxi', amount: 185, unit: 'mg', dailyValuePercent: 14 },
        { name: 'Magie', amount: 105, unit: 'mg', dailyValuePercent: 25 },
      ],
      protocolCompatibilityNote: 'Nên dùng Omega-3 1000mg ngay sau bữa trưa này.',
    },
    {
      mealType: 'dinner',
      hourUtc: '12:00:00.000Z',
      description: 'Cá hồi áp chảo dầu oliu, bí ngòi nướng & khoai lang',
      recognizedFoods: ['Cá hồi', 'Bí ngòi', 'Khoai lang', 'Dầu oliu'],
      calories: 620,
      proteinG: 42,
      carbsG: 52,
      fatG: 25,
      fiberG: 7,
      micronutrients: [
        { name: 'Vitamin D', amount: 460, unit: 'IU', dailyValuePercent: 58 },
        { name: 'Kali', amount: 790, unit: 'mg', dailyValuePercent: 17 },
      ],
      protocolCompatibilityNote: 'Giàu chất béo tốt và kali, không chứa hải sản có vỏ.',
    },
    {
      mealType: 'snack',
      hourUtc: '08:30:00.000Z',
      description: 'Sinh tố chuối yến mạch & hạt chia',
      recognizedFoods: ['Chuối', 'Yến mạch', 'Hạt chia'],
      calories: 260,
      proteinG: 10,
      carbsG: 38,
      fatG: 8,
      fiberG: 6,
      micronutrients: [
        { name: 'Magie', amount: 96, unit: 'mg', dailyValuePercent: 23 },
        { name: 'Sắt', amount: 2.2, unit: 'mg', dailyValuePercent: 12 },
      ],
    },
  ],
];

function padTwoDigits(value: number): string {
  return String(value).padStart(2, '0');
}

export function formatDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = padTwoDigits(date.getMonth() + 1);
  const day = padTwoDigits(date.getDate());
  return `${year}-${month}-${day}`;
}

export function getPastDateKeys(
  daysCount: number,
  referenceDate: Date = new Date()
): string[] {
  const keys: string[] = [];
  for (let offset = daysCount - 1; offset >= 0; offset -= 1) {
    const target = new Date(referenceDate);
    target.setDate(referenceDate.getDate() - offset);
    keys.push(formatDateKey(target));
  }
  return keys;
}

function buildDemoProfile(nowIso: string): UserProfile {
  return {
    id: 'profile_demo_01',
    name: 'Nguyễn Minh',
    age: 28,
    sex: 'male',
    heightCm: 170,
    weightKg: 65,
    activityLevel: 'moderate',
    goal: 'wellness',
    allergies: ['Hải sản có vỏ'],
    conditions: [],
    notificationsEnabled: true,
    updatedAt: nowIso,
  };
}

function buildDemoProtocol(startDateKey: string): CareProtocol {
  return {
    id: 'protocol_demo_01',
    title: 'Phác đồ Phục hồi & Tăng đề kháng 14 ngày',
    summary:
      'Bổ sung vi chất thiết yếu hỗ trợ miễn dịch, cải thiện chất lượng giấc ngủ và duy trì năng lượng ổn định hằng ngày.',
    durationDays: 14,
    createdAt: `${startDateKey}T07:00:00.000Z`,
    isActive: true,
    items: [
      {
        id: 'item_vit_d3',
        name: 'Vitamin D3 1000 IU',
        dosage: '1 viên (1000 IU)',
        timeOfDay: '08:00',
        timingNote: 'Ngay sau ăn sáng có chất béo lành mạnh',
        interactionNote: 'Nên uống buổi sáng để tránh ảnh hưởng nhịp ngủ ban đêm.',
        reminderEnabled: true,
      },
      {
        id: 'item_omega3',
        name: 'Omega-3 1000mg',
        dosage: '1 viên (EPA/DHA 1000mg)',
        timeOfDay: '12:30',
        timingNote: 'Trong hoặc ngay sau bữa trưa',
        interactionNote: 'Chọn dầu cá tinh khiết, kiểm tra nhãn không chứa nhuyễn thể.',
        reminderEnabled: true,
      },
      {
        id: 'item_magie',
        name: 'Magie Glycinate 200mg',
        dosage: '1 viên (200mg)',
        timeOfDay: '21:00',
        timingNote: 'Trước khi đi ngủ 45 phút',
        interactionNote: 'Cách xa viên bổ sung kẽm hoặc canxi liều cao tối thiểu 2 giờ.',
        reminderEnabled: true,
      },
    ],
  };
}

function buildDemoCheckLogs(
  protocol: CareProtocol,
  dateKeys: string[]
): ProtocolCheckLog[] {
  return dateKeys.flatMap((date, dayIndex) =>
    protocol.items.map((item) => {
      const isCompleted = !MISSED_CHECK_SLOTS.has(`${dayIndex}:${item.id}`);
      return {
        id: `check_${date}_${item.id}`,
        protocolId: protocol.id,
        itemId: item.id,
        date,
        completed: isCompleted,
        completedAt: isCompleted ? `${date}T${item.timeOfDay}:00.000Z` : undefined,
      };
    })
  );
}

function buildDemoMealLogs(dateKeys: string[]): MealLog[] {
  return dateKeys.flatMap((date, dayIndex) => {
    const dayTemplates = DEMO_WEEK_MEALS[dayIndex % DEMO_WEEK_MEALS.length];
    return dayTemplates.map((meal, mealIndex) => ({
      id: `meal_${date}_${mealIndex}`,
      date,
      mealType: meal.mealType,
      description: meal.description,
      recognizedFoods: meal.recognizedFoods,
      calories: meal.calories,
      proteinG: meal.proteinG,
      carbsG: meal.carbsG,
      fatG: meal.fatG,
      fiberG: meal.fiberG,
      micronutrients: meal.micronutrients,
      protocolCompatibilityNote: meal.protocolCompatibilityNote,
      createdAt: `${date}T${meal.hourUtc}`,
    }));
  });
}

function buildDemoMealPlan(nowIso: string): MealPlan {
  return {
    id: 'mealplan_demo_01',
    title: 'Thực đơn cân bằng 1 ngày (Phục hồi & Đề kháng)',
    durationDays: 1,
    createdAt: nowIso,
    days: [
      {
        dayNumber: 1,
        label: 'Ngày 1 — Năng lượng bền vững (Không hải sản có vỏ)',
        meals: [
          {
            mealType: 'breakfast',
            title: 'Phở bò tái nạm & giá đỗ',
            description: '1 tô vừa ít bánh phở, nhiều rau thơm và 1 ly nước lọc ấm.',
            calories: 510,
            proteinG: 32,
            carbsG: 58,
            fatG: 16,
            fiberG: 3,
          },
          {
            mealType: 'lunch',
            title: 'Cơm gạo lứt ức gà áp chảo & bông cải xanh',
            description:
              '150g ức gà ướp thảo mộc, 1 chén cơm gạo lứt, 150g bông cải hấp.',
            calories: 620,
            proteinG: 48,
            carbsG: 66,
            fatG: 16,
            fiberG: 8,
          },
          {
            mealType: 'dinner',
            title: 'Cá hồi áp chảo & khoai lang nướng',
            description:
              '150g cá hồi áp chảo dầu oliu, 150g khoai lang và salad rau xanh.',
            calories: 640,
            proteinG: 42,
            carbsG: 54,
            fatG: 26,
            fiberG: 7,
          },
          {
            mealType: 'snack',
            title: 'Sữa chua Hy Lạp, hạt chia & chuối',
            description:
              '1 hũ sữa chua Hy Lạp không đường, 1 thìa hạt chia và 1 quả chuối.',
            calories: 270,
            proteinG: 14,
            carbsG: 34,
            fatG: 9,
            fiberG: 6,
          },
        ],
      },
    ],
  };
}

function buildDemoChatMessages(nowIso: string): ChatMessage[] {
  return [
    {
      id: 'chat_welcome_01',
      role: 'assistant',
      createdAt: nowIso,
      content:
        'Xin chào Nguyễn Minh! Tôi là trợ lý dinh dưỡng & chăm sóc sức khỏe AgentCare.\n\n' +
        'Tôi đã ghi nhận hồ sơ của bạn (BMI cân đối, mục tiêu duy trì sức khỏe, lưu ý dị ứng Hải sản có vỏ) cùng Phác đồ Phục hồi & Tăng đề kháng 14 ngày đang kích hoạt.\n\n' +
        'Bạn có thể chia sẻ triệu chứng, thói quen sinh hoạt hoặc yêu cầu gợi ý thực đơn và phác đồ mới bất cứ lúc nào.\n\n' +
        '⚠️ Lưu ý y khoa: Các gợi ý từ AgentCare chỉ mang tính chất tham khảo về dinh dưỡng và lối sống, không thay thế chẩn đoán hay chỉ định điều trị của bác sĩ chuyên khoa.',
    },
  ];
}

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
    const now = new Date();
    const nowIso = now.toISOString();
    const dateKeys = getPastDateKeys(DEMO_DAYS_COUNT, now);

    const profile = buildDemoProfile(nowIso);
    const protocol = buildDemoProtocol(dateKeys[0]);
    const checkLogs = buildDemoCheckLogs(protocol, dateKeys);
    const mealLogs = buildDemoMealLogs(dateKeys);
    const mealPlan = buildDemoMealPlan(nowIso);
    const chatMessages = buildDemoChatMessages(nowIso);

    await Promise.all([
      this.saveProfile(profile),
      this.saveProtocols([protocol]),
      this.saveCheckLogs(checkLogs),
      this.saveMealLogs(mealLogs),
      this.saveMealPlans([mealPlan]),
      this.saveChatMessages(chatMessages),
    ]);
  }

  async clearAllData(): Promise<void> {
    await AsyncStorage.multiRemove(Object.values(KEYS));
  }
}

export const healthRepository: IHealthRepository = new LocalStorageAdapter();
