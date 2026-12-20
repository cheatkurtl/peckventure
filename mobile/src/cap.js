// Macht das native Mehrspieler-Plugin für das Spiel als window.PeckNet verfügbar
import { Capacitor, registerPlugin } from '@capacitor/core';
if (Capacitor.isNativePlatform()) window.PeckNet = registerPlugin('PeckNet');
