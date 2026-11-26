import type { CareProtocol, MealLog, MealPlan, UserProfile } from '@/src/types/health';

export const MEDICAL_DISCLAIMER_VI =
  'Lưu ý: AgentCare chỉ cung cấp thông tin tham khảo về dinh dưỡng và lối sống, không thay thế chẩn đoán hay đơn thuốc của bác sĩ. Nếu có triệu chứng cấp tính hoặc nghiêm trọng, hãy đến cơ sở y tế gần nhất.';

export interface ConsultationResponse {
  reply: string;
  suggestedProtocol?: Omit<CareProtocol, 'id' | 'createdAt' | 'isActive'>;
}

export async function consultHealthAgent(
  _userMessage: string,
  _profile: UserProfile | null,
  _apiKey?: string
): Promise<ConsultationResponse> {
  // TODO: Implement Gemini 2.5 Flash consultation + Vietnamese Demo Fallback Engine
  return {
    reply: `${MEDICAL_DISCLAIMER_VI}\n\n(Chế độ Demo) Đã tiếp nhận câu hỏi của bạn.`,
  };
}

export async function analyzeMeal(
  _input: { description?: string; imageBase64?: string; mimeType?: string },
  _activeProtocol: CareProtocol | null,
  _apiKey?: string
): Promise<Omit<MealLog, 'id' | 'date' | 'mealType' | 'createdAt'>> {
  // TODO: Implement Gemini 2.5 Flash Vision/Text meal analyzer + Demo Fallback
  return {
    description: _input.description ?? 'Bữa ăn mẫu',
    recognizedFoods: ['Cơm trắng', 'Ức gà áp chảo', 'Rau luộc'],
    calories: 520,
    proteinG: 38,
    carbsG: 58,
    fatG: 12,
    fiberG: 6,
    micronutrients: [
      { name: 'Vitamin C', amount: 25, unit: 'mg', dailyValuePercent: 28 },
    ],
    protocolCompatibilityNote: 'Phù hợp với phác đồ hiện tại.',
  };
}

export async function generateMealPlan(
  durationDays: 1 | 3 | 7,
  _profile: UserProfile | null,
  _activeProtocol: CareProtocol | null,
  _apiKey?: string
): Promise<Omit<MealPlan, 'id' | 'createdAt'>> {
  // TODO: Implement Gemini 2.5 Flash Vietnamese meal planner + Demo Fallback
  return {
    title: `Thực đơn ${durationDays} ngày (Mẫu)`,
    durationDays,
    days: [],
  };
}
