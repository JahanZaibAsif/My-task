import type { ContactPreferences } from '../types';

export const savePreferencesApi = (data: ContactPreferences): Promise<void> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('Saved to mock DB:', data);
      resolve();
    }, 2000);
  });
};