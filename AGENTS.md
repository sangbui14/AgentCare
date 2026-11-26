# AGENTS.md — AgentCare Coding Agent Guide

This repository contains **AgentCare**, an Android-focused personal nutrition & health AI assistant built with **React Native (Expo SDK + Expo Router + TypeScript)** and **Android Studio (Expo Prebuild)**.

## 1. Architecture & Directory Structure

```text
AgentCare/
├── app/                          # Expo Router file-based navigation
│   ├── _layout.tsx               # Root layout (SafeAreaProvider, AppProvider, Stack)
│   └── (tabs)/                   # 5 Main Tabs
│       ├── _layout.tsx           # Bottom Tab Navigator
│       ├── index.tsx             # Tab 1: Tổng quan (Dashboard & Charts)
│       ├── chat.tsx              # Tab 2: Chuyên gia AI (Consult & Protocol Generator)
│       ├── protocol.tsx          # Tab 3: Phác đồ & Sheet (Today checklist, Weekly Sheet, CSV Export)
│       ├── meals.tsx             # Tab 4: Bữa ăn & Thực đơn (Meal Analyzer + AI Meal Planner)
│       └── profile.tsx           # Tab 5: Hồ sơ & Cài đặt (Body metrics, BMI/BMR/TDEE, API Key)
├── src/
│   ├── types/
│   │   └── health.ts             # Core TypeScript schemas (UserProfile, CareProtocol, MealLog, etc.)
│   ├── utils/
│   │   └── healthCalculator.ts   # BMI, BMR (Mifflin-St Jeor), TDEE, Macro targets
│   ├── storage/
│   │   ├── repository.ts         # IHealthRepository interface + Seed Demo Data
│   │   └── localAdapter.ts       # AsyncStorage implementation of IHealthRepository
│   ├── services/
│   │   ├── geminiService.ts      # Google Gemini 2.5 Flash (Text, Vision, Structured JSON + Demo Fallback)
│   │   ├── notificationService.ts# Android Local Notifications (expo-notifications)
│   │   └── sheetExportService.ts # UTF-8 BOM CSV export & native/web sharing
│   ├── constants/
│   │   └── theme.ts              # Health & Wellness color palette, spacing, typography
│   ├── context/
│   │   └── AppContext.tsx        # Centralized React Context state synced across all 5 tabs
│   └── components/
│       └── charts/               # SVG Charts (react-native-svg)
│           ├── NutritionRingChart.tsx
│           ├── WeeklyCaloriesChart.tsx
│           ├── AdherenceChart.tsx
│           └── MicronutrientBars.tsx
├── __tests__/                    # Jest unit tests (ts-jest)
├── docs/
│   └── ANDROID_STUDIO_SETUP.md   # Android Studio, AVD, and APK build instructions
├── app.json                      # Expo + Android Native config (package: com.agentcare.app)
├── tsconfig.json                 # Strict TypeScript config with @/* path alias
└── jest.config.js                # Jest configuration for unit tests
```

## 2. Core Implementation Rules for Coding Agents

1. **Medical Safety Disclaimer**:
   - AgentCare is a nutrition & lifestyle reference assistant, NOT a replacement for medical diagnosis or prescriptions.
   - Always include a clear Vietnamese medical disclaimer in AI consultation system prompts and on the AI chat screen, advising users to seek in-person medical care for acute or severe symptoms.
2. **Demo Fallback Mode**:
   - Gemini API Key is configured via Tab 5 (`profile.tsx`) or `EXPO_PUBLIC_GEMINI_API_KEY`.
   - When no API key is present, `geminiService.ts` MUST seamlessly fall back to a smart Vietnamese **Demo Fallback Engine** so all 5 tabs, protocol generation, meal analysis, and meal planning work out of the box.
3. **Repository Pattern**:
   - UI and Services must interact with storage exclusively through `IHealthRepository` (`src/storage/repository.ts`), never calling `AsyncStorage` directly from components.
4. **CSV Export Encoding**:
   - `sheetExportService.ts` MUST prepend UTF-8 BOM (`\uFEFF`) so Vietnamese characters open cleanly in Excel and Google Sheets.
5. **Cross-Platform (Android + Web)**:
   - Use `react-native-svg` for all charts so they render identically on Android and Web (`npx expo start --web`).
   - Guard native-only APIs (e.g., `expo-notifications`, `expo-sharing`) when `Platform.OS === 'web'`.
6. **Language & Code Style**:
   - All UI text, AI prompts, and sample data are in natural Vietnamese.
   - Code, types, comments, and tests are in English with TypeScript `strict: true`.
   - Use `@/*` path aliases (mapped to `./*` or `./src/*` per `tsconfig.json`).

## 3. Verification Commands

Run these after implementing or modifying modules:

```bash
# 1. TypeScript type check
npx tsc --noEmit

# 2. Unit tests (healthCalculator, Gemini JSON parser, CSV UTF-8 BOM)
npm test

# 3. Verify Web bundle build
npx expo export --platform web

# 4. Generate/update native Android project for Android Studio
npx expo prebuild --platform android --no-install
```
