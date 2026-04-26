import { onObjectFinalized } from 'firebase-functions/v2/storage';
import * as admin from 'firebase-admin';
import OpenAI from 'openai';

export const analyzePalmScan = onObjectFinalized({ region: 'us-east1' }, async (event: any) => {
  const filePath = event.data.name; // e.g. palm_scans/{uid}/{filename}.jpg
  if (!filePath || !filePath.startsWith('palm_scans/')) {
    return;
  }

  const parts = filePath.split('/');
  const uid = parts[1];
  
  if (!uid) return;

  const bucket = admin.storage().bucket(event.data.bucket);
  const file = bucket.file(filePath);

  try {
    const [buffer] = await file.download();
    const base64Image = buffer.toString('base64');

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) throw new Error('AI configuration missing.');
    
    const openai = new OpenAI({ apiKey });

    const prompt = `
      Analyze this palm image for a palmistry reading. Focus on the major lines.
      Return a strictly formatted JSON object with these keys:
      - heartLine_reading (string)
      - headLine_reading (string)
      - lifeLine_reading (string)
    `;

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: prompt },
            {
              type: "image_url",
              image_url: {
                url: `data:image/jpeg;base64,${base64Image}`,
              },
            },
          ],
        },
      ],
      response_format: { type: "json_object" },
    });

    const content = response.choices[0].message.content;
    if (!content) throw new Error("No text returned from OpenAI");

    const result = JSON.parse(content);

    const db = admin.firestore();
    
    // Check if user is premium
    const userSnap = await db.collection('users').doc(uid).get();
    const isUnlocked = userSnap.exists && userSnap.data()?.isPremium === true;

    // Save report
    await db.collection('palm_scans').add({
      uid,
      imageUrl: `gs://${event.data.bucket}/${filePath}`, // or generate signed/download URL
      ...result,
      isUnlocked,
      scannedAt: admin.firestore.FieldValue.serverTimestamp()
    });

  } catch (error) {
    console.error("Palm scan analysis failed:", error);
  }
});
