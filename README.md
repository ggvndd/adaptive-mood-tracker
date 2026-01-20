# Mood Tracker Adaptive

A React Native mobile app built with Expo for tracking emotions and moods with adaptive AI features.

## 🚀 Features

- **Mood Tracking**: Log daily moods with emoji selections and emotional tags
- **AI Chatbot**: Interactive mood support with Dialogflow CX integration
- **Adaptive UI**: Context-aware interface that adapts based on time and motion sensors
- **Dark/Light Mode**: Automatic theme switching with user preferences
- **Trend Analysis**: Visualize mood patterns and insights over time
- **Cross-Platform**: Works on both iOS and Android

## 🛠 Tech Stack

- **Framework**: React Native with Expo (SDK 51+)
- **Language**: TypeScript
- **State Management**: React Context + useReducer
- **Navigation**: @react-navigation/native + native-stack
- **Backend**: Firebase (Firestore + Auth)
- **Chatbot**: Dialogflow CX
- **Sensors**: Expo Sensors for adaptive features

## 📱 Installation

### Prerequisites

- Node.js (v16 or later)
- Expo CLI
- iOS Simulator (for iOS development)
- Android Studio (for Android development)

### Setup

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd mood-tracker-adaptive
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` with your Firebase and Dialogflow credentials:
   ```
   GOOGLE_PROJECT_ID=your-google-project-id
   DIALOGFLOW_AGENT_ID=your-dialogflow-agent-id
   FIREBASE_API_KEY=your-firebase-api-key
   FIREBASE_PROJECT_ID=your-project-id
   # ... other Firebase config
   ```

4. **Start the development server**
   ```bash
   npx expo start
   ```

5. **Run on device/simulator**
   - Press `i` for iOS Simulator
   - Press `a` for Android Emulator
   - Scan QR code with Expo Go app on your device

## 🏗 Project Structure

```
mood-tracker-adaptive/
├── src/
│   ├── components/          # Reusable UI components
│   ├── screens/             # Screen components
│   │   ├── main/           # Main app screens
│   │   ├── onboarding/     # Onboarding flow
│   │   └── modals/         # Modal screens
│   ├── navigation/          # Navigation configuration
│   ├── context/            # React Context providers
│   ├── services/           # API services (Firebase, Dialogflow)
│   ├── utils/              # Utility functions
│   ├── types/              # TypeScript type definitions
│   └── constants/          # App constants and themes
├── assets/                 # Images, fonts, icons
├── App.tsx                # Entry point
├── app.json              # Expo configuration
└── package.json          # Dependencies
```

## 🔧 Configuration

### Firebase Setup

1. Create a Firebase project at https://console.firebase.google.com
2. Enable Firestore Database and Authentication
3. Add your app's configuration to `.env`

### Dialogflow CX Setup

1. Create a Dialogflow CX agent at https://cloud.google.com/dialogflow
2. Configure intents for mood-related conversations
3. Add your project ID and agent ID to `.env`

### Expo Configuration

Update `app.json` with your app details:
- Change app name and slug
- Update icons and splash screen
- Configure permissions for sensors and microphone

## 📚 Key Features

### Mood Logging
- Quick mood selection with emojis (1-5 scale)
- Multiple emotion tags selection
- Optional notes for context
- Automatic timestamp and metadata

### Adaptive UI
- **Time-based**: UI adapts based on time of day
- **Motion-based**: Detects user movement via accelerometer
- **Theme-aware**: Automatic dark mode for low-light conditions

### AI Chat Support
- Natural language mood conversations
- Context-aware responses
- Emotional support and coping strategies
- Session management with Dialogflow CX

### Data Persistence
- Local storage with AsyncStorage (offline support)
- Firebase Firestore (cloud sync)
- User preferences and settings

## 🎨 Theming

The app supports dynamic theming with:
- Light and dark color schemes
- Adaptive colors based on mood data
- User preference persistence
- System theme detection

## 🔒 Privacy & Security

- Anonymous authentication by default
- Local data encryption
- GDPR-compliant data handling
- Optional account creation

## 🧪 Development

### Running Tests
```bash
npm test
```

### Linting
```bash
npm run lint
npm run lint:fix
```

### Building for Production
```bash
npx expo build:android
npx expo build:ios
```

## 📈 Roadmap

- [ ] Advanced analytics dashboard
- [ ] Voice input for mood logging
- [ ] Social features and sharing
- [ ] Integration with health apps
- [ ] Machine learning mood predictions
- [ ] Therapist dashboard integration

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙋‍♀️ Support

For support, please open an issue on GitHub or contact the development team.

## 🌟 Acknowledgments

- Expo team for the amazing framework
- Firebase for backend services
- Google Dialogflow for AI capabilities
- React Navigation for routing
- All open source contributors