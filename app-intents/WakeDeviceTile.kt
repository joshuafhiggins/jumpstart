package appintents

import android.annotation.SuppressLint
import android.app.AlertDialog
import android.app.PendingIntent
import android.content.Intent
import android.net.Uri
import android.os.Build
import android.service.quicksettings.Tile
import android.service.quicksettings.TileService
import androidx.core.content.pm.ShortcutManagerCompat

/**
 * Quick Settings tile, the Android counterpart of the Control Center wake control.
 * Tiles have no configuration, so it asks which device to wake when there is more than one.
 */
class WakeDeviceTile : TileService() {
  override fun onStartListening() {
    qsTile?.apply {
      state = Tile.STATE_INACTIVE
      updateTile()
    }
  }

  override fun onClick() {
    if (isLocked) unlockAndRun(::chooseDevice) else chooseDevice()
  }

  private fun chooseDevice() {
    val shortcuts = ShortcutManagerCompat.getDynamicShortcuts(this).sortedBy { it.rank }
    if (shortcuts.size <= 1) {
      open(shortcuts.firstOrNull()?.intent ?: appLinkIntent(this, Uri.parse("remotewol-upsnap://")))
      return
    }

    val dialog = AlertDialog.Builder(this)
      .setTitle("Wake Device")
      .setItems(shortcuts.map { it.shortLabel }.toTypedArray()) { _, index ->
        open(shortcuts[index].intent)
      }
      .create()
    showDialog(dialog)
  }

  @SuppressLint("StartActivityAndCollapseDeprecated")
  private fun open(intent: Intent) {
    intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.UPSIDE_DOWN_CAKE) {
      val flags = PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT
      startActivityAndCollapse(PendingIntent.getActivity(this, 0, intent, flags))
    } else {
      @Suppress("DEPRECATION")
      startActivityAndCollapse(intent)
    }
  }
}
