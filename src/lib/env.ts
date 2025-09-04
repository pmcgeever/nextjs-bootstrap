import {logger} from '@/lib/logger';

/**
 * Loads environment variables and provides typed access.
 * Logs errors if required variables are missing.
 */
export interface Env {
  greeting: string;
  creator: string;
}

export function getEnv(): Env {
  try {
    const greeting = process.env.GREETING;
    const creator = process.env.CREATOR;
    if (!greeting || !creator) {
      logger.error('Missing required environment variables', {
        greeting,
        creator,
      });
      throw new Error('Missing required environment variables');
    }
    return {greeting, creator};
  } catch (error) {
    logger.error('Failed to load environment variables', {error});
    throw error;
  }
}
