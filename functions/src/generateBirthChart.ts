import { onCall, HttpsError } from 'firebase-functions/v2/https';
import * as admin from 'firebase-admin';
import OpenAI from 'openai';

export const generateBirthChart = onCall(async (request: any) => {
  const uid = request.auth?.uid;
  if (!uid) {
    throw new HttpsError('unauthenticated', 'User must be logged in.');
  }

  // Get user profile
  const db = admin.firestore();
  const userSnap = await db.collection('users').doc(uid).get();
  
  if (!userSnap.exists) {
    throw new HttpsError('not-found', 'User profile not found.');
  }

  const userData = userSnap.data()!;
  
  // Setup OpenAI
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new HttpsError('internal', 'AI configuration missing.');
  }
  
  const openai = new OpenAI({ apiKey });

  const prompt = `
    Generate a comprehensive astrological birth chart reading for ${userData.name}.
    Details: Born on ${userData.dob} at ${userData.timeOfBirth} in ${userData.birthCity}.
    Zodiac Sign: ${userData.zodiacSign}.
    
    Return a strictly formatted JSON object with the following keys:
    - personality_summary (string: 2-3 paragraphs max)
    - love_report (string)
    - career_wealth_report (string)
    - karmic_lessons (string)
  `;

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" },
    });

    const content = response.choices[0].message.content;
    if (!content) {
      throw new Error("No text returned from OpenAI");
    }

    const report = JSON.parse(content);

    // Write to Firestore
    await db.collection('birth_reports').doc(uid).set(report);

    return { success: true };
  } catch (error: any) {
    console.error("AI Error:", error);
    throw new HttpsError('internal', 'Failed to generate birth chart: ' + error.message);
  }
});
