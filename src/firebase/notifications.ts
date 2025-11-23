'use client';

import { getMessaging, getToken } from 'firebase/messaging';
import { getApp } from 'firebase/app';
import { doc, updateDoc, arrayUnion, getFirestore, collection, getDocs } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const VAPID_KEY = process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY;

async function saveTokenToProfile(token: string) {
    const auth = getAuth();
    const firestore = getFirestore();
    const user = auth.currentUser;

    if (!user) {
        console.error("User not authenticated. Cannot save FCM token.");
        return;
    }
    
    const profilesRef = collection(firestore, 'perfis');
    
    try {
        const querySnapshot = await getDocs(profilesRef);

        if (querySnapshot.empty) {
            console.error("No user profiles found to save token to.");
            return;
        }

        const updatePromises = querySnapshot.docs.map(profileDoc => {
            const profileRef = doc(firestore, 'perfis', profileDoc.id);
            const userProfile = profileDoc.data();
            if (userProfile.fcmTokens && userProfile.fcmTokens.includes(token)) {
                return Promise.resolve(); 
            }
            return updateDoc(profileRef, {
                fcmTokens: arrayUnion(token)
            });
        });

        await Promise.all(updatePromises);
        console.log('FCM Token successfully saved to all user profiles.');
    } catch (error) {
        console.error("Error saving FCM token across profiles: ", error);
    }
}


export async function requestNotificationPermission(): Promise<boolean> {
    console.log('Requesting notification permission...');

    if (!VAPID_KEY) {
        console.error("VAPID key not configured. Cannot request notification permission.");
        return false;
    }

    if (typeof window === 'undefined' || !('serviceWorker' in navigator) || !('Notification' in window)) {
        console.error("This browser does not support push notifications.");
        return false;
    }
  
    try {
        const permission = await Notification.requestPermission();
    
        if (permission === 'granted') {
            console.log('Notification permission granted.');
            const messaging = getMessaging(getApp());
            const currentToken = await getToken(messaging, { vapidKey: VAPID_KEY });
    
            if (currentToken) {
                console.log('FCM Token:', currentToken);
                await saveTokenToProfile(currentToken);
                return true;
            } else {
                console.log('No registration token available. Request permission to generate one.');
                return false;
            }
        } else {
            console.log('Unable to get permission to notify.');
            return false;
        }
    } catch (err) {
        console.error('An error occurred while retrieving token or requesting permission. ', err);
        return false;
    }
}
