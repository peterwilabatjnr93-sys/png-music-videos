import { Capacitor } from '@capacitor/core';
import {
  AdMob,
  AdmobConsentStatus,
  BannerAdPosition,
  BannerAdSize
} from '@capacitor-community/admob';

// Google-provided Android demo IDs. These never generate publisher earnings.
const ANDROID_TEST_APP_ID = 'ca-app-pub-3940256099942544~3347511713';
const ANDROID_TEST_BANNER_ID = 'ca-app-pub-3940256099942544/6300978111';

async function startTestAds() {
  if (!Capacitor.isNativePlatform() || Capacitor.getPlatform() !== 'android') return;

  try {
    // The Android manifest is configured with Google's official sample app ID.
    let consent = await AdMob.requestConsentInfo();
    if (
      consent.isConsentFormAvailable &&
      consent.status === AdmobConsentStatus.REQUIRED
    ) {
      consent = await AdMob.showConsentForm();
    }
    if (!consent.canRequestAds) {
      console.info('[PNG Music & Culture] Ads not requested: consent is not ready.');
      return;
    }

    await AdMob.initialize();
    await AdMob.showBanner({
      adId: ANDROID_TEST_BANNER_ID,
      adSize: BannerAdSize.ADAPTIVE_BANNER,
      position: BannerAdPosition.BOTTOM_CENTER,
      margin: 0,
      isTesting: true
    });
    console.info('[PNG Music & Culture] Google test banner requested.');
  } catch (error) {
    // Ad failures must never prevent music playback or app startup.
    console.warn('[PNG Music & Culture] Test ads unavailable:', error);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', startTestAds, { once: true });
} else {
  startTestAds();
}
