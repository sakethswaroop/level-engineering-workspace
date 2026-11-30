# Level native app project

This is a Capacitor app project around the existing Level interface. App files are bundled locally in `www/`, so the native shell is not dependent on the public website being online.

Android and iOS project folders have already been generated and synced. Dependencies are recorded in `package-lock.json`; the current app source is mirrored in each platform project.

## Android build steps

Requirements: Node.js 22 or newer, Android Studio, and an Android SDK.

1. Open a terminal in this folder and run `npm install`.
2. Create the Android project once with `npx cap add android`.
3. Copy the current app into the native project with `npx cap sync android`.
4. Open Android Studio with `npx cap open android`.
5. Build a debug APK for device testing. After testing, the adult publisher can create a signed Android App Bundle (AAB) for Play Console.

## iOS build steps

Requirements: a Mac with Xcode 26 or newer.

1. Run `npm install` in this folder.
2. Create the iOS project once with `npx cap add ios`.
3. Run `npx cap sync ios`, then `npx cap open ios`.
4. Build and test in Xcode. Store signing and distribution are handled by the adult publisher.

## Store listing and privacy drafts

See [STORE-LISTING.md](STORE-LISTING.md) for the prepared copy and remaining assets. [PRIVACY-POLICY-DRAFT.md](PRIVACY-POLICY-DRAFT.md) describes the current local-only storage behavior; the publisher must review it and host the final policy at a public URL.

## Adult publisher handoff

The adult account owner must install/use the platform build tools, build and test the release, configure signing, create or use their own developer account, complete identity verification, accept the store agreements, handle fees, answer store privacy/content forms, provide a support contact and public privacy-policy URL, and submit the signed build for review. Google Play account registration requires age 18+ and currently lists a US$25 one-time registration fee. Apple requires the legal age of majority in the region and lists a US$99 annual Developer Program membership. Store approval is decided by each store.

Do not share account passwords, payment details, identity documents, or signing keys. The publisher should review the app ID `com.saketh.levelengineering` and choose the final unique ID before the first store submission.
