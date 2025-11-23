import * as functions from "firebase-functions";
import * as admin from "firebase-admin";

// Initialize the Firebase Admin SDK
admin.initializeApp();

const db = admin.firestore();
const messaging = admin.messaging();

/**
 * Cloud Function to send a push notification when a new document is created
 * in the 'notificacoes' collection.
 */
export const sendPushNotificationOnNewNotification = functions.firestore
  .document("notificacoes/{notificationId}")
  .onCreate(async (snapshot, context) => {
    // Get the data of the newly created notification
    const notificationData = snapshot.data();

    if (!notificationData) {
      console.log("No data associated with the event");
      return;
    }

    const message = notificationData.message;
    console.log(`New notification created: "${message}"`);

    // 1. Get all user profiles
    const profilesSnapshot = await db.collection("perfis").get();
    if (profilesSnapshot.empty) {
      console.log("No user profiles found.");
      return;
    }

    // 2. Collect all unique FCM tokens from all profiles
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
      console.log("No FCM tokens found to send notifications to.");
      return;
    }

    console.log(`Found ${tokens.length} tokens. Preparing to send messages.`);

    // 3. Construct the push notification payload
    const payload: admin.messaging.MessagingPayload = {
      notification: {
        title: "Painel Financeiro",
        body: message,
        icon: "/icon-192x192.png", // URL to the notification icon
      },
      webpush: {
        fcmOptions: {
          link: "/", // URL to open when the notification is clicked
        },
      },
    };

    // 4. Send the message to all collected tokens
    try {
      const response = await messaging.sendToDevice(tokens, payload);
      console.log("Successfully sent message:", response);

      // Clean up invalid tokens if any
      response.results.forEach((result, index) => {
        const error = result.error;
        if (error) {
          console.error(
            "Failure sending notification to",
            tokens[index],
            error,
          );
          // Here you might want to implement logic to remove invalid tokens
          // from the user's profile in Firestore.
        }
      });
    } catch (error) {
      console.error("Error sending message:", error);
    }
  });
