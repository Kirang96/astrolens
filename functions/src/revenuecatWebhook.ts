import { onRequest } from 'firebase-functions/v2/https';
import * as admin from 'firebase-admin';

export const revenuecatWebhook = onRequest(async (request: any, response: any) => {
  // Very basic validation - in production, verify headers or payload signature
  const event = request.body?.event;
  if (!event || !event.app_user_id) {
    response.status(400).send('Invalid event');
    return;
  }

  const uid = event.app_user_id; // Mapping RC App User ID -> Firebase Auth UID
  const db = admin.firestore();

  try {
    const userRef = db.collection('users').doc(uid);
    const userDoc = await userRef.get();

    if (!userDoc.exists) {
      // It's possible the webhook arrives before the user document is created (rare but possible). Let's log it.
      console.warn(`Received webhook for ${uid} but user doc missing.`);
    }

    if (
      event.type === 'INITIAL_PURCHASE' || 
      event.type === 'RENEWAL' || 
      event.type === 'UNCANCELLATION'
    ) {
      await userRef.set({ isPremium: true }, { merge: true });
    } else if (
      event.type === 'EXPIRATION' || 
      event.type === 'CANCELLATION'
    ) {
      await userRef.set({ isPremium: false }, { merge: true });
    }

    response.status(200).send('OK');
  } catch (error) {
    console.error('Webhook processing error:', error);
    response.status(500).send('Internal Error');
  }
});
