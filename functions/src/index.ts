import * as admin from 'firebase-admin';

admin.initializeApp();

export * from './generateBirthChart';
export * from './analyzePalmScan';
export * from './cronGenerateDailyHoroscopes';
export * from './revenuecatWebhook';
