import * as Burnt from 'burnt';
import { Platform, ToastAndroid } from 'react-native';

/** Shows a toast. Burnt only displays the title on Android, so the message is shown there directly. */
export function showToast(options: Parameters<typeof Burnt.toast>[0]): void {
  if (Platform.OS === 'android') {
    ToastAndroid.show(options.message ?? options.title, ToastAndroid.LONG);
    return;
  }

  Burnt.toast(options);
}
