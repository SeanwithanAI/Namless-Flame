package com.namelessflame.game;

import android.app.Activity;
import android.graphics.Color;
import android.graphics.Insets;
import android.hardware.input.InputManager;
import android.os.Build;
import android.os.Bundle;
import android.view.DisplayCutout;
import android.view.InputDevice;
import android.view.KeyEvent;
import android.view.MotionEvent;
import android.view.RoundedCorner;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;

/**
 * The Nameless Flame on Android: the same single-page game as the desktop build (assets/index.html), full screen
 * in landscape. Saves, settings and achievements are kept in the WebView's localStorage. The game draws its own
 * touch controls (game/src/58_touch.js); the back button and leaving the app are passed to it.
 * Controllers (a handheld's built-in one, like the AYN Thor's, or a Bluetooth pad) are read here and passed to the
 * game as a standard-layout gamepad, since a WebView does not reliably expose gamepads itself. While one is
 * connected the game hides its touch controls.
 * The game fits inside what the screen really shows: any system bar that is visible, a camera cutout, and the
 * screen's rounded corners are kept clear (fitToScreen), so no text is lost under them.
 */
public class MainActivity extends Activity implements InputManager.InputDeviceListener {
    private WebView web;
    private FrameLayout root;
    private boolean pageReady = false;
    private final boolean[] keys = new boolean[17];   // standard gamepad button order: A B X Y LB RB LT RT Back Start LS RS Up Down Left Right Home
    private final boolean[] hat = new boolean[4];     // d-pad reported as an axis: up down left right
    private final boolean[] trig = new boolean[2];    // analogue triggers: left right
    private final float[] axes = new float[4];        // left stick x y, right stick x y
    private String padName = "", lastSent = "";

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        if (Build.VERSION.SDK_INT >= 28) {
            WindowManager.LayoutParams lp = getWindow().getAttributes();
            lp.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
            getWindow().setAttributes(lp);
        }
        web = new WebView(this);
        web.setBackgroundColor(Color.rgb(5, 3, 6));
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        web.setWebViewClient(new WebViewClient() {
            @Override
            public void onPageFinished(WebView v, String url) { pageReady = true; reportControllers(); }
        });
        ((InputManager) getSystemService(INPUT_SERVICE)).registerInputDeviceListener(this, null);
        root = new FrameLayout(this);
        root.setBackgroundColor(Color.rgb(5, 3, 6));
        root.addView(web, new FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT));
        root.setOnApplyWindowInsetsListener((v, insets) -> { fitToScreen(insets); return insets; });
        setContentView(root);
        hideSystemBars();
        root.requestApplyInsets();
        web.loadUrl("file:///android_asset/index.html");
    }

    @SuppressWarnings("deprecation")
    private void hideSystemBars() {
        if (Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false);
            WindowInsetsController c = getWindow().getInsetsController();
            if (c != null) {
                c.hide(WindowInsets.Type.statusBars() | WindowInsets.Type.navigationBars());
                c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            }
        } else {
            getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                    | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                    | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                    | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN);
        }
    }

    /**
     * Pads the game in from the edges the screen cannot show: system bars while they are visible (hidden ones take
     * no room), a display cutout, and rounded corners (inset by 0.3 of the corner radius, where the curve meets
     * the diagonal). The page fits itself to what is left, keeping its aspect ratio.
     */
    @SuppressWarnings("deprecation")
    private void fitToScreen(WindowInsets in) {
        int l = 0, t = 0, r = 0, b = 0;
        if (Build.VERSION.SDK_INT >= 30) {
            Insets s = in.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
            l = s.left; t = s.top; r = s.right; b = s.bottom;
        } else if (Build.VERSION.SDK_INT >= 28) {
            DisplayCutout c = in.getDisplayCutout();
            if (c != null) { l = c.getSafeInsetLeft(); t = c.getSafeInsetTop(); r = c.getSafeInsetRight(); b = c.getSafeInsetBottom(); }
        }
        if (Build.VERSION.SDK_INT >= 31) {
            int rad = 0;
            for (int pos : new int[]{RoundedCorner.POSITION_TOP_LEFT, RoundedCorner.POSITION_TOP_RIGHT,
                    RoundedCorner.POSITION_BOTTOM_LEFT, RoundedCorner.POSITION_BOTTOM_RIGHT}) {
                RoundedCorner c = in.getRoundedCorner(pos);
                if (c != null) rad = Math.max(rad, c.getRadius());
            }
            int k = (int) Math.ceil(rad * 0.3);
            l = Math.max(l, k); t = Math.max(t, k); r = Math.max(r, k); b = Math.max(b, k);
        }
        if (root.getPaddingLeft() != l || root.getPaddingTop() != t || root.getPaddingRight() != r || root.getPaddingBottom() != b)
            root.setPadding(l, t, r, b);
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) { hideSystemBars(); root.requestApplyInsets(); }
    }

    // Back opens the pause menu in play, and goes back in menus (the game's own Back).
    @SuppressWarnings("deprecation")
    @Override
    public void onBackPressed() {
        web.evaluateJavascript("window.__androidBack&&window.__androidBack()", null);
    }

    // Leaving the app pauses the game and its sound.
    @Override
    protected void onPause() {
        web.evaluateJavascript("window.__androidPause&&window.__androidPause()", null);
        web.onPause();
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        web.onResume();
        web.evaluateJavascript("window.__androidResume&&window.__androidResume()", null);
    }

    @Override
    protected void onDestroy() {
        ((InputManager) getSystemService(INPUT_SERVICE)).unregisterInputDeviceListener(this);
        if (web != null) web.destroy();
        super.onDestroy();
    }

    // ---- controllers ----
    private static boolean isController(int sources) {
        return (sources & InputDevice.SOURCE_GAMEPAD) == InputDevice.SOURCE_GAMEPAD
                || (sources & InputDevice.SOURCE_JOYSTICK) == InputDevice.SOURCE_JOYSTICK;
    }

    private static String clean(String s) { return s == null ? "" : s.replaceAll("[^A-Za-z0-9 ._-]", ""); }

    /** Tells the game whether a controller is connected (it hides the touch controls while one is). */
    private void reportControllers() {
        if (!pageReady) return;
        String found = null;
        for (int id : InputDevice.getDeviceIds()) {
            InputDevice d = InputDevice.getDevice(id);
            if (d != null && !d.isVirtual() && isController(d.getSources())) { found = d.getName(); break; }
        }
        if (found != null) padName = clean(found);
        web.evaluateJavascript("window.__androidPadConnected&&window.__androidPadConnected(" + (found != null) + ",'" + clean(found) + "')", null);
    }

    @Override public void onInputDeviceAdded(int id) { reportControllers(); }
    @Override public void onInputDeviceRemoved(int id) { reportControllers(); }
    @Override public void onInputDeviceChanged(int id) { reportControllers(); }

    private static int buttonIndex(int code) {
        switch (code) {
            case KeyEvent.KEYCODE_BUTTON_A: return 0;
            case KeyEvent.KEYCODE_BUTTON_B: return 1;
            case KeyEvent.KEYCODE_BUTTON_X: return 2;
            case KeyEvent.KEYCODE_BUTTON_Y: return 3;
            case KeyEvent.KEYCODE_BUTTON_L1: return 4;
            case KeyEvent.KEYCODE_BUTTON_R1: return 5;
            case KeyEvent.KEYCODE_BUTTON_L2: return 6;
            case KeyEvent.KEYCODE_BUTTON_R2: return 7;
            case KeyEvent.KEYCODE_BUTTON_SELECT: return 8;
            case KeyEvent.KEYCODE_BUTTON_START: return 9;
            case KeyEvent.KEYCODE_BUTTON_THUMBL: return 10;
            case KeyEvent.KEYCODE_BUTTON_THUMBR: return 11;
            case KeyEvent.KEYCODE_DPAD_UP: return 12;
            case KeyEvent.KEYCODE_DPAD_DOWN: return 13;
            case KeyEvent.KEYCODE_DPAD_LEFT: return 14;
            case KeyEvent.KEYCODE_DPAD_RIGHT: return 15;
            case KeyEvent.KEYCODE_BUTTON_MODE: return 16;
            default: return -1;
        }
    }

    @Override
    public boolean dispatchKeyEvent(KeyEvent e) {
        int i = buttonIndex(e.getKeyCode()), src = e.getSource();
        boolean fromPad = isController(src) || (src & InputDevice.SOURCE_DPAD) == InputDevice.SOURCE_DPAD || KeyEvent.isGamepadButton(e.getKeyCode());
        if (i >= 0 && fromPad) {
            if (e.getAction() == KeyEvent.ACTION_DOWN) keys[i] = true;
            else if (e.getAction() == KeyEvent.ACTION_UP) keys[i] = false;
            if (e.getDevice() != null) padName = clean(e.getDevice().getName());
            sendPad();
            return true;
        }
        return super.dispatchKeyEvent(e);
    }

    @Override
    public boolean dispatchGenericMotionEvent(MotionEvent e) {
        if ((e.getSource() & InputDevice.SOURCE_JOYSTICK) == InputDevice.SOURCE_JOYSTICK && e.getAction() == MotionEvent.ACTION_MOVE) {
            axes[0] = e.getAxisValue(MotionEvent.AXIS_X);
            axes[1] = e.getAxisValue(MotionEvent.AXIS_Y);
            axes[2] = e.getAxisValue(MotionEvent.AXIS_Z);
            axes[3] = e.getAxisValue(MotionEvent.AXIS_RZ);
            float hx = e.getAxisValue(MotionEvent.AXIS_HAT_X), hy = e.getAxisValue(MotionEvent.AXIS_HAT_Y);
            hat[0] = hy < -0.5f; hat[1] = hy > 0.5f; hat[2] = hx < -0.5f; hat[3] = hx > 0.5f;
            trig[0] = Math.max(e.getAxisValue(MotionEvent.AXIS_LTRIGGER), e.getAxisValue(MotionEvent.AXIS_BRAKE)) > 0.5f;
            trig[1] = Math.max(e.getAxisValue(MotionEvent.AXIS_RTRIGGER), e.getAxisValue(MotionEvent.AXIS_GAS)) > 0.5f;
            if (e.getDevice() != null) padName = clean(e.getDevice().getName());
            sendPad();
            return true;
        }
        return super.dispatchGenericMotionEvent(e);
    }

    /** Sends the controller's state to the game when it changes (game/src/58_touch.js: window.__androidPad). */
    private void sendPad() {
        if (!pageReady) return;
        StringBuilder b = new StringBuilder("window.__androidPad&&window.__androidPad([");
        for (int i = 0; i < 17; i++) {
            boolean on = keys[i] || (i == 6 && trig[0]) || (i == 7 && trig[1]) || (i >= 12 && i <= 15 && hat[i - 12]);
            b.append(i > 0 ? "," : "").append(on ? 1 : 0);
        }
        b.append("],[");
        for (int i = 0; i < 4; i++) b.append(i > 0 ? "," : "").append(Math.round(axes[i] * 100) / 100f);
        b.append("],'").append(padName).append("')");
        String js = b.toString();
        if (js.equals(lastSent)) return;
        lastSent = js;
        web.evaluateJavascript(js, null);
    }
}
