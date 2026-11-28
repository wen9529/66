import { createApp } from 'vue';
import { registerSW } from 'virtual:pwa-register';
import App from './App.vue';
import './index.css';
import './utils/networkConfig';
import { preloadCardAssets } from './utils/cardAssets';
import { preloadMahjongAssets } from './utils/mahjongAssets';

registerSW({ immediate: true });

// Immediately preload all card and mahjong SVG assets into memory
preloadCardAssets();
preloadMahjongAssets();

createApp(App).mount('#app');

