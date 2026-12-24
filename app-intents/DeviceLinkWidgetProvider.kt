package appintents

import android.content.Context
import android.content.Intent
import android.net.Uri
import expo.modules.widgets.ExpoWidgetsAppWidgetProvider

private const val TARGET_EXTRA = "expo.modules.widgets.extra.TARGET"
private const val LINK_PREFIX = "remotewol-upsnap://"

/** Opens an app link inside this app. */
fun appLinkIntent(context: Context, link: Uri): Intent =
  Intent(Intent.ACTION_VIEW, link)
    .setPackage(context.packageName)
    .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)

/**
 * Opens widget buttons whose `target` is an app link. expo-widgets only reports presses to JS that
 * is already running, so without this a tap does nothing while the app is closed.
 */
open class DeviceLinkWidgetProvider(widgetName: String) : ExpoWidgetsAppWidgetProvider(widgetName) {
  override fun onReceive(context: Context, intent: Intent) {
    val target = intent.getStringExtra(TARGET_EXTRA)
    if (target != null && target.startsWith(LINK_PREFIX)) {
      context.startActivity(appLinkIntent(context, Uri.parse(target)))
      return
    }

    super.onReceive(context, intent)
  }
}
