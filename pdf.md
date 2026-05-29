# Paculanang PDF Deliverables

This file contains the structured content for three requested PDF deliverables:

1. **User Guide (PDF)** — install, walkthrough, screenshots, troubleshooting
2. **Technical Documentation (PDF)** — install, build, architecture, config, backups, security
3. **Presentation (PDF)** — summary slides and demo screenshots

---

## 1. User Guide

### 1.1 Overview
The Paculanang mobile app allows users to register, sign in, browse products, create orders, view order history, and receive notifications.

### 1.2 Installation
#### Requirements
- Node.js 18+ or latest stable version
- npm or yarn
- Android Studio (for Android build)
- Xcode (for iOS build on macOS)
- Android emulator or physical device
- `@react-native-firebase/auth` installed and configured for Google sign-in

#### Setup Steps
1. Clone the repository:
   ```bash
   git clone <repo-url>
   cd Paculanang
   ```
2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```
3. Install iOS CocoaPods (macOS only):
   ```bash
   cd ios
   pod install
   cd ..
   ```
4. Configure Android local properties:
   - Add `sdk.dir` path to `android/local.properties`
   - Add `NDK` path if required
5. Configure Firebase and Google sign-in settings in the app if applicable.

### 1.3 Walkthrough
#### Authentication
- Open the app.
- Choose `Login` or `Register`.
- Enter username and password or use `Sign in with Google`.
- After successful authentication, the app navigates to the main navigation flow.

#### Main Screens
- **Home**: welcomes the authenticated user and shows account actions.
- **Shop**: displays products fetched from the backend. Use `Add to Cart` to create orders.
- **Orders**: displays fetched order history from the backend.
- **Profile**: manage account information and logout.

#### Notifications
- The app initializes local notifications on startup.
- It also connects to the WebSocket server at `ws://10.0.2.2:8080`.
- Incoming messages are shown as notifications.

### 1.4 Screenshots
- Home screen
- Login screen
- Register screen
- Shop screen with product list
- Orders screen showing order history
- Notification message dialog or system notification

### 1.5 Troubleshooting
#### Common Issues
- `Unable to load products`: verify backend API base URL and valid auth token.
- `Please log in to view your orders.`: ensure the app is authenticated.
- `WebSocket connection closed`: check the WebSocket server running on port 8080.
- Google sign-in errors: verify Firebase configuration, `webClientId`, and SHA-1 keys.

#### Fixes
- Clear app cache or restart the app.
- Reauthenticate by logging out and logging back in.
- Confirm backend server is reachable from the device or emulator.
- For Android emulator, use `10.0.2.2` for connecting to localhost.

---

## 2. Technical Documentation

### 2.1 Installation
#### Prerequisites
- Node.js
- npm / yarn
- Android SDK and emulator
- Optional: Xcode for iOS

#### Project Setup
```bash
git clone <repo-url>
cd Paculanang
npm install
# or
# yarn install
```

#### Android Setup
- Configure `android/local.properties`
- Ensure `sdk.dir` points to Android SDK
- Ensure `ndkVersion` matches `rootProject.ext.ndkVersion`

### 2.2 Build Instructions
#### Android
```bash
npx react-native run-android
```
#### iOS (macOS only)
```bash
npx pod-install
npx react-native run-ios
```
#### Release build (Android)
```bash
cd android
./gradlew assembleRelease
```

### 2.3 Architecture
#### High-level components
- `App.tsx` — app entry point, initializes Redux, notifications, and WebSocket connection
- `src/navigations` — authentication and main navigation flows
- `src/screens` — app screens for Home, Shop, Orders, Profile, Login, Register
- `src/app/api` — backend API wrappers for auth and shop/order operations
- `src/app/reducers` and `src/app/sagas` — Redux state management and side effects
- `src/utils` — Firebase, notifications, WebSocket, routes

#### Data flow
- User authentication stores user/token in Redux state
- Backend API calls use stored token for protected endpoints
- Product data and orders are fetched from API and stored locally in component state
- WebSocket messages are received independently and shown as notifications

### 2.4 Configuration
#### API Base URL
- Located in `src/app/api/config.ts`
- Example:
  ```ts
  export const API_BASE_URL = 'http://localhost:8000';
  ```

#### Firebase and Google sign-in
- `src/utils/firebase.ts` contains logic to dynamically load Firebase auth.
- Google sign-in requires proper Firebase credentials and OAuth client configuration.

#### Gradle configuration
- `android/app/build.gradle` defines Android SDK versions, signing configs, and Hermes support.
- `android/build.gradle` and `gradle.properties` manage project build tools and plugin versions.

### 2.5 Backups
#### Source Control
- Use Git to track all source code and configuration changes.
- Commit often and keep branches for features and fixes.

#### Data Backup Strategy
- Preserve backend database backups independently from the app.
- Export Firebase or backend auth data as required.
- Backup sensitive config files separately and do not commit secrets to Git.

### 2.6 Security
#### Authentication
- Auth token stored in application state from backend response.
- Use secure token storage for production (not plain Redux state if storing sensitive credentials).

#### API Security
- Protected endpoints require `Authorization: Bearer <token>`.
- Validate token server-side and limit access to authorized users.

#### Best Practices
- Do not commit API keys, Firebase credentials, or keystore passwords to Git.
- Use environment variables or secure configuration management for production keys.
- Use HTTPS in production for API and WebSocket connections.

---

## 3. Presentation

### 3.1 Slide Outline
#### Slide 1: Title
- Paculanang App
- Mobile storefront and order tracking

#### Slide 2: Problem Statement
- Need for a mobile app to browse products, place orders, and receive real-time notifications.

#### Slide 3: Solution
- React Native app with auth, shop, orders, notifications, and profile management.

#### Slide 4: Architecture
- Mobile app
- Backend API
- Google/Firebase auth
- WebSocket notifications

#### Slide 5: Key Features
- Login/register
- Google sign-in
- Product browsing and cart
- Order history
- Real-time notifications

#### Slide 6: Demo Screenshots
- Show Login, Shop, Orders, and Notification flow

#### Slide 7: Build & Run
- Install dependencies
- Run on Android emulator
- Backend requirements

#### Slide 8: Testing & Troubleshooting
- Common issues and fixes

#### Slide 9: Summary
- Benefits, architecture, and next steps

### 3.2 Demo Screenshots
- Login screen
- Shop product list screen
- Orders screen
- Notification example

### 3.3 Conversion Note
To create PDF slides from this markdown, use a markdown presentation tool such as Marp, Pandoc, or Deckset and export to PDF.

---

## Notes
- Use this `pdf.md` file as the base content to convert into three separate PDF documents.
- Each section should be exported to its own PDF file for User Guide, Technical Documentation, and Presentation.

