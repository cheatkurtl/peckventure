package de.peckventure.game;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(PeckNetPlugin.class);
        super.onCreate(savedInstanceState);
    }
}
