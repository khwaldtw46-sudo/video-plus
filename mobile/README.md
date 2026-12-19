# Video Plus Mobile (prototype)

This is the native-app prototype. The existing Render website is unchanged.

## What this prototype does
- Registers Android share intents for text, URLs, and video files.
- Enables the iOS share extension configuration for text, web URLs, and movie files.
- Displays incoming shared payloads in the app.

Incoming sharing in expo-sharing is experimental. It requires a native build; Expo Go cannot validate the share extension/intent filters.

## Build Android
1. Install Node.js and EAS CLI: `npm install -g eas-cli`
2. From this folder run `npm install`
3. Run `npx expo install --check` and resolve any SDK version mismatches with `npx expo install`.
4. Run `eas login`, then `eas build:configure`.
5. Run `eas build --platform android --profile preview`.
6. Download and install the generated APK on an Android device.

## iPhone
An iOS native build with the Share Extension requires Apple signing and an Apple Developer account for ordinary device distribution. No iOS build has been created yet.

## Scope
This prototype receives shares; it does not bypass DRM or platform restrictions and does not yet download videos from arbitrary platforms. Only sources that explicitly permit downloads can be supported.
