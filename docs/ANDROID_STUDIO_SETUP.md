# Hướng dẫn Thiết lập Android Studio & Build APK cho AgentCare

Tài liệu này hướng dẫn cách mở thư mục `android/` (được sinh bởi Expo Prebuild) trong **Android Studio** trên macOS để chạy máy ảo Android (AVD), debug Logcat và build file `.apk` / `.aab`.

## 1. Yêu cầu Hệ thống (macOS)

1. Cài đặt **Android Studio** (phiên bản mới nhất từ [developer.android.com/studio](https://developer.android.com/studio)).
2. Trong Android Studio, mở **Settings / Preferences → Languages & Frameworks → Android SDK**:
   - Cài **Android SDK Platform** (API 34 / 35).
   - Ở tab **SDK Tools**, tích chọn:
     - `Android SDK Build-Tools`
     - `Android Emulator`
     - `Android SDK Platform-Tools`
3. Cấu hình biến môi trường trong `~/.zshrc`:
   ```bash
   export ANDROID_HOME=$HOME/Library/Android/sdk
   export PATH=$PATH:$ANDROID_HOME/emulator
   export PATH=$PATH:$ANDROID_HOME/platform-tools
   ```
   Sau đó chạy `source ~/.zshrc`.

## 2. Sinh thư mục `android/` từ Expo

Từ thư mục gốc dự án (`AgentCare/`):

```bash
npx expo prebuild --platform android
```

Lệnh này sẽ tạo thư mục `android/` chuẩn Gradle với:

- Package ID: `com.agentcare.app`
- Quyền hệ thống: `CAMERA`, `READ_MEDIA_IMAGES`, `POST_NOTIFICATIONS`, `SCHEDULE_EXACT_ALARM`, `VIBRATE`.

## 3. Chạy trên Máy ảo Android (AVD)

1. Mở **Android Studio → Device Manager → Create Device** (chọn Pixel 7 / Pixel 8, System Image API 34/35).
2. Khởi động Emulator, sau đó chạy:
   ```bash
   npx expo run:android
   ```
   Hoặc mở trực tiếp thư mục `AgentCare/android/` trong Android Studio, đợi Gradle Sync hoàn tất và nhấn **Run (▶)**.

## 4. Build file `.apk` cài đặt trực tiếp

Để build file `.apk` release hoặc debug trực tiếp bằng Gradle:

```bash
cd android
./gradlew assembleRelease
# File APK xuất ra tại: android/app/build/outputs/apk/release/app-release.apk
```

Hoặc bản debug nhanh để test:

```bash
cd android
./gradlew assembleDebug
# File APK xuất ra tại: android/app/build/outputs/apk/debug/app-debug.apk
```
