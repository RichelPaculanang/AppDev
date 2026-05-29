import { GoogleSignin, statusCodes } from '@react-native-google-signin/google-signin';

GoogleSignin.configure({
  webClientId: '731276779635-1q5r2oa1foqup486665csr3ogflv5dt8.apps.googleusercontent.com',
  offlineAccess: true,
});

export const signInWithGoogle = async () => {
  try {
    console.log('[signInWithGoogle] start');
    await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });

    const currentUser = await GoogleSignin.getCurrentUser();
    console.log('[signInWithGoogle] currentUser:', currentUser);
    if (currentUser) {
      await GoogleSignin.signOut();
      console.log('[signInWithGoogle] signed out existing currentUser');
    }

    const userInfo = await GoogleSignin.signIn();
    console.log('[signInWithGoogle] userInfo:', userInfo);

    // Try to sign into Firebase Auth if the module is installed and configured.
    try {
      const authModule = await import('@react-native-firebase/auth');
      const auth = (authModule as any).default ?? authModule;

      // Try to obtain tokens (idToken / accessToken) to build a Firebase credential.
      let idToken: string | undefined = (userInfo as any).idToken;
      let accessToken: string | undefined;
      try {
        const tokens = await GoogleSignin.getTokens();
        console.log('[signInWithGoogle] tokens:', tokens);
        idToken = idToken || tokens.idToken;
        accessToken = tokens.accessToken;
      } catch (tokenErr) {
        console.warn('[signInWithGoogle] getTokens failed:', tokenErr);
      }

      if (!idToken) {
        const warning =
          'Google sign-in succeeded but no idToken was returned. Ensure `webClientId` is the Web OAuth client ID from Google Cloud Console and add your app SHA-1 to the Firebase console. Firebase sign-in skipped.';
        console.warn('[signInWithGoogle] warning:', warning);
        return { success: true, userInfo, warning };
      }

      const credential = (auth as any).GoogleAuthProvider.credential(idToken, accessToken);
      const firebaseUser = await (auth as any)().signInWithCredential(credential);
      console.log('[signInWithGoogle] firebaseUser:', firebaseUser);

      return { success: true, userInfo, firebaseUser };
    } catch (firebaseErr: any) {
      const msg = (firebaseErr && firebaseErr.message) || String(firebaseErr);
      console.error('[signInWithGoogle] firebaseErr:', firebaseErr);
      if (/Cannot find module|not installed|failed to resolve/i.test(msg)) {
        const warning =
          'Firebase Auth not installed. Install @react-native-firebase/auth to sign into Firebase with Google. Firebase sign-in skipped.';
        return { success: true, userInfo, warning };
      }

      return { success: false, error: `Firebase sign-in failed: ${msg}`, rawError: firebaseErr };
    }
  } catch (error: any) {
    let message = 'Google sign-in failed.';

    if (error && typeof error === 'string' && /network|request failed/i.test(error)) {
      message = 'Network error: please check your device internet connection.';
    } else if (error && error.message && /network|request failed/i.test(error.message)) {
      message = 'Network error: please check your device internet connection.';
    } else if (error.code === statusCodes.SIGN_IN_CANCELLED) {
      message = 'Sign in cancelled.';
    } else if (error.code === statusCodes.IN_PROGRESS) {
      message = 'Sign in is already in progress.';
    } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
      message = 'Google Play Services is not available or outdated.';
    } else if (error.message) {
      message = error.message;
    }

    // Log raw error for debugging in native logs
    try {
      console.error('[signInWithGoogle] error:', error);
    } catch (e) {
      // ignore
    }

    return { success: false, error: message, code: error?.code, rawError: error };
  }
};