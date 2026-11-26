# AGENTS.md — AgentCare Coding Agent Guide

## 1. Project Overview & Mission

**AgentCare** is an Android-focused personal nutrition & health AI assistant built with **React Native (Expo SDK 57 + Expo Router + TypeScript)** and **Android Studio (Expo Prebuild)**.

Its mission is to help users track nutrition and manage daily care protocols through 5 core pillars:

1. **AI Health Consultation & Protocol Generator**: Vietnamese symptom/nutrition chat backed by user body metrics, generating structured care protocols (`CareProtocol`) with one-tap application.
2. **Interactive Protocol Sheet & Android Reminders**: Daily check-off list, 7-day horizontal sheet matrix, UTF-8 BOM `.csv` export, and daily repeating local notifications.
3. **Meal Analyzer (Text & Photo)**: Extract foods, calories, macros, and key micronutrients from meal descriptions or photos, and check compatibility with the active protocol.
4. **AI Meal Planner**: Generate 1-, 3-, or 7-day Vietnamese meal plans aligned with calorie targets and the active protocol.
5. **Visual Analytics Dashboard**: SVG charts for daily Calories/Macros, 7-day calorie trends vs. TDEE, protocol adherence, and micronutrient %DV bars.

---

## 2. Tech Stack

- **App Framework & UI**: React Native (`0.86.3`), Expo (`~57.0.34`), Expo Router, TypeScript (`strict: true`), `react-native-svg`, `lucide-react-native`
- **AI & Device Services**: Google Gemini 2.5 Flash (Text, Vision, Structured JSON + Vietnamese Demo Fallback), `expo-notifications`, `expo-image-picker`, `expo-file-system`, `expo-sharing`
- **State & Persistence**: React Context (`AppContext.tsx`) + Repository Pattern (`IHealthRepository`) backed by `@react-native-async-storage/async-storage`
- **Testing & Code Quality**: Jest + `ts-jest` (`__tests__/`), ESLint 9 (`eslint-config-expo`), Prettier (`eslint-config-prettier`)
- **Native Android & VCS**: Expo Prebuild (`android/` Gradle project, `com.agentcare.app`), Android Studio (AVD/APK), Git + GitHub (semantic tags e.g. `v0.1.0`, `CHANGELOG.md`)

---

## 3. Directory Structure

```text
AgentCare/
├── app/                          # Expo Router file-based navigation
│   ├── _layout.tsx               # Root layout (SafeAreaProvider, AppProvider, Stack)
│   └── (tabs)/                   # 5 Main Tabs (index, chat, protocol, meals, profile)
├── src/
│   ├── types/health.ts           # Core TypeScript schemas
│   ├── utils/healthCalculator.ts # BMI, BMR (Mifflin-St Jeor), TDEE, Macro targets
│   ├── storage/                  # IHealthRepository + LocalStorageAdapter
│   ├── services/                 # geminiService, notificationService, sheetExportService
│   ├── constants/theme.ts        # Health & Wellness color palette, spacing, radius
│   ├── context/AppContext.tsx    # Centralized state synced across all 5 tabs
│   └── components/charts/        # Cross-platform SVG charts (react-native-svg)
├── __tests__/                    # Jest unit tests (ts-jest)
├── docs/ANDROID_STUDIO_SETUP.md  # Android Studio, AVD, and APK build guide
├── app.json                      # Expo + Android Native config (com.agentcare.app)
├── eslint.config.js              # ESLint 9 flat config
├── .prettierrc                   # Prettier formatting rules
├── jest.config.js                # Jest configuration
└── tsconfig.json                 # Strict TypeScript config with @/* path alias
```

---

## 4. Code Conventions & Optimization

- **Naming**:
  - `camelCase` for variables, functions, and hooks (`useApp`, `calculateHealthMetrics`).
  - `PascalCase` for React components, types, and interfaces (`UserProfile`, `NutritionRingChart`).
  - `UPPER_SNAKE_CASE` for module-level constants (`COLORS`, `UTF8_BOM`, `ACTIVITY_MULTIPLIERS`).
  - Boolean variables/props must use clear prefixes (`isActive`, `hasApiKey`, `canExport`, `reminderEnabled`).
  - Functions should use descriptive verb-noun names (`buildProtocolSheetCsv`, `scheduleProtocolItemReminder`).
- **Algorithm & Logic Optimization**:
  - Prefer `O(1)` / `O(n)` data structures (`Map`, `Set`, lookup tables/records) over nested loops or long `if/else` chains.
  - Use early returns and shallow nesting; split large functions into single-purpose helpers without duplicating logic.
  - Enforce `prefer-const`, `no-var`, and `object-shorthand`; memoize expensive derived chart/list calculations in UI components (`useMemo`, `useCallback`) when needed.
- **Language Split**:
  - All UI copy, AI prompts, and sample data are in natural Vietnamese.
  - Code, types, comments, and tests are in English with TypeScript `strict: true` and `@/*` path aliases.

---

## 5. Domain & Safety Rules

1. **Medical Safety Disclaimer**: AgentCare is a nutrition & lifestyle reference assistant, NOT a replacement for medical diagnosis or prescriptions. Always include a clear Vietnamese medical disclaimer in AI prompts and on the AI chat screen.
2. **Demo Fallback Mode**: When no Gemini API key is set (Tab 5 `profile.tsx` or `EXPO_PUBLIC_GEMINI_API_KEY`), `geminiService.ts` MUST fall back seamlessly to the Vietnamese Demo Fallback Engine.
3. **Repository Pattern**: UI and Services must access storage exclusively through `IHealthRepository` (`src/storage/repository.ts`), never calling `AsyncStorage` directly from components.
4. **CSV Export Encoding**: `sheetExportService.ts` MUST prepend UTF-8 BOM (`\uFEFF`) for Excel/Google Sheets compatibility.
5. **Cross-Platform (Android + Web)**: Use `react-native-svg` for charts and guard native-only APIs (`expo-notifications`, `expo-sharing`) when `Platform.OS === 'web'`.
6. **Protect Secrets & `.env` Files**: Never read, print, log, or commit `.env`, `.env.*` files, API keys, keystores (`*.jks`, `*.key`), or files containing real tokens (e.g. `.agents/plugins/agentcare-mcp/mcp_config.json`).
7. **Confirm Before Hard-Delete / Destructive Commands**: Never execute hard-delete or destructive commands (`rm -rf`, `git reset --hard`, `git clean -fd`, `git push --force`, deleting branches/tags, or wiping persistent data) without explicit user approval beforehand.
8. **Context Compaction at 70% Threshold**: Monitor conversation context usage proactively. When context reaches **~70% of the context window**, summarize completed work, modified files, key decisions, and remaining steps, and compact/checkpoint context (e.g., recommend `/compact` or hand off cleanly) before continuing.

---

## 6. Verification Commands

Run after implementing or modifying modules:

```bash
# 1. Full check: TypeScript + ESLint + Prettier + Jest
npm run check

# 2. Individual checks (typecheck, lint, prettier check, unit tests)
npm run typecheck
npm run lint
npm run format:check
npm test

# 3. Auto-format code with Prettier
npm run format

# 4. Verify Web bundle build
npx expo export --platform web

# 5. Generate/update native Android project for Android Studio
npx expo prebuild --platform android --no-install
```
