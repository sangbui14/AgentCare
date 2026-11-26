# Changelog

All notable changes to **AgentCare** will be documented in this file.

## [v0.1.0] - 2026-11-26

### Added

- Initialized Expo SDK 57 + TypeScript + Expo Router project structure.
- Configured Android native settings (`com.agentcare.app`, permissions, plugins) and generated `android/` Gradle project via `expo prebuild`.
- Added core TypeScript schemas (`src/types/health.ts`), theme (`src/constants/theme.ts`), and `AppContext` (`src/context/AppContext.tsx`).
- Implemented `healthCalculator.ts` (BMI, BMR Mifflin-St Jeor, TDEE, Macro targets) and `buildProtocolSheetCsv` (UTF-8 BOM CSV export).
- Added repository interface (`IHealthRepository`), `LocalStorageAdapter`, service stubs (`geminiService`, `notificationService`, `sheetExportService`), chart stubs, and 5 tab screens.
- Configured Jest (`ts-jest`) with initial unit tests in `__tests__/healthCalculator.test.ts`.
- Added coding agent guide (`AGENTS.md`) and Android Studio setup docs (`docs/ANDROID_STUDIO_SETUP.md`).
