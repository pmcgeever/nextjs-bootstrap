import {getEnv} from '@/lib/env';
import {logger} from '@/lib/logger';

/**
 * Returns a personalized greeting for the given name.
 * @param name - The user's name
 * @returns Greeting string
 * @throws If name is empty or env is missing
 */
export async function getGreeting(name: string): Promise<string> {
  try {
    if (!name) {
      logger.warn('Name is empty', {name});
      throw new Error('Name is required');
    }
    const {greeting} = getEnv();
    return `${greeting} ${name}!`;
  } catch (error) {
    logger.error('Failed to generate greeting', {error, name});
    throw error;
  }
}
