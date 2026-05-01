package com.silverproject_demo

import android.graphics.Color   // ✅ Add this
import android.os.Bundle
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsControllerCompat  // ✅ Add this
import com.facebook.react.ReactActivity
import com.facebook.react.ReactActivityDelegate
import com.facebook.react.defaults.DefaultNewArchitectureEntryPoint.fabricEnabled
import com.facebook.react.defaults.DefaultReactActivityDelegate

class MainActivity : ReactActivity() {

  override fun getMainComponentName(): String = "SilverProject"

  override fun createReactActivityDelegate(): ReactActivityDelegate =
      DefaultReactActivityDelegate(this, mainComponentName, fabricEnabled)

  override fun onCreate(savedInstanceState: Bundle?) {
    super.onCreate(null)

    // ✅ Edge-to-edge content
    WindowCompat.setDecorFitsSystemWindows(window, false)

    // ✅ Transparent white for status/navigation bars
window.statusBarColor = Color.TRANSPARENT
window.navigationBarColor = Color.TRANSPARENT

    // ✅ Control system bar icons
    val insetsController = WindowInsetsControllerCompat(window, window.decorView)
    insetsController.isAppearanceLightStatusBars = true   // dark icons for light bg
    insetsController.isAppearanceLightNavigationBars = true
  }
}
