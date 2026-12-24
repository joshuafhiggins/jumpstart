# Jumpstart - Client for UpSnap

A React Native Expo app that connects to an UpSnap server and provides mobile access to all Wake-on-LAN features.

## Features

- 🔌 **Device Management**: View, add, edit, and delete devices
- 💤 **Power Control**: Wake, sleep, reboot, and shutdown devices remotely
- 🔍 **Network Scanning**: Discover devices on your local network
- 👤 **Authentication**: Secure login with username/email and password
- 📱 **Mobile-First UI**: Touch-optimized interface designed for phones, on iOS and Android
- 🧩 **Widgets**: Control devices from the home screen
- ⚡ **Shortcuts**: Siri and a Control Center control on iOS, launcher shortcuts and a Quick Settings tile on Android
- 🎨 **Clean Design**: Modern, intuitive interface with visual status indicators

## Setup

### Prerequisites

- Node.js installed
- Expo CLI installed (`npm install -g expo-cli`)
- An UpSnap server instance running

### Installation

1. Install dependencies:
```bash
npm i
```

2. Start the development server:
```bash
npx expo run
```

3. Run on your preferred platform:
   - iOS: Press `i` in the terminal or run `npx expo run:ios`
   - Android: Press `a` in the terminal or run `npx expo run:android`

### Builds

The `Mobile Build` Gitea action builds the app with EAS on our own runners. Run it from the Actions tab, or from a branch:

```bash
gt workflow run mobile-build.yml --ref <branch> -f profile=preview -f platforms=android
```

- `preview` is a standalone release build, `development` needs a running Metro server, and `preview-simulator` runs on the iOS Simulator.
- Builds are attached to the run as artifacts. Pushing a `v*` tag builds `preview` for both platforms and attaches them to the release.
- It needs an `EXPO_TOKEN` Actions secret.
- iOS `preview` and `development` builds run on real devices, so they fail until ad hoc signing is set up once with `npx eas credentials -p ios`. `preview-simulator` needs no signing.

## Usage

### First Time Setup

1. Open the app
2. Enter your UpSnap server credentials:
   - Server Address
   - Username or Email
   - Password
3. Tap "Login"

### Device Management

#### Adding a Device

1. Tap the "Scan" button in the Devices screen
2. Wait for the network scan to complete
3. Tap on a discovered device to add it to your list

#### Managing Devices

- **View Devices**: Scroll through the list on the main screen
- **Wake Device**: Tap the green "Wake" button on a device card
- **Sleep Device**: Tap the orange "Sleep" button
- **Reboot Device**: Tap the blue "Reboot" button
- **Shutdown Device**: Tap the red "Shutdown" button
- **Delete Device**: Long press a device card

#### Outside the App

| | iOS | Android |
| --- | --- | --- |
| Home screen widget | One device, chosen by long pressing the widget | Every device, in a scrolling list |
| Quick wake | Control Center control | Quick Settings tile |
| Shortcuts | Siri and Shortcuts, for every action | Long press the app icon to wake a device |

These open the app to run the action. The device list and statuses are as recent as the last time the app was open.

### Status Indicators

- 🟢 Green dot: Device is online
- 🔴 Red dot: Device is offline
- 🟠 Orange dot: Status unknown

## Security Notes

- Never expose your UpSnap server to the open web without proper security measures

## Troubleshooting

### Login Issues

- Verify your username/email and password are correct
- Ensure your UpSnap server is accessible

### Network Scan Issues

- Network scanning requires the server to have `nmap` installed
- Scanning may take several minutes to complete
- Make sure your device and server are on the same network

### Device Control Issues

- Verify the device's MAC address is correct
- Ensure Wake-on-LAN is enabled in the device's BIOS/UEFI
- Check that the device is on the same network as the server
- For sleep/shutdown/reboot, ensure the device has the required agent installed

## License

This project is licensed under the MIT License.

## Credits

- UpSnap: https://github.com/seriousm4x/UpSnap
- Built with React Native and Expo
