
import dotenv from 'dotenv';
dotenv.config();

export const env = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  LOG_LEVEL: process.env.LOG_LEVEL || 'info',
  DOCUSIGN_INTEGRATION_KEY: process.env.DOCUSIGN_INTEGRATION_KEY,
  DOCUSIGN_USER_ID: process.env.DOCUSIGN_USER_ID,
  DOCUSIGN_ACCOUNT_ID: process.env.DOCUSIGN_ACCOUNT_ID,
  DOCUSIGN_PRIVATE_KEY_BASE64: process.env.DOCUSIGN_PRIVATE_KEY_BASE64,
  JOTFORM_API_KEY: process.env.JOTFORM_API_KEY
};

export function assertEnv() {
  const required = [
    'DOCUSIGN_INTEGRATION_KEY',
    'DOCUSIGN_USER_ID',
    'DOCUSIGN_ACCOUNT_ID',
    'DOCUSIGN_PRIVATE_KEY_BASE64',
    'JOTFORM_API_KEY'
  ];
  const envRecord = env as Record<string, string | undefined>;
  for (const k of required) {
    if (!envRecord[k]) throw new Error(`Missing env var: ${k}`);
  }
}
