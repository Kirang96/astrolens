import firebase from '@react-native-firebase/app';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { getFirebaseConfig, isFirebaseConfigValid } from './secureConfig';

// Secure configuration
const firebaseConfig = getFirebaseConfig();

// Validate configuration
export const firebaseEnabled = isFirebaseConfigValid();

let _fbAuth: any = null;
let _db: any = null;
let _fbStorage: any = null;
let _fbFunctions: any = null;
let _firestoreModule: any = null;

// Initialize Firebase with improved error handling and security
export const initializeFirebase = async (): Promise<boolean> => {
  // Early exit if Firebase is not enabled
  if (!firebaseEnabled) {
    console.warn('Firebase is disabled - skipping initialization');
    return false;
  }
  
  try {
    // Check if Firebase is already initialized
    if (firebase.apps.length === 0) {
      firebase.initializeApp(firebaseConfig);
    }

    // Small delay to ensure the native React Native New Architecture bridge is fully settled
    // before making heavy library calls (helps with MiUI/Oppo stability).
    await new Promise(resolve => setTimeout(resolve, 800));

    const webClientId = firebaseConfig.appId; // This should be handled differently for security
    if (webClientId) {
      GoogleSignin.configure({ webClientId, offlineAccess: true });
    }
    
    // Safely load Firebase modules with error handling
    const authModule = require('@react-native-firebase/auth');
    _fbAuth = (authModule.default ? authModule.default() : authModule());

    const firestoreModule = require('@react-native-firebase/firestore');
    _firestoreModule = (firestoreModule.default || firestoreModule);
    _db = (typeof _firestoreModule === 'function' ? _firestoreModule() : _firestoreModule);

    const storageModule = require('@react-native-firebase/storage');
    _fbStorage = (storageModule.default ? storageModule.default() : storageModule());

    const functionsModule = require('@react-native-firebase/functions');
    _fbFunctions = (functionsModule.default ? functionsModule.default() : functionsModule());
    
    console.log('Firebase Services initialized successfully.');
    return true;
  } catch (error) {
    console.error('Firebase initialization failed:', error);
    // Return false to indicate initialization failure, but don't crash
    return false;
  }
};

// Safe exports with null checks
export const fbAuth = _fbAuth || null;
export const db = _db || null;
export const fbStorage = _fbStorage || null;
export const fbFunctions = _fbFunctions || null;
export const firestore = _firestoreModule || null;
