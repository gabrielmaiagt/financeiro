'use server';
import { NextResponse } from 'next/server';
import { initializeFirebase } from '@/firebase/server-admin';
import type { MulticastMessage } from 'firebase-admin/messaging';
import { Timestamp } from 'firebase-admin/firestore';

// Função para logar erros no Firestore
async function logError(firestore: any, error: any, context: string, details?: any) {
  try {
    const errorLog = {
      timestamp: Timestamp.now(),
      message: error.message,
      stack: error.stack,
      context: context,
      details: details || {},
    };
    await firestore.collection('errorLogs').add(errorLog);
    console.error(`[${context}] Error logged to Firestore:`, error.message);
  } catch (logErr) {
    console.error(`[${context}] Failed to log error to Firestore:`, logErr);
    console.error(`[${context}] Original error:`, error.message);
  }
}

async function cleanupInvalidTokens(firestore: any, tokensToRemove: string[]) {
    if (tokensToRemove.length === 0) return;

    console.log(`Cleaning up ${tokensToRemove.length} invalid tokens.`);
    const profilesSnapshot = await firestore.collection('perfis').get();

    const batch = firestore.batch();

    profilesSnapshot.forEach((doc: any) => {
        const user = doc.data();
        const userTokens: string[] = user.fcmTokens || [];
        
        const validTokens = userTokens.filter(token => !tokensToRemove.includes(token));

        // If the token list has changed, update the document
        if (validTokens.length < userTokens.length) {
            const profileRef = firestore.collection('perfis').doc(doc.id);
            batch.update(profileRef, { fcmTokens: validTokens });
        }
    });

    try {
        await batch.commit();
        console.log("Successfully removed invalid tokens from profiles.");
    } catch (error) {
        console.error("Error cleaning up invalid tokens:", error);
        await logError(firestore, error, 'cleanup-invalid-tokens');
    }
}


export async function POST(request: Request) {
  let firestore: any;
  try {
    const adminServices = initializeFirebase();
    firestore = adminServices.firestore;
    const messaging = adminServices.messaging;

    const { message, title, link = '/' } = await request.json();

    if (!message || !title) {
      return NextResponse.json({ message: 'Missing message or title in request body.' }, { status: 400 });
    }

    // 1. Get all user profiles
    const profilesSnapshot = await firestore.collection("perfis").get();
    if (profilesSnapshot.empty) {
      console.log("No user profiles found to send notifications to.");
      return NextResponse.json({ message: 'No user profiles found.', successCount: 0, failureCount: 0 }, { status: 200 });
    }

    // 2. Collect all unique FCM tokens
    const tokens: string[] = [];
    profilesSnapshot.forEach((doc: any) => {
      const user = doc.data();
      if (user.fcmTokens && Array.isArray(user.fcmTokens)) {
        user.fcmTokens.forEach((token: string) => {
          if (token && !tokens.includes(token)) { // Ensure token is not null/empty
            tokens.push(token);
          }
        });
      }
    });

    if (tokens.length === 0) {
      console.log("No FCM tokens found across all profiles.");
      return NextResponse.json({ message: 'No FCM tokens found to send notifications to.', successCount: 0, failureCount: 0 }, { status: 200 });
    }

    console.log(`Found ${tokens.length} unique tokens. Preparing to send push notifications.`);

    // 3. Construct the multicast message
    const multicastMessage: MulticastMessage = {
      tokens: tokens,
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
    };

    // 4. Send the message to all collected tokens using sendEachForMulticast
    const response = await messaging.sendEachForMulticast(multicastMessage);
    console.log(`Successfully sent ${response.successCount} push notifications.`);

    if (response.failureCount > 0) {
        console.error(`Failed to send ${response.failureCount} push notifications.`);
        
        const tokensToRemove: string[] = [];
        const errorPromises = response.responses.map(async (result, index) => {
          const error = result.error;
          if (error) {
            const errorDetails = {
              fcmToken: tokens[index],
              errorCode: error.code,
              errorMessage: error.message,
            };
            // Log each individual failure to Firestore
            await logError(firestore, error, 'send-push-api-failure', errorDetails);
            
            // Check for the specific error code indicating an invalid or unregistered token
            if (
              error.code === 'messaging/invalid-registration-token' ||
              error.code === 'messaging/registration-token-not-registered'
            ) {
              tokensToRemove.push(tokens[index]);
            }
          }
        });
  
        // Wait for all error logging to complete
        await Promise.all(errorPromises);
  
        // Asynchronously clean up the invalid tokens from the database
        if (tokensToRemove.length > 0) {
          await cleanupInvalidTokens(firestore, tokensToRemove);
        }
      }

    return NextResponse.json({ message: 'Push notifications sent!', successCount: response.successCount, failureCount: response.failureCount }, { status: 200 });

  } catch (error: any) {
    console.error('Error sending push notifications:', error);
    if(firestore) {
        await logError(firestore, error, 'send-push-api', { body: await request.text().catch(() => 'Could not read body') });
    }
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ message: 'Error sending push notifications.', error: errorMessage }, { status: 500 });
  }
}
