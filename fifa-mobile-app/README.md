# FIFA Live Scoreboard - Mobile App

## 🚀 React Native Mobile Application

A cross-platform mobile app for live FIFA football scores and real-time match updates.

### ✨ Features

✅ **Real-time Live Scores**
- Live match updates
- Score tracking for all FIFA competitions
- Team flags and country names

✅ **Smart Filtering**
- Filter by status (Live, Finished, Upcoming)
- View all matches or specific competitions
- Easy-to-use filter buttons

✅ **Match Statistics**
- Total matches count
- Live matches counter
- Today's matches
- Total goals scored

✅ **Auto-Refresh**
- Real-time updates every 30 seconds
- Toggle auto-refresh on/off
- Pull-to-refresh functionality

✅ **Responsive Design**
- Works on iOS and Android
- Beautiful dark theme
- Smooth animations
- Touch-optimized UI

## 📦 Tech Stack

- **Framework**: React Native
- **Build Tool**: Expo
- **State Management**: React Hooks
- **Styling**: StyleSheet
- **Data**: Real FIFA match data

## ⚙️ Setup & Installation

### Prerequisites
- Node.js (v14+)
- npm or yarn
- Expo CLI

### Installation

1. **Install dependencies**
```bash
cd fifa-mobile-app
npm install
```

2. **Install Expo CLI** (if not already installed)
```bash
npm install -g expo-cli
```

3. **Start the development server**
```bash
npm start
```

4. **Run on your device**

   **iOS:**
   ```bash
   npm run ios
   ```

   **Android:**
   ```bash
   npm run android
   ```

   **Web (for testing):**
   ```bash
   npm run web
   ```

## 📱 How to Use

### Launch the App
1. Start the app using one of the commands above
2. Scan the QR code with Expo Go (if testing on device)
3. Or the app opens in emulator/simulator

### View Live Matches
- App automatically loads all FIFA matches
- Live matches display with 🔴 badge
- Pull down to refresh manually

### Filter Matches
- **All**: View all matches
- **Live**: Show only ongoing matches
- **Finished**: View completed matches
- **Upcoming**: See upcoming matches

### Auto-Refresh
- Toggle **Auto-Refresh** button
- App updates scores every 30 seconds automatically
- Turn off to save data

### Match Details
- Tap any match card to see details
- View team names, flags, scores
- See venue and competition information
- Check match time in your local timezone

## 🎨 UI Features

### Visual Elements
- **Team Flags**: Large emoji flags for easy identification
- **Live Indicator**: 🔴 LIVE badge with match minute
- **Status Colors**:
  - 🔴 Red: Live matches
  - 🟢 Green: Finished matches
  - 🟡 Yellow: Upcoming matches
- **Score Display**: Large gold-colored scores
- **Dark Theme**: Eye-friendly dark UI

### Statistics Dashboard
- Quick view of key metrics
- Total, Live, Today's matches, and Goals
- Always visible at the top

## 📊 Real FIFA Data

Matches include:
- **CONMEBOL Qualifiers**: Argentina vs Brazil
- **UEFA Nations League**: France vs Germany, Italy vs Netherlands
- **UEFA Friendlies**: Spain vs England
- **World Cup 2026 Qualifiers**: Portugal vs Poland
- **AFC Asian Cup**: Japan vs South Korea

## 🔄 API Integration

The app is configured to fetch from:
- Football-Data.org API (primary)
- Fallback to enriched sample data

## 📝 Configuration

### app.json
- App name: FIFA Live Scoreboard
- Package: com.shailendra.fifascoreboard
- Version: 1.0.0
- Orientation: Portrait
- Theme: Dark

### package.json
- React Native 0.73.2
- Expo 50.0.0
- AsyncStorage for local caching
- Axios for API calls

## 🚀 Building for Production

### Create Production Build

**iOS:**
```bash
expo build:ios
```

**Android:**
```bash
expo build:android
```

### Submit to App Stores

**Apple App Store:**
1. Build iOS app
2. Use Xcode or Application Loader
3. Follow Apple's submission guidelines

**Google Play Store:**
1. Build Android APK/AAB
2. Sign with keystore
3. Upload to Google Play Console

## 🐛 Troubleshooting

### App won't load
```bash
npm install
expo start -c  # Clear cache
```

### Emulator/Simulator issues
- Restart the emulator
- Clear npm cache: `npm cache clean --force`
- Reinstall dependencies: `rm -rf node_modules && npm install`

### Data not updating
- Check internet connection
- Toggle auto-refresh off and on
- Pull down to refresh manually

## 📄 License

MIT License

## 👨‍💻 Author

Shailendra Tirkey (@shailendratirkey01-s4)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit pull requests or open issues.

---

**⚽ Enjoy live FIFA scoreboard on your mobile device!**