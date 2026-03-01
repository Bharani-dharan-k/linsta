# Clear All Caches - Icon Not Updating Fix

If your icon still doesn't update after running `npx expo start -c`, try these commands:

## Complete Cache Clear

```bash
# 1. Stop the Expo server (Ctrl+C)

# 2. Clear all caches
cd frontend
npm run start -- --reset-cache

# Or manually:
npx expo start -c --clear

# 3. Clear Metro bundler cache
npx react-native start --reset-cache

# 4. Remove node_modules/.cache
rmdir /s /q node_modules\.cache

# 5. Clear watchman cache (if installed)
watchman watch-del-all

# 6. Restart
npx expo start -c
```

## For Android App Icon:

1. **Uninstall the app** from your device
2. **Clear app data** in Android settings
3. **Rebuild and reinstall** the app

## For iOS App Icon:

1. **Delete the app** from simulator/device
2. **Reset simulator** (Device → Erase All Content and Settings)
3. **Rebuild and reinstall**

## Icon Requirements:

- **icon.png**: 1024x1024 px (main app icon)
- **adaptive-icon.png**: 1024x1024 px (Android foreground)
- **splash-icon.png**: 1242x2436 px minimum (splash screen)
- **favicon.png**: 48x48 px (web)

## Common Issues:

1. ❌ **Icon not square** (must be exactly square dimensions)
2. ❌ **Wrong format** (must be PNG)
3. ❌ **Cache not cleared** (see commands above)
4. ❌ **App not uninstalled** (old icon is cached on device)

## Production Build:

For production builds, run:
```bash
# Android APK
eas build --platform android --profile preview

# iOS
eas build --platform ios --profile preview
```

Icons are baked into the build, so development mode icons may look different.
