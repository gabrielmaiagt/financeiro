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
      message: error.message || 'Unknown error',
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
        
        // Filter out the invalid tokens
        const validTokens = userTokens.filter(token => !tokensToRemove.includes(token));

        // If the token list has changed, update the document in the batch
        if (validTokens.length < userTokens.length) {
            console.log(`Removing tokens from profile ${doc.id}`);
            const profileRef = firestore.collection('perfis').doc(doc.id);
            batch.update(profileRef, { fcmTokens: validTokens });
        }
    });

    try {
        await batch.commit();
        console.log("Successfully removed invalid tokens from profiles.");
    } catch (error) {
        console.error("Error cleaning up invalid tokens:", error);
        // Log this cleanup error, but don't let it fail the main response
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

    const profilesSnapshot = await firestore.collection("perfis").get();
    if (profilesSnapshot.empty) {
      console.log("No user profiles found to send notifications to.");
      return NextResponse.json({ message: 'No user profiles found.', successCount: 0, failureCount: 0 }, { status: 200 });
    }

    const tokens: string[] = [];
    profilesSnapshot.forEach((doc: any) => {
      const user = doc.data();
      if (user.fcmTokens && Array.isArray(user.fcmTokens)) {
        user.fcmTokens.forEach((token: string) => {
          if (token && !tokens.includes(token)) {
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

    const response = await messaging.sendEachForMulticast(multicastMessage);
    console.log(`Successfully sent ${response.successCount} push notifications.`);

    const failureCount = response.failureCount || 0;
    if (failureCount > 0) {
        console.error(`Failed to send ${failureCount} push notifications.`);
        
        const tokensToRemove: string[] = [];
        const errorPromises = response.responses.map(async (result, index) => {
          const error = result.error;
          if (error) {
            const fcmToken = tokens[index];
            const errorDetails = {
              fcmToken,
              errorCode: error.code,
              errorMessage: error.message,
            };
            
            await logError(firestore, error, 'send-push-api-failure', errorDetails);
            
            if (
              error.code === 'messaging/invalid-registration-token' ||
              error.code === 'messaging/registration-token-not-registered'
            ) {
              if (fcmToken) {
                tokensToRemove.push(fcmToken);
              }
            }
          }
        });
  
        await Promise.all(errorPromises);
  
        if (tokensToRemove.length > 0) {
          // No need to await, let it run in the background
          cleanupInvalidTokens(firestore, tokensToRemove);
        }
      }

    return NextResponse.json({ message: 'Push notifications dispatched!', successCount: response.successCount, failureCount: failureCount }, { status: 200 });

  } catch (error: any) {
    console.error('Error sending push notifications:', error);
    if(firestore) {
        // Log the main catch block error
        await logError(firestore, error, 'send-push-api-catch-block', { body: await request.text().catch(() => 'Could not read body') });
    }
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ message: 'Error sending push notifications.', error: errorMessage }, { status: 500 });
  }
}
