# FIFA Mobile App - Complete Setup Guide

## 🎯 Quick Start (5 Minutes)

### Step 1: Install Node.js
- Download from https://nodejs.org
- Choose LTS version
- Verify installation: `node --version`

### Step 2: Install Expo CLI
```bash
npm install -g expo-cli
```

### Step 3: Clone and Setup
```bash
cd fifa-mobile-app
npm install
```

### Step 4: Start Development Server
```bash
npm start
```

You'll see a QR code in the terminal!

---

## 📱 Testing Options

### Option A: Expo Go (Easiest)
1. Install **Expo Go** app from App Store or Play Store
2. Open the app
3. Scan the QR code from terminal
4. App loads on your real phone!

### Option B: iOS Simulator (Mac only)
```bash
npm run ios
```

### Option C: Android Emulator
```bash
npm run android
```

### Option D: Web Browser (Testing)
```bash
npm run web
```
Access at http://localhost:19006

---

## 🛠️ Project Structure

```
fifa-mobile-app/
├── App.js                 # Main app entry point
├── app.json              # Expo configuration
├── package.json          # Dependencies & scripts
├── screens/
│   └── LiveFIFAScoreboard.jsx  # Main scoreboard screen
├── assets/               # Images, icons (create if needed)
├── .gitignore            # Git ignore patterns
└── README.md             # Documentation
```

---

## 📦 Dependencies Explained

```json
"expo": "~50.0.0"              // Expo framework
"react": "18.2.0"              // React library
"react-native": "0.73.2"       // Native components
"expo-font": "~12.0.0"         // Font loading
"@react-native-async-storage"  // Local data storage
"axios": "^1.6.0"              // HTTP requests
```

---

## 🔌 API Integration

The app fetches data from:
- **Football-Data.org**: Real FIFA match data
- **Fallback**: Sample data with real teams

Add your API key in screens/LiveFIFAScoreboard.jsx:
```javascript
const response = await fetch(
  'https://api.football-data.org/v4/matches?status=LIVE',
  { headers: { 'X-Auth-Token': 'YOUR_API_KEY_HERE' } }
);
```

Get free API key: https://www.football-data.org

---

## 🎨 Customization

### Change Theme Colors
Edit `LiveFIFAScoreboard.jsx`:
```javascript
// Change primary color
color: '#00D4FF'  // Cyan

// Change background
backgroundColor: '#1a1a2e'  // Dark

// Change accent
color: '#FFD700'  // Gold
```

### Add New Features
1. Create new screen in `screens/`
2. Import in `App.js`
3. Add navigation (install react-navigation if needed)

### Modify Match Data
Edit `sampleMatches` array in `LiveFIFAScoreboard.jsx`

---

## 🚀 Building for Release

### Create iOS Build
```bash
expo build:ios -t archive
```

### Create Android Build
```bash
expo build:android -t apk
```

### Submit to Stores
1. Get Apple Developer Account ($99/year)
2. Get Google Play Developer Account ($25 one-time)
3. Follow store submission guidelines

---

## 🔑 Environment Variables

Create `.env` file:
```
API_KEY=your_football_data_api_key
APP_ENV=development
```

Use in code:
```javascript
import { API_KEY } from '@env';
```

---

## 📊 Performance Tips

1. **Optimize Images**: Use smallest possible sizes
2. **Lazy Load**: Load screens only when needed
3. **Cache Data**: Use AsyncStorage for caching
4. **Minimize Re-renders**: Use React.memo()
5. **Bundle Size**: Monitor with `expo-optimize`

---

## 🐛 Common Issues & Fixes

### "Command not found: expo"
```bash
npm install -g expo-cli
```

### "Failed to resolve module"
```bash
rm -rf node_modules
npm install
```

### "Port 19000 is already in use"
```bash
npm start -- --port 19001
```

### "App crashes on launch"
```bash
npm start -c  # Clear cache
```

### "No internet on emulator"
- For Android: Open emulator settings, enable internet
- For iOS: Check WiFi connection

---

## 📚 Useful Resources

- **React Native Docs**: https://reactnative.dev
- **Expo Docs**: https://docs.expo.dev
- **Football-Data API**: https://www.football-data.org
- **React Hooks**: https://react.dev/reference/react/hooks

---

## 🤝 Support

For issues:
1. Check this guide first
2. Search GitHub issues
3. Ask in React Native/Expo communities
4. Create an issue in the repository

---

**Happy coding! ⚽📱**