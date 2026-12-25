package appintents

import android.net.Uri
import androidx.core.content.pm.ShortcutInfoCompat
import androidx.core.content.pm.ShortcutManagerCompat
import androidx.core.graphics.drawable.IconCompat
import expo.modules.kotlin.exception.Exceptions
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition
import expo.modules.kotlin.records.Field
import expo.modules.kotlin.records.Record

class ShortcutDevice : Record {
  @Field val id: String = ""
  @Field val name: String = ""
}

/**
 * Publishes a "wake" launcher shortcut per device, the Android counterpart of the Siri shortcuts.
 * WakeDeviceTile offers the same list.
 */
class DeviceShortcuts : Module() {
  override fun definition() = ModuleDefinition {
    Name("DeviceShortcuts")

    Function("setDevices") { devices: List<ShortcutDevice> ->
      val context = appContext.reactContext ?: throw Exceptions.ReactContextLost()
      val icon = context.resources.getIdentifier("ic_wake_shortcut", "drawable", context.packageName)
      val limit = ShortcutManagerCompat.getMaxShortcutCountPerActivity(context)

      val shortcuts = devices.take(limit).mapIndexed { index, device ->
        val link = Uri.Builder()
          .scheme("remotewol-upsnap")
          .authority("action")
          .appendPath("wake")
          .appendPath(device.id)
          .build()
        ShortcutInfoCompat.Builder(context, device.id)
          .setShortLabel(device.name)
          .setLongLabel("Wake ${device.name}")
          .setIcon(IconCompat.createWithResource(context, icon))
          .setIntent(appLinkIntent(context, link))
          .setRank(index)
          .build()
      }
      ShortcutManagerCompat.setDynamicShortcuts(context, shortcuts)
    }
  }
}
