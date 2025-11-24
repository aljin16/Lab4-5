# Lab 4-5: Mobile App Labs

A professional Ionic Angular application demonstrating native device capabilities through Capacitor plugins.

## 📱 Lab Projects

### Lab 4 - Haptics Pointing Game (100 points)
**Practical haptics implementation with an interactive pointing game**

#### Features:
- 🎯 Interactive target pointing game
- 📳 Multiple haptic feedback patterns (Light, Medium, Heavy)
- 🏆 Score tracking with high score persistence
- ⏱️ 30-second timed gameplay
- 🎨 Modern, responsive UI with animations

#### Scoring Criteria:
- ✅ 70pts - Practical use of haptics
- ✅ 20pts - APK installed on phone or presented in host
- ✅ 10pts - Haptic is working
- **Total: 100pts**

#### Haptic Feedback Implementation:
- **Heavy Impact**: Target hit, game end
- **Medium Impact**: Game start, speed bonus
- **Light Impact**: Missed tap, countdown warning

---

### Lab 5 - Camera Integration (100 points)
**Full-featured camera implementation with gallery management**

#### Features:
- 📷 Take photos with device camera
- 🖼️ Select photos from gallery
- 🔄 Prompt user to choose source (Camera/Gallery)
- 👁️ Photo preview with download capability
- 💾 Persistent photo storage using localStorage
- 🗑️ Delete individual or all photos
- 📱 Responsive gallery grid layout

#### Scoring Criteria:
- ✅ 100pts - Working camera
- ✅ 70-80pts - Camera not working but code is correct
- **Total: 100pts**

#### Camera Implementation:
- Uses `@capacitor/camera` plugin
- PWA Elements for web compatibility
- Proper Android permissions configured
- DataUrl format for easy storage and display

---

## 🏗️ Project Structure

```
Lab4-5/
├── src/
│   ├── app/
│   │   ├── home/              # Navigation hub
│   │   ├── lab4/              # Haptics pointing game
│   │   └── lab5/              # Camera functionality
│   └── main.ts                # PWA Elements configuration
├── android/                   # Android platform
└── README.md
```

### Code Architecture:
- **Clean Code**: Well-documented, modular components
- **TypeScript**: Strong typing with interfaces
- **Standalone Components**: Modern Angular architecture
- **Separation of Concerns**: Logic, UI, and styles properly separated
- **Error Handling**: Comprehensive error management
- **Responsive Design**: Mobile-first approach

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- npm or yarn
- Android Studio (for APK building)
- Java JDK 17

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Build the web assets:**
   ```bash
   npm run build
   ```

3. **Sync with Capacitor:**
   ```bash
   npx cap sync android
   ```

4. **Open in Android Studio:**
   ```bash
   npx cap open android
   ```

5. **Build APK in Android Studio:**
   - Click **Build** → **Build Bundle(s) / APK(s)** → **Build APK(s)**
   - APK will be in: `android/app/build/outputs/apk/debug/app-debug.apk`

---

## 🔧 Development

### Run in browser:
```bash
npm start
```
or
```bash
ionic serve
```

### Live reload on device:
```bash
ionic cap run android -l --external
```

### Build for production:
```bash
npm run build --prod
npx cap sync android
```

---

## 📦 Dependencies

### Core:
- `@ionic/angular` - Ionic Framework
- `@angular/core` - Angular Framework
- `@capacitor/core` - Capacitor Core

### Plugins:
- `@capacitor/camera` - Camera functionality
- `@capacitor/haptics` - Haptic feedback
- `@capacitor/app` - App lifecycle
- `@ionic/pwa-elements` - PWA support for camera

---

## 🔐 Permissions

### Android Permissions (AndroidManifest.xml):
- `CAMERA` - Access device camera
- `READ_MEDIA_IMAGES` - Read images (Android 13+)
- `READ_EXTERNAL_STORAGE` - Read storage (Android 12 and below)
- `WRITE_EXTERNAL_STORAGE` - Write storage (Android 10 and below)
- `VIBRATE` - Haptic feedback

---

## 📱 Testing

### Lab 4 Testing:
1. Launch Lab 4 from home page
2. Click "Start Game"
3. Tap appearing targets quickly
4. Feel haptic feedback on each action
5. Verify score tracking and high score persistence

### Lab 5 Testing:
1. Launch Lab 5 from home page
2. Test "Take Photo" button
3. Test "Select from Gallery" button
4. Test "Prompt Source" button
5. Verify photo preview and download
6. Test gallery persistence (close and reopen app)

---

## 🎨 Features Highlights

### Professional Grade Code:
- ✅ TypeScript strict mode
- ✅ JSDoc comments for all methods
- ✅ Error handling and user feedback
- ✅ Loading states and animations
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Accessibility considerations
- ✅ Performance optimized

### UI/UX:
- Modern card-based design
- Smooth animations and transitions
- Intuitive navigation
- Clear visual feedback
- Consistent color scheme
- Professional typography

---

## 📝 Notes

- Photos are stored in localStorage (browser/WebView storage)
- High scores persist between sessions
- Haptics work best on physical devices
- Camera requires device permissions
- PWA Elements provide fallback for web testing

---

## 🐛 Troubleshooting

### Camera not working:
1. Check Android permissions in Settings
2. Verify PWA Elements are loaded
3. Test on physical device (not emulator)

### Haptics not working:
1. Ensure device supports vibration
2. Check vibration is enabled in device settings
3. Test on physical device

### Build errors:
1. Clean build: `npm run build`
2. Sync Capacitor: `npx cap sync android`
3. Clean Android build in Android Studio

---

## 👨‍💻 Development Best Practices

This project follows:
- Angular style guide
- Ionic best practices
- Clean code principles
- SOLID principles
- DRY (Don't Repeat Yourself)
- Proper error handling
- Comprehensive documentation

---

## 📄 License

This is an educational project for Mobile Application Technology course.

---

## 🎓 Course Information

**Course:** IT-WS07: Mobile Application Technology  
**Topics:** Lab 4 (Haptics) & Lab 5 (Camera)  
**Framework:** Ionic Angular with Capacitor  
**Platform:** Android

---

**Built with ❤️ using Ionic, Angular, and Capacitor**
