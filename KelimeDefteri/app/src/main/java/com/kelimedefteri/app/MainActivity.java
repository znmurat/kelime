package com.kelimedefteri.app;

import android.app.Activity;
import android.os.Bundle;
import android.webkit.WebView;

public class MainActivity extends Activity {
    private WebView web;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        web = new WebView(this);
        web.getSettings().setJavaScriptEnabled(true);
        web.getSettings().setDomStorageEnabled(true); // ilerleme burada saklanir
        setContentView(web);
        web.loadUrl("file:///android_asset/index.html");
    }

    // Geri tusu: once ana sayfaya don, ana sayfadaysa uygulamadan cik
    @Override
    public void onBackPressed() {
        web.evaluateJavascript(
            "(function(){var h=document.querySelector('h1');"
            + "if(h&&h.textContent==='Kelime Defteri')return false;home();return true})()",
            moved -> { if (!"true".equals(moved)) finish(); });
    }
}
