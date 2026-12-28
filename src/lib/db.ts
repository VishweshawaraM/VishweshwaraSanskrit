// The database only. Public pages use this; the sign-in code (see firebase.ts) loads for the admin alone.
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

export const app = initializeApp(firebaseConfig);
// This Firebase project has ONE Firestore database, named below (created by AI Studio). There is no "(default)" database.
const FIRESTORE_DATABASE_ID = 'ai-studio-vishweshwarasans-efdc7654-2f2a-425c-adc3-80166c75f625';
export const db = getFirestore(app, FIRESTORE_DATABASE_ID);
