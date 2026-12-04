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
  apiKey: "",
  authDomain: "",
  projectId: "",
  appId: "",
};

export const FIREBASE_SDK_VERSION = "12.0.0";
