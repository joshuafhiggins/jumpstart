const fs = require('fs');
const path = require('path');
const { AndroidConfig, withAndroidManifest, withDangerousMod } = require('expo/config-plugins');

const TILE_SERVICE = 'appintents.WakeDeviceTile';

/**
 * Wires up the Kotlin in app-intents: the widget's link handling and the Quick Settings tile.
 * This plugin must be listed before expo-widgets so it runs after the widget provider is written.
 */
function withAndroidActions(config) {
  return withWidgetLinks(withManifestEntries(config));
}

function withManifestEntries(config) {
  return withAndroidManifest(config, config => {
    const application = AndroidConfig.Manifest.getMainApplicationOrThrow(config.modResults);

    // UpSnap servers are usually plain http on the local network, which Android blocks by default.
    application.$['android:usesCleartextTraffic'] = 'true';

    application.service = [
      ...(application.service ?? []).filter(service => service.$['android:name'] !== TILE_SERVICE),
      {
        $: {
          'android:name': TILE_SERVICE,
          'android:label': 'Wake Device',
          'android:icon': '@drawable/ic_wake',
          'android:permission': 'android.permission.BIND_QUICK_SETTINGS_TILE',
          'android:exported': 'true',
        },
        'intent-filter': [
          { action: [{ $: { 'android:name': 'android.service.quicksettings.action.QS_TILE' } }] },
        ],
      },
    ];
    return config;
  });
}

function withWidgetLinks(config) {
  return withDangerousMod(config, [
    'android',
    config => {
      const { projectRoot, platformProjectRoot } = config.modRequest;
      const main = path.join(platformProjectRoot, 'app/src/main');

      fs.cpSync(path.join(projectRoot, 'assets/android'), path.join(main, 'res/drawable'), {
        recursive: true,
      });

      const providerPath = path.join(
        main,
        'java',
        ...AndroidConfig.Package.getPackage(config).split('.'),
        'DeviceControlProvider.kt'
      );
      if (!fs.existsSync(providerPath)) {
        throw new Error(
          'expo-widgets has not generated DeviceControlProvider.kt yet. List ./plugins/withAndroidActions before expo-widgets in the plugins array.'
        );
      }

      const source = fs.readFileSync(providerPath, 'utf8');
      const next = source
        .replace(
          'import expo.modules.widgets.ExpoWidgetsAppWidgetProvider',
          'import appintents.DeviceLinkWidgetProvider'
        )
        .replace(': ExpoWidgetsAppWidgetProvider(', ': DeviceLinkWidgetProvider(');
      if (!next.includes(': DeviceLinkWidgetProvider(')) {
        throw new Error('Could not find ExpoWidgetsAppWidgetProvider in DeviceControlProvider.kt.');
      }
      fs.writeFileSync(providerPath, next);
      return config;
    },
  ]);
}

module.exports = withAndroidActions;
