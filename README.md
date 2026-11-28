# Mobile Sensors Tests

A comprehensive mobile application built with Expo for testing and visualizing mobile device sensors across iOS, Android, and web platforms.

## 🎯 Overview

This project serves as a dedicated platform for developers and QA engineers to test, visualize, and validate mobile sensor functionality. Built with Expo Router and modern React Native technologies, it provides real-time sensor data visualization and automated testing capabilities through Maestro.

## ✨ Key Features

- **Real-time Sensor Visualization**: Live display of accelerometer, gyroscope, magnetometer, and other sensor data
- **Multi-Sensor Support**: Monitor multiple sensors simultaneously with independent controls
- **Cross-Platform Compatibility**: Full support for iOS, Android, and web platforms
- **Automated Testing**: Maestro test suite for CI/CD integration
- **Modern UI**: Clean, responsive interface with visual indicators and graphs
- **Developer Experience**: Easy-to-use tool for sensor API validation during development

## 📱 Supported Sensors

### Core Sensors (expo-sensors)
- **Accelerometer**: Device acceleration data
- **Gyroscope**: Angular velocity measurements
- **Magnetometer**: Magnetic field readings
- **Barometer**: Atmospheric pressure data
- **DeviceMotion**: Comprehensive motion data
- **Gravity**: Gravity vector components
- **LinearAcceleration**: Linear acceleration without gravity
- **Rotation**: Device rotation matrix

### Additional Sensors
- **Geolocation**: GPS and location services
- **Device Orientation**: Device orientation state
- **Motion Permissions**: Motion sensor access control

## 🚀 Getting Started

### Prerequisites

- Node.js (compatible with Expo SDK 54)
- npm, yarn, or bun package manager
- Expo CLI: `npm install -g @expo/cli`
- iOS Simulator (for iOS development)
- Android Studio / Emulator (for Android development)
- Maestro CLI (for automated testing): `brew install maestro`

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd mobile-sensors-tests

# Install dependencies
npm install
# or
bun install
```

### Running the App

```bash
# Start development server
npm start

# Run on specific platforms
npm run android    # Android emulator
npm run ios        # iOS simulator
npm run web        # Web browser
```

### Development Build (for full sensor access)

```bash
# Generate development build for iOS
eas build --platform ios

# Generate development build for Android
eas build --platform android
```

## 🏗️ Project Structure

```
mobile-sensors-tests/
├── app/                    # Expo Router pages
│   ├── (tabs)/            # Tab navigation screens
│   │   ├── index.tsx      # Home screen
│   │   ├── explore.tsx    # Explore screen
│   │   └── _layout.tsx    # Tab layout
│   ├── _layout.tsx        # Root layout
│   └── modal.tsx          # Modal screen
├── components/            # Reusable UI components
│   ├── haptic-tab.tsx     # Haptic feedback tab
│   ├── hello-wave.tsx     # Wave animation
│   ├── parallax-scroll-view.tsx
│   ├── themed-text.tsx    # Themed text component
│   ├── themed-view.tsx    # Themed view component
│   └── ui/                # UI components
│       └── icon-symbol.tsx
├── hooks/                 # Custom React hooks
│   └── use-color-scheme.tsx
├── constants/             # Constants and theme
│   └── theme.ts           # Color scheme definitions
├── .maestro/              # Maestro test files
├── app.json               # Expo configuration
├── package.json          # Dependencies and scripts
└── tsconfig.json         # TypeScript configuration
```

## 🛠️ Technology Stack

### Core Framework
- **Expo SDK**: ~54.0.31
- **React Native**: 0.81.5
- **React**: 19.1.0
- **TypeScript**: 5.9.2

### Navigation & Routing
- **expo-router**: ~6.0.21 (file-based routing)
- **@react-navigation/native**: ^7.1.8
- **@react-navigation/bottom-tabs**: ^7.4.0

### Sensor Libraries
- **expo-sensors**: ^15.0.8 (primary sensor API)
- **react-native-sensors**: ^7.3.6 (alternative sensor library)
- **@react-native-community/geolocation**: ^3.4.0

### UI & Animation
- **expo-image**: ~3.0.11
- **@expo/vector-icons**: ^15.0.3
- **react-native-reanimated**: ~4.1.1
- **react-native-gesture-handler**: ^2.28.0

### Device Information
- **expo-device**: ^8.0.10
- **react-native-device-info**: ^15.0.1
- **expo-haptics**: ~15.0.8

### Development Tools
- **ESLint**: ^9.25.0
- **eslint-config-expo**: ~10.0.0
- **Maestro**: Mobile UI testing framework

## 🧪 Testing

### Maestro Tests

The project includes Maestro test suites for automated sensor validation:

```bash
# Run Maestro tests
maestro test .maestro/

# Run specific test suite
maestro test .maestro/sensor-tests.yml

# Run tests on connected device
maestro test .maestro/ --device <device-id>
```

### Manual Testing

1. **Sensor Availability**: Check which sensors are available on your device
2. **Real-time Updates**: Monitor sensor data in real-time
3. **Multi-Sensor Testing**: Test multiple sensors simultaneously
4. **Platform Validation**: Test behavior across different platforms

### Automated Test Coverage

- Sensor initialization and availability checks
- Real-time data validation
- UI responsiveness under sensor load
- Cross-platform compatibility tests
- Error handling for unavailable sensors

## 🎨 UI/UX Features

### Visual Elements
- Real-time graphs and charts for sensor data
- Color-coded indicators for sensor status
- Smooth animations for data transitions
- Responsive design for various screen sizes

### User Controls
- Start/stop sensor monitoring
- Individual sensor enable/disable toggles
- Sensitivity adjustment controls
- Data refresh rate settings

### Accessibility
- Screen reader support for sensor data
- High contrast mode
- Haptic feedback for important events
- Adjustable text sizes

## 📊 Platform-Specific Considerations

### iOS
- Full sensor support on physical devices
- Limited simulator capabilities
- Requires motion permissions for certain sensors
- Background execution limitations

### Android
- Comprehensive sensor availability
- Emulator sensor simulation support
- Runtime permissions required
- Battery optimization considerations

### Web
- Limited sensor support (accelerometer only)
- Permission-based access
- Reduced functionality compared to mobile

## 🔧 Configuration

### app.json Settings
```json
{
  "expo": {
    "name": "Mobile Sensors Tests",
    "slug": "mobile-sensors-tests",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/icon.png",
    "userInterfaceStyle": "automatic",
    "splash": {
      "image": "./assets/splash.png",
      "resizeMode": "contain",
      "backgroundColor": "#ffffff"
    },
    "assetBundlePatterns": [
      "**/*"
    ],
    "ios": {
      "supportsTablet": true,
      "bundleIdentifier": "com.example.mobilesensorstests"
    },
    "android": {
      "adaptiveIcon": {
        "foregroundImage": "./assets/adaptive-icon.png",
        "backgroundColor": "#FFFFFF"
      },
      "package": "com.example.mobilesensorstests",
      "permissions": [
        "android.permission.ACCESS_FINE_LOCATION",
        "android.permission.ACCESS_COARSE_LOCATION"
      ]
    },
    "web": {
      "favicon": "./assets/favicon.png",
      "name": "Mobile Sensors Tests",
      "shortName": "Sensor Tests"
    },
    "plugins": [
      "expo-sensors",
      "expo-haptics",
      "expo-device",
      "expo-constants"
    ],
    "extra": {
      "eas": {
        "projectId": "your-project-id"
      }
    }
  }
}
```

## 🚀 Deployment

### EAS Build Configuration

```bash
# Configure EAS
eas build:configure

# Build for production
eas build --platform all --profile production

# Submit to app stores
eas submit --platform all --profile production
```

### CI/CD Integration

The project is configured for automated testing and deployment:

```yaml
# Example GitHub Actions workflow
name: Mobile Sensors Tests CI
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      - name: Install dependencies
        run: npm ci
      - name: Run Maestro tests
        run: maestro test .maestro/
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Follow TypeScript best practices
- Use ESLint for code quality
- Write tests for new features
- Update documentation for significant changes
- Test across multiple platforms when possible

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Expo](https://expo.dev) for the amazing development platform
- [React Native](https://reactnative.dev) for the mobile framework
- [Maestro](https://maestro.mobile.dev) for the excellent testing framework
- All contributors and the open source community

## 📞 Support

For support and questions:

- Create an issue on GitHub
- Review the existing test cases for usage examples
- Consult Expo documentation for sensor API details

---

