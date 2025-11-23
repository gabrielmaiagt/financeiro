'use server';
import { NextResponse } from 'next/server';
import { initializeFirebase } from '@/firebase/server-admin'; // Usando o Admin SDK
import type { Message } from 'firebase-admin/messaging';

export async function POST(request: Request) {
  try {
    const { firestore, messaging } = initializeFirebase();
    const { message, title, link = '/' } = await request.json();

    if (!message || !title) {
      return NextResponse.json({ message: 'Missing message or title in request body.' }, { status: 400 });
    }

    // 1. Get all user profiles
    const profilesSnapshot = await firestore.collection("perfis").get();
    if (profilesSnapshot.empty) {
      console.log("No user profiles found to send notifications to.");
      return NextResponse.json({ message: 'No user profiles found.' }, { status: 200 });
    }

    // 2. Collect all unique FCM tokens
    const tokens: string[] = [];
    profilesSnapshot.forEach((doc) => {
      const user = doc.data();
      if (user.fcmTokens && Array.isArray(user.fcmTokens)) {
        user.fcmTokens.forEach((token: string) => {
          if (!tokens.includes(token)) {
            tokens.push(token);
          }
        });
      }
    });

    if (tokens.length === 0) {
      console.log("No FCM tokens found across all profiles.");
      return NextResponse.json({ message: 'No FCM tokens found to send notifications to.' }, { status: 200 });
    }

    console.log(`Found ${tokens.length} tokens. Preparing to send push notifications.`);

    // 3. Construct the push notification payload using the Admin SDK's type
    const payload: Message = {
      notification: {
        title: title,
        body: message,
      },
      webpush: {
        notification: {
            icon: "/icon-192x192.png",
        },
        fcmOptions: {
          link: link, 
        },
      },
      tokens: tokens, // Use 'tokens' for multicast with the Admin SDK
    };

    // 4. Send the message to all collected tokens
    // The Admin SDK uses sendEachForMulticast for this
    const response = await messaging.sendEachForMulticast(payload as any); // Cast because of some type mismatches in admin SDK
    console.log(`Successfully sent ${response.successCount} push notifications.`);

    if (response.failureCount > 0) {
      console.error(`Failed to send ${response.failureCount} push notifications.`);
      // Optional: Add logic to handle and clean up invalid tokens
    }

    return NextResponse.json({ message: 'Push notifications sent successfully!', successCount: response.successCount, failureCount: response.failureCount }, { status: 200 });

  } catch (error) {
    console.error('Error sending push notifications:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ message: 'Error sending push notifications.', error: errorMessage }, { status: 500 });
  }
}
