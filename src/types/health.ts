export type BiologicalSex = 'male' | 'female';

export type ActivityLevel =
  | 'sedentary'
  | 'light'
  | 'moderate'
  | 'active'
  | 'very_active';

export type HealthGoal =
  | 'wellness'
  | 'fat_loss'
  | 'muscle_gain'
  | 'recovery';

export interface UserProfile {
  id: string;
  name: string;
  age: number;
  sex: BiologicalSex;
  heightCm: number;
  weightKg: number;
  activityLevel: ActivityLevel;
  goal: HealthGoal;
  allergies: string[];
  conditions: string[];
  geminiApiKey?: string;
  notificationsEnabled: boolean;
  updatedAt: string;
}

export interface MacroTargets {
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  fiberG: number;
}

export interface HealthMetrics {
  bmi: number;
  bmiCategory: string;
  bmr: number;
  tdee: number;
  targets: MacroTargets;
}

export interface ProtocolItem {
  id: string;
  name: string;
  dosage: string;
  timeOfDay: string;        // e.g., "07:30", "12:30", "21:00"
  timingNote: string;       // e.g., "Sau ăn sáng"
  interactionNote?: string;
  reminderEnabled: boolean;
  notificationId?: string;
}

export interface CareProtocol {
  id: string;
  title: string;
  summary: string;
  durationDays: number;
  createdAt: string;
  isActive: boolean;
  items: ProtocolItem[];
}

export interface ProtocolCheckLog {
  id: string;
  protocolId: string;
  itemId: string;
  date: string;             // YYYY-MM-DD
  completed: boolean;
  completedAt?: string;
}

export interface MicronutrientItem {
  name: string;             // e.g., "Vitamin C", "Sắt", "Magie"
  amount: number;
  unit: string;             // e.g., "mg", "mcg", "IU"
  dailyValuePercent: number;
}

export interface MealLog {
  id: string;
  date: string;             // YYYY-MM-DD
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  description: string;
  imageUri?: string;
  recognizedFoods: string[];
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  fiberG: number;
  micronutrients: MicronutrientItem[];
  protocolCompatibilityNote?: string;
  createdAt: string;
}

export interface MealPlanDay {
  dayNumber: number;
  label: string;
  meals: {
    mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
    title: string;
    description: string;
    calories: number;
    proteinG: number;
    carbsG: number;
    fatG: number;
    fiberG: number;
  }[];
}

export interface MealPlan {
  id: string;
  title: string;
  durationDays: 1 | 3 | 7;
  createdAt: string;
  days: MealPlanDay[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt: string;
  suggestedProtocol?: Omit<CareProtocol, 'id' | 'createdAt' | 'isActive'>;
}
