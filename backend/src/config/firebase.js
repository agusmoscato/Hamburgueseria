const admin = require('firebase-admin');
const logger = require('../utils/logger');

let initialized = false;

const initFirebase = () => {
  if (initialized || admin.apps.length) return admin;

  const raw = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  if (!raw) {
    logger.warn('FIREBASE_SERVICE_ACCOUNT_JSON is not configured; FCM will run in degraded mode');
    return null;
  }

  try {
    const credential = admin.credential.cert(JSON.parse(raw));
    admin.initializeApp({ credential });
    initialized = true;
    return admin;
  } catch (error) {
    logger.error({ err: error }, 'Failed to initialize Firebase');
    return null;
  }
};

module.exports = { initFirebase };
