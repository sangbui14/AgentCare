# AgentCare — Trợ lý AI Dinh dưỡng & Sức khỏe

**AgentCare** là ứng dụng di động tập trung cho nền tảng **Android**, được xây dựng bằng **React Native (Expo SDK 57 + Expo Router + TypeScript)** và **Android Studio (Expo Prebuild)**.

## 5 Trụ cột Chức năng

1. **Tư vấn Sức khỏe & Tự động Sinh Phác đồ (`chat.tsx`)**: Hội thoại tiếng Việt phân tích triệu chứng dựa trên chỉ số cơ thể (BMI, BMR, TDEE, dị ứng) và đề xuất `CareProtocol` có cấu trúc.
2. **Bảng Phác đồ Tương tác & Nhắc nhở Android (`protocol.tsx`)**: Checklist hàng ngày, bảng Sheet tuần, xuất CSV chuẩn UTF-8 BOM (`\uFEFF`) và nhắc nhở local (`expo-notifications`).
3. **Phân tích Dinh dưỡng Bữa ăn (`meals.tsx`)**: Phân tích món ăn từ mô tả chữ hoặc ảnh (Calories, Macros, Vi chất %DV) và đối chiếu mức độ tương thích với phác đồ.
4. **Tạo Thực đơn Phù hợp Liệu trình (`meals.tsx`)**: Sinh thực đơn 1 / 3 / 7 ngày món Việt theo mục tiêu calories và phác đồ đang theo.
5. **Biểu đồ Trực quan (`index.tsx`)**: Vòng tròn Calories/Macros, biểu đồ Calories 7 ngày so với TDEE, tiến độ tuân thủ phác đồ và thanh tiến độ vi chất.

---

## Tech Stack

- **Mobile / UI**: React Native (`0.86.3`), Expo (`~57.0.34`), Expo Router, TypeScript (`strict: true`), `react-native-svg`, `lucide-react-native`
- **AI & Services**: Google Gemini 2.5 Flash (kèm Vietnamese Demo Fallback Engine), `expo-notifications`, `expo-image-picker`, `expo-file-system`, `expo-sharing`
- **State & Storage**: React Context (`AppContext.tsx`) + Repository Pattern (`IHealthRepository`) + `@react-native-async-storage/async-storage`
- **Testing & Code Quality**: Jest (`ts-jest`), ESLint 9 (`eslint-config-expo`), Prettier (`eslint-config-prettier`)
- **Android Native & VCS**: Expo Prebuild (`com.agentcare.app`), Android Studio, Git + GitHub

---

## Cấu trúc Dự án Hiện tại

```text
AgentCare/
├── app/                              # Expo Router (file-based routing)
│   ├── _layout.tsx                   # Root layout (SafeAreaProvider, AppProvider, Stack)
│   └── (tabs)/                       # 5 tab chính
│       ├── _layout.tsx               # Bottom Tab Navigator
│       ├── index.tsx                 # Tổng quan (Dashboard & Biểu đồ)
│       ├── chat.tsx                  # Chuyên gia AI
│       ├── protocol.tsx              # Phác đồ & Bảng Sheet
│       ├── meals.tsx                 # Bữa ăn & Thực đơn
│       └── profile.tsx               # Hồ sơ & Cài đặt
├── src/
│   ├── types/health.ts               # Core TypeScript schemas
│   ├── constants/theme.ts            # Design System (màu sắc, spacing, radius)
│   ├── context/AppContext.tsx        # State tập trung cho 5 tab
│   ├── utils/healthCalculator.ts     # Tính BMI, BMR (Mifflin-St Jeor), TDEE, Macros
│   ├── storage/
│   │   ├── repository.ts             # Interface IHealthRepository
│   │   └── localAdapter.ts           # AsyncStorage adapter
│   ├── services/
│   │   ├── geminiService.ts          # Gemini 2.5 Flash + Demo Fallback
│   │   ├── notificationService.ts    # Android local notifications
│   │   └── sheetExportService.ts     # Xuất CSV UTF-8 BOM
│   └── components/charts/            # 4 SVG chart components (react-native-svg)
├── __tests__/                        # Jest unit tests (ts-jest)
├── docs/
│   └── ANDROID_STUDIO_SETUP.md       # Hướng dẫn Android Studio, AVD & build APK
├── AGENTS.md                         # Hướng dẫn & quy tắc cho Coding Agent
├── CHANGELOG.md                      # Lịch sử phiên bản
├── app.json                          # Cấu hình Expo & quyền Android Native
├── eslint.config.js                  # Cấu hình ESLint 9 flat config
├── .prettierrc                       # Cấu hình Prettier
├── jest.config.js                    # Cấu hình Jest
├── package.json                      # Dependencies & scripts
└── tsconfig.json                     # Cấu hình TypeScript strict + @/* alias
```

---

## Cài đặt & Kiểm thử

```bash
# Cài đặt dependencies
npm install

# Chạy kiểm tra toàn bộ: TypeScript + ESLint + Prettier + Jest
npm run check

# Các lệnh kiểm tra riêng lẻ
npm run typecheck
npm run lint
npm run format:check
npm test

# Tự động format code
npm run format

# Chạy thử trên trình duyệt (Web)
npx expo start --web

# Sinh thư mục native android/ cho Android Studio
npx expo prebuild --platform android --no-install
```

Xem thêm hướng dẫn chạy máy ảo Android (AVD) và build `.apk` tại [docs/ANDROID_STUDIO_SETUP.md](docs/ANDROID_STUDIO_SETUP.md).
