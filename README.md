# Notes App – React Native + Supabase

## Overview

This is a simple Notes application built with React Native and Supabase. It supports authentication, secure CRUD operations, and a clean UI. Each user can only see and manage their own notes.

---

## 🚀 Project Setup & Running Locally

1. **Clone the repository:**
   ```sh
   git clone <your-repo-url>
   cd AppcrewAssignment
   ```
2. **Install dependencies:**
   ```sh
   npm install
   # or
   yarn install
   ```
3. **Configure Supabase:**
   - Update `src/lib/supabase.js` with your Supabase project URL and anon key if needed.
4. **Run Metro bundler:**
   ```sh
   npm start
   # or
   yarn start
   ```
5. **Run on Android:**
   ```sh
   npm run android
   # or
   yarn android
   ```
6. **Build APK:**
   ```sh
   cd android && ./gradlew assembleDebug
   # APK will be in android/app/build/outputs/apk/debug/
   ```

---

## 🗄️ Supabase Schema

### Table: `notes`

| Field      | Type        | Description           |
| ---------- | ----------- | --------------------- |
| id         | uuid (PK)   | Unique note ID        |
| title      | text        | Note title            |
| content    | text        | Note content          |
| created_at | timestamptz | Creation timestamp    |
| updated_at | timestamptz | Last update timestamp |
| user_id    | uuid (FK)   | Owner (auth.users.id) |

**Row-level security:** Only allow users to access their own notes.

**Policies Example:**

```sql
-- Enable RLS
alter table notes enable row level security;
-- Policy: Only owner can access
create policy "Users can access own notes" on notes
  for all using (auth.uid() = user_id);
```

---

## 🔐 Authentication Approach

- Uses Supabase Auth (email & password)
- Session is persisted using AsyncStorage
- User stays logged in after app restart
- Logout is available in the app

---

## 🔎 Features

- Sign up, login, logout
- Create, edit, delete, and view notes (user-specific)
- Search notes by title (client-side)
- Clean, readable UI

---

## ⚙️ Assumptions & Trade-offs

- Only one additional feature (search) is implemented as per assignment
- No offline support (search option chosen)
- Supabase keys are stored in code for demo purposes (replace for production)
- No Expo Go, no other backend, no private repo

---

## 📱 APK

- Build the APK using the instructions above. Test on a real device or emulator.

---

## Original React Native CLI Instructions

This is a new [**React Native**](https://reactnative.dev) project, bootstrapped using [`@react-native-community/cli`](https://github.com/react-native-community/cli).

# Getting Started

> **Note**: Make sure you have completed the [Set Up Your Environment](https://reactnative.dev/docs/set-up-your-environment) guide before proceeding.

## Step 1: Start Metro

First, you will need to run **Metro**, the JavaScript build tool for React Native.

To start the Metro dev server, run the following command from the root of your React Native project:

```sh
# Using npm
npm start

# OR using Yarn
yarn start
```

## Step 2: Build and run your app

With Metro running, open a new terminal window/pane from the root of your React Native project, and use one of the following commands to build and run your Android or iOS app:

### Android

```sh
# Using npm
npm run android

# OR using Yarn
yarn android
```

### iOS

For iOS, remember to install CocoaPods dependencies (this only needs to be run on first clone or after updating native deps).

The first time you create a new project, run the Ruby bundler to install CocoaPods itself:

```sh
bundle install
```

Then, and every time you update your native dependencies, run:

```sh
bundle exec pod install
```

For more information, please visit [CocoaPods Getting Started guide](https://guides.cocoapods.org/using/getting-started.html).

```sh
# Using npm
npm run ios

# OR using Yarn
yarn ios
```

If everything is set up correctly, you should see your new app running in the Android Emulator, iOS Simulator, or your connected device.

This is one way to run your app — you can also build it directly from Android Studio or Xcode.

## Step 3: Modify your app

Now that you have successfully run the app, let's make changes!

Open `App.tsx` in your text editor of choice and make some changes. When you save, your app will automatically update and reflect these changes — this is powered by [Fast Refresh](https://reactnative.dev/docs/fast-refresh).

When you want to forcefully reload, for example to reset the state of your app, you can perform a full reload:

- **Android**: Press the <kbd>R</kbd> key twice or select **"Reload"** from the **Dev Menu**, accessed via <kbd>Ctrl</kbd> + <kbd>M</kbd> (Windows/Linux) or <kbd>Cmd ⌘</kbd> + <kbd>M</kbd> (macOS).
- **iOS**: Press <kbd>R</kbd> in iOS Simulator.

## Congratulations! :tada:

You've successfully run and modified your React Native App. :partying_face:

### Now what?

- If you want to add this new React Native code to an existing application, check out the [Integration guide](https://reactnative.dev/docs/integration-with-existing-apps).
- If you're curious to learn more about React Native, check out the [docs](https://reactnative.dev/docs/getting-started).

# Troubleshooting

If you're having issues getting the above steps to work, see the [Troubleshooting](https://reactnative.dev/docs/troubleshooting) page.

# Learn More

To learn more about React Native, take a look at the following resources:

- [React Native Website](https://reactnative.dev) - learn more about React Native.
- [Getting Started](https://reactnative.dev/docs/environment-setup) - an **overview** of React Native and how setup your environment.
- [Learn the Basics](https://reactnative.dev/docs/getting-started) - a **guided tour** of the React Native **basics**.
- [Blog](https://reactnative.dev/blog) - read the latest official React Native **Blog** posts.
- [`@facebook/react-native`](https://github.com/facebook/react-native) - the Open Source; GitHub **repository** for React Native.
