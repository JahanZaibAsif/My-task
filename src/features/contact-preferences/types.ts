export interface ContactPreferences {
  email: string;
  phone: string;
}

export interface FeatureState {
  isLoading: boolean;
  isSuccess: boolean;
  error: string | null;
}