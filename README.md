# Weather App 🌤️

A beautiful, modern, and premium Weather mobile application built using React Native and Expo. It provides a real-time weather forecasting experience with smooth animations, search capability, and offline persistence.

---

## 🚀 Features

- **Dynamic Weather Search**: Look up current weather and forecasts for any city worldwide with typing debounce support for smooth performance.
- **7-Day Detailed Forecast**: View weekly weather projections including temperature, wind speed, relative humidity, and sunrise times.
- **Persistent Location**: Automatically remembers your last searched city using React Native AsyncStorage, reloading it instantly when the app is restarted.
- **Premium Dark-Mode UI**: Features premium glassmorphism layouts, clean modern typography, custom weather-specific icons, and a custom-designed app icon.
- **Offline & Loading States**: Integrated user experience feedbacks with active loading indicators during background API requests.

---

## 🛠️ Technology Stack

- **Framework**: [Expo SDK 54](https://expo.dev/) (React Native)
- **Language**: TypeScript
- **Styling**: NativeWind (Tailwind CSS v4 compatibility)
- **Icons**: Lucide React Native & Custom Assets
- **State & Utilities**: Lodash (Debouncing API searches)
- **Storage**: `@react-native-async-storage/async-storage` for local persistence
- **Bundler & Router**: Expo Router (File-based navigation)

---

## ⚠️ Important API Trial Notice

> [!WARNING]
> This application communicates with a third-party weather data provider (**WeatherAPI**). 
> The integrated API key is a **7-day free trial key**. 
> 
> **After the 7-day trial period expires:**
> - Real-time weather data and forecast queries will stop loading.
> - To restore real-time weather updates, you will need to register for a free account at [WeatherAPI.com](https://www.weatherapi.com/), generate a new API key, and replace the key in your code:
>   
>   `constants/index.tsx`:
>   ```typescript
>   export const apiKey = 'YOUR_NEW_API_KEY_HERE';
>   ```

---

## 📦 Getting Started

### 1. Prerequisites
Ensure you have Node.js installed on your computer.

### 2. Install Dependencies
Clone the project and install the packages using npm:
```bash
npm install
```

### 3. Run Locally
Start the local development server:
```bash
npx expo start --clear
```
- Open the **Expo Go** app on your physical iOS/Android device and scan the terminal's QR code.
- Alternatively, press `a` to run on an Android emulator or `i` to run on an iOS simulator.

---

## 📱 Building the Standalone `.apk` (EAS Build)

To build the installable package for Android to share with your friends, follow these steps:

1. **Log in to EAS** (Create a free account at [expo.dev](https://expo.dev) if you don't have one):
   ```bash
   npx -y eas-cli login
   ```
2. **Start the Build**:
   ```bash
   npx -y eas-cli build --platform android --profile preview --non-interactive
   ```
3. **Download and Share**:
   - Wait for the build compilation to complete (5–10 minutes).
   - Download the final `.apk` file from the provided Expo Build URL and share it directly with your friends as a document (via WhatsApp, Telegram, etc.).
