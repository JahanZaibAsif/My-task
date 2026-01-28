import { ref } from 'vue';
import { savePreferencesApi } from '../api/mockApi';
import type { ContactPreferences } from '../types';

export const useContactPreferences = () => {
  const isLoading = ref(false);
  const isSuccess = ref(false);
  const error = ref<string | null>(null);

  const savePreferences = async (data: ContactPreferences) => {
    isLoading.value = true;
    isSuccess.value = false;
    error.value = null;

    try {
      await savePreferencesApi(data);
      isSuccess.value = true;
    } catch (e) {
      error.value = 'Failed to save preferences';
    } finally {
      isLoading.value = false;
    }
  };

  return { isLoading, isSuccess, error, savePreferences };
};