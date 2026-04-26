import { onSchedule } from 'firebase-functions/v2/scheduler';
import * as admin from 'firebase-admin';
import OpenAI from 'openai';

const ZODIAC_SIGNS = [
  'Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 
  'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'
];

export const cronGenerateDailyHoroscopes = onSchedule('0 0 * * *', async (event: any) => {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    console.error('AI configuration missing.');
    return;
  }
  
  const openai = new OpenAI({ apiKey });
  const db = admin.firestore();
  const dateStr = new Date().toISOString().split('T')[0]; // YYYY-MM-DD

  for (const sign of ZODIAC_SIGNS) {
    try {
      const prompt = `
        Generate a daily horoscope for ${sign} for ${dateStr}.
        Return a strictly formatted JSON object with these keys:
        - daily_hook (string: a catchy 2-sentence teaser)
        - deep_reading (string: full daily reading)
        - lucky_color (string: a hex color code representing the lucky color, e.g., "#FF0000")
        - lucky_time (string: a specific time or window, e.g., "2:00 PM - 4:00 PM")
      `;

      const response = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" },
      });

      const content = response.choices[0].message.content;
      if (content) {
        const insight = JSON.parse(content);
        insight.date = dateStr;
        insight.zodiacSign = sign;

        const docId = `${dateStr}-${sign}`;
        await db.collection('daily_insights').doc(docId).set(insight);
        console.log(`Successfully generated insight for ${sign}`);
      }
    } catch (error) {
      console.error(`Failed to generate horoscope for ${sign}:`, error);
    }
  }
});
