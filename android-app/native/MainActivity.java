package com.tomekkno.level4;

import android.os.Bundle;
import androidx.activity.OnBackPressedCallback;
import com.getcapacitor.BridgeActivity;

/** KlasaUp 4 na Androidzie: systemowy przycisk Wstecz cofa w aplikacji (window.__klasaupBack),
    a dopiero na ekranie startowym zamyka aplikację. */
public class MainActivity extends BridgeActivity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        registerPlugin(AndroidFilesPlugin.class);
        super.onCreate(savedInstanceState);
        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                if (getBridge() == null || getBridge().getWebView() == null) { systemBack(this); return; }
                getBridge().getWebView().evaluateJavascript(
                    "(function(){try{return window.__klasaupBack&&window.__klasaupBack()?'1':'0'}catch(e){return '0'}})()",
                    value -> { if (!"\"1\"".equals(value)) systemBack(this); });
            }
        });
    }

    private void systemBack(OnBackPressedCallback cb) {
        cb.setEnabled(false);
        getOnBackPressedDispatcher().onBackPressed();
        cb.setEnabled(true);
    }
}
