import { existsSync } from 'node:fs';

// Imported first, so that the settings exist before any module reads them.
// Variables already set in the environment take precedence over the file.
if (existsSync('.env')) {
  process.loadEnvFile('.env');
}
