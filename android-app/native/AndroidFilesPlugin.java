package com.tomekkno.level4;

import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.print.PrintManager;
import android.util.Base64;
import androidx.core.content.FileProvider;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.File;
import java.io.FileOutputStream;

/** Pliki i wydruk w aplikacji na Androidzie (WebView sam nie pobiera plików, nie ma Web Share i nie drukuje). */
@CapacitorPlugin(name = "AndroidFiles")
public class AndroidFilesPlugin extends Plugin {

    /** zapisuje plik w pamięci podręcznej i otwiera systemowe „Udostępnij” (Dysk, Pliki, e-mail, komunikatory) */
    @PluginMethod
    public void share(PluginCall call) {
        String data = call.getString("data");
        if (data == null) { call.reject("Brak danych pliku"); return; }
        String name = call.getString("name", "plik").replaceAll("[\\\\/:*?\"<>|]", "_");
        String mime = call.getString("mime", "application/octet-stream");
        String title = call.getString("title");
        String text = call.getString("text");
        try {
            File dir = new File(getContext().getCacheDir(), "share");
            if (!dir.exists() && !dir.mkdirs()) throw new Exception("brak katalogu");
            File file = new File(dir, name);
            try (FileOutputStream out = new FileOutputStream(file)) { out.write(Base64.decode(data, Base64.DEFAULT)); }
            Uri uri = FileProvider.getUriForFile(getContext(), getContext().getPackageName() + ".fileprovider", file);
            Intent send = new Intent(Intent.ACTION_SEND);
            send.setType(mime);
            send.putExtra(Intent.EXTRA_STREAM, uri);
            if (title != null) send.putExtra(Intent.EXTRA_SUBJECT, title);
            if (text != null) send.putExtra(Intent.EXTRA_TEXT, text);
            send.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
            Intent chooser = Intent.createChooser(send, title != null ? title : name);
            chooser.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
            getActivity().startActivity(chooser);
            call.resolve();
        } catch (Exception e) {
            call.reject("Nie udało się udostępnić pliku: " + e.getMessage());
        }
    }

    /** systemowy wydruk / zapis do PDF bieżącej strony (z regułami @media print) */
    @PluginMethod
    public void print(PluginCall call) {
        String title = call.getString("title", "KlasaUp 4");
        getActivity().runOnUiThread(() -> {
            try {
                PrintManager pm = (PrintManager) getActivity().getSystemService(Context.PRINT_SERVICE);
                pm.print(title, getBridge().getWebView().createPrintDocumentAdapter(title), null);
                call.resolve();
            } catch (Exception e) {
                call.reject("Drukowanie niedostępne: " + e.getMessage());
            }
        });
    }
}
