/*
 * Firebase web configuration.
 *
 * Leave `apiKey` empty to run the Academy in guest-only mode (progress stays
 * in this browser). To enable Google sign-in and cross-device sync, create a
 * Firebase project and paste its *web app* config here — see
 * docs/ACCOUNTS_AND_CERTIFICATES.md for the exact steps.
 *
 * These values are not secrets: Firebase web config identifies the project and
 * is designed to be public. Access is enforced by firestore.rules and by the
 * authorised domains list in Firebase Authentication.
 */

export const FIREBASE_CONFIG = {
  apiKey: "AIzaSyAQrRTpsBfukdhAt-aTM1FZsbzFYtygZDY",
  authDomain: "devfoundy-acadamy.firebaseapp.com",
  projectId: "devfoundy-acadamy",
  appId: "1:856195186300:web:11d9378415d99b352153f9",
};

export const FIREBASE_SDK_VERSION = "12.0.0";

