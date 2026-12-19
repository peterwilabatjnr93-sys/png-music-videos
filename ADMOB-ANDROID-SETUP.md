# PNG Music & Culture — Android and AdMob preparation

This repository now contains a Capacitor Android wrapper and a GitHub Actions workflow that builds an Android debug APK and release AAB.

## Current state

- The existing website remains the source of the app's music and culture catalogue.
- Android wrapper package ID: `com.pngmusicandculture.app`.
- The build uses Google's official sample AdMob application and banner IDs.
- The banner is explicitly configured as a test ad. Test ads do not generate earnings.
- No real publisher ID, live ad unit, signing key, Google Play listing, or payout account is included.

## Build

GitHub Actions runs **Android test build** on pushes to main that change the app files, or manually from the Actions tab. The workflow uploads an APK and AAB artifact.

## Before real advertising

1. The owner must create and verify their own AdMob publisher account.
2. Add the app in AdMob and obtain the real Android application ID and ad unit IDs.
3. Replace the sample IDs through a secure, reviewed configuration change.
4. Complete privacy policy, consent, app-ads.txt and store listing requirements as applicable.
5. Publish the Android app in a supported store and link it in AdMob.
6. Pass Google's app readiness review before expecting normal ad serving.

Never click live ads in your own app or encourage users to click ads. Never use test traffic as real earnings.

## Publication

The owner must control the Google Play Console account, pay any registration fee, complete identity verification, provide required declarations, and approve the release. New personal developer accounts may have additional closed-testing requirements.
