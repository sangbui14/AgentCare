import type {
  ActivityLevel,
  BiologicalSex,
  HealthGoal,
  HealthMetrics,
  UserProfile,
} from '@/src/types/health';

const ACTIVITY_MULTIPLIERS: Record<ActivityLevel, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  very_active: 1.9,
};

/**
 * Calculate Body Mass Index (BMI) rounded to 1 decimal place.
 */
export function calculateBMI(weightKg: number, heightCm: number): number {
  if (heightCm <= 0 || weightKg <= 0) return 0;
  const heightM = heightCm / 100;
  return Math.round((weightKg / (heightM * heightM)) * 10) / 10;
}

/**
 * Classify BMI category in Vietnamese (Asian-adapted / WHO reference).
 */
export function classifyBMI(bmi: number): string {
  if (bmi <= 0) return 'Chưa xác định';
  if (bmi < 18.5) return 'Thiếu cân';
  if (bmi < 23) return 'Bình thường';
  if (bmi < 25) return 'Thừa cân';
  return 'Béo phì';
}

/**
 * Calculate Basal Metabolic Rate (BMR) using Mifflin-St Jeor equation.
 */
export function calculateBMR(
  weightKg: number,
  heightCm: number,
  age: number,
  sex: BiologicalSex
): number {
  const base = 10 * weightKg + 6.25 * heightCm - 5 * age;
  return Math.round(sex === 'male' ? base + 5 : base - 161);
}

/**
 * Calculate Total Daily Energy Expenditure (TDEE).
 */
export function calculateTDEE(bmr: number, activityLevel: ActivityLevel): number {
  return Math.round(bmr * ACTIVITY_MULTIPLIERS[activityLevel]);
}

/**
 * Compute full health metrics and daily macro targets for a user profile.
 */
export function calculateHealthMetrics(profile: UserProfile): HealthMetrics {
  const bmi = calculateBMI(profile.weightKg, profile.heightCm);
  const bmiCategory = classifyBMI(bmi);
  const bmr = calculateBMR(profile.weightKg, profile.heightCm, profile.age, profile.sex);
  const tdee = calculateTDEE(bmr, profile.activityLevel);

  const goalAdjustments: Record<HealthGoal, number> = {
    wellness: 0,
    fat_loss: -400,
    muscle_gain: 300,
    recovery: 150,
  };

  const targetCalories = Math.max(1200, tdee + goalAdjustments[profile.goal]);
  const proteinRatio = profile.goal === 'muscle_gain' ? 0.3 : 0.25;
  const fatRatio = 0.25;
  const carbsRatio = 1 - proteinRatio - fatRatio;

  return {
    bmi,
    bmiCategory,
    bmr,
    tdee,
    targets: {
      calories: targetCalories,
      proteinG: Math.round((targetCalories * proteinRatio) / 4),
      carbsG: Math.round((targetCalories * carbsRatio) / 4),
      fatG: Math.round((targetCalories * fatRatio) / 9),
      fiberG: profile.sex === 'male' ? 30 : 25,
    },
  };
}
