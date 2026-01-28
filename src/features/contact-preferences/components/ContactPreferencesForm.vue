<template>
  <div class="max-w-md w-full bg-white p-8 rounded-lg shadow-sm border border-gray-200">
    <h2 class="text-xl font-bold mb-6 text-gray-800">Contact Form</h2>
    
    <form @submit.prevent="handleSubmit">
      <FloatingLabelInput 
        v-model="formData.email" 
        label="Email Address" 
        :errorMessage="errors.email"
      />
      
      <FloatingLabelInput 
        v-model="formData.phone" 
        label="Phone Number" 
        :errorMessage="errors.phone"
      />

      <BaseButton :loading="isLoading">Save Preferences</BaseButton>

      <div v-if="isSuccess" class="mt-4 p-3 bg-green-50 text-green-700 text-sm rounded text-center">
        Preferences saved successfully!
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue';
import FloatingLabelInput from '../../../components/molecules/FloatingLabelInput.vue';
import BaseButton from '../../../components/atoms/BaseButton.vue';
import { useFormValidation } from '../../../shared/useFormValidation';
import { useContactPreferences } from '../composables/useContactPreferences';

const formData = reactive({ email: '', phone: '' });
const errors = reactive({ email: '', phone: '' });

const { validateEmail, validatePhone } = useFormValidation();
const { isLoading, isSuccess, savePreferences } = useContactPreferences();

const handleSubmit = async () => {
  errors.email = validateEmail(formData.email);
  errors.phone = validatePhone(formData.phone);

  if (!errors.email && !errors.phone) {
    await savePreferences(formData);
  }
};
</script>