// This file is meant for server-side Firebase initialization (e.g., in API routes)
// It uses service account credentials for admin privileges.

import { initializeApp, getApp, getApps, cert, App } from 'firebase-admin/app';
import { getFirestore, Firestore } from 'firebase-admin/firestore';
import { getMessaging, Messaging } from 'firebase-admin/messaging';

// This is a placeholder for your service account.
// In a real production app, this should be loaded securely from environment variables.
const serviceAccountString = process.env.FIREBASE_SERVICE_ACCOUNT;
const serviceAccount = serviceAccountString 
  ? JSON.parse(Buffer.from(serviceAccountString, 'base64').toString('utf-8'))
  : null;

interface FirebaseAdminServices {
    app: App;
    firestore: Firestore;
    messaging: Messaging;
}

let adminServices: FirebaseAdminServices | null = null;


// This function initializes the Firebase Admin SDK if it hasn't been already.
export function initializeFirebase(): FirebaseAdminServices {
    if (adminServices) {
        return adminServices;
    }

    // Initialize on the server, only if not already initialized.
    if (getApps().length === 0) {
        if (!serviceAccount) {
            // In a local dev environment without the env var, we can't initialize.
            // This is a fallback to prevent crashing. The API route will fail gracefully.
            console.error("Service account credentials not found in environment variables. Firebase Admin SDK not initialized.");
            // We throw an error to make it clear that the initialization failed.
            throw new Error("Firebase Admin SDK failed to initialize. Service account is missing.");
        }
        const app = initializeApp({
            credential: cert(serviceAccount)
        });
        adminServices = {
            app,
            firestore: getFirestore(app),
            messaging: getMessaging(app),
        };
    } else {
        const app = getApp();
        adminServices = {
            app,
            firestore: getFirestore(app),
            messaging: getMessaging(app),
        };
    }
  
    return adminServices;
}
