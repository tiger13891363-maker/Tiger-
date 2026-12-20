import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.tiger.wrist.hq',
  appName: 'TIGER WRIST HQ',
  webDir: 'www',
  bundledWebRuntime: false,
  backgroundColor: '#070a16',
  android: {
    allowMixedContent: false
  }
};

export default config;
