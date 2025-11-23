// This file is meant for server-side Firebase initialization (e.g., in API routes)
// It uses service account credentials for admin privileges.

import { initializeApp, getApp, getApps, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { getMessaging } from 'firebase-admin/messaging';


// IMPORTANT: In a real production environment, use environment variables
// to store your service account key, don't hardcode it.
// For this example, we'll simulate it. This part needs to be configured
// with your actual service account JSON file content.

const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT
  ? JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)
  : {
      "type": "service_account",
      // You would download this from your Firebase project settings
      "project_id": "your-project-id",
      "private_key_id": "your-private-key-id",
      "private_key": "-----BEGIN PRIVATE KEY-----\\nYOUR_PRIVATE_KEY\\n-----END PRIVATE KEY-----\\n",
      "client_email": "your-client-email@your-project-id.iam.gserviceaccount.com",
      "client_id": "your-client-id",
      "auth_uri": "https://accounts.google.com/o/oauth2/auth",
      "token_uri": "https://oauth2.googleapis.com/token",
      "auth_provider_x509_cert_url": "https://www.googleapis.com/oauth2/v1/certs",
      "client_x509_cert_url": "your-client-x509-cert-url"
    };

// This function initializes the Firebase Admin SDK if it hasn't been already.
export function initializeFirebase() {
  if (!getApps().length) {
    initializeApp({
        // Use credentials only if they are available and not the placeholder
        credential: serviceAccount.project_id !== 'your-project-id' ? cert(serviceAccount) : undefined
    });
  }

  // If already initialized, just return the SDKs
  return {
    firestore: getFirestore(),
    messaging: getMessaging(),
  };
}