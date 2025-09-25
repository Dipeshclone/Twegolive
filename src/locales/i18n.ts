import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as Localization from 'expo-localization';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Import translation files
import en from './translations/en.json';
import es from './translations/es.json';
import fr from './translations/fr.json';
import de from './translations/de.json';

// RTL languages
const RTL_LANGUAGES = ['ar', 'he', 'fa', 'ur'];

// Supported languages
const SUPPORTED_LANGUAGES = ['en', 'es', 'fr', 'de'];

// Language detection and storage
const languageDetector = {
  type: 'languageDetector' as const,
  async: true,
  detect: async (callback: (lng: string) => void) => {
    try {
      // Try to get saved language preference
      const savedLanguage = await AsyncStorage.getItem('user-language');
      if (savedLanguage && SUPPORTED_LANGUAGES.includes(savedLanguage)) {
        callback(savedLanguage);
        return;
      }
      
      // Fallback to device locale, but only if it's supported
      const deviceLocale = Localization.locale;
      const languageCode = deviceLocale.split('-')[0];
      
      if (SUPPORTED_LANGUAGES.includes(languageCode)) {
        callback(languageCode);
      } else {
        // Default to English if device locale is not supported
        callback('en');
      }
    } catch (error) {
      console.log('Error reading language preference:', error);
      callback('en'); // Default fallback to English
    }
  },
  init: () => {},
  cacheUserLanguage: async (lng: string) => {
    try {
      await AsyncStorage.setItem('user-language', lng);
    } catch (error) {
      console.log('Error saving language preference:', error);
    }
  },
};

i18n
  .use(languageDetector)
  .use(initReactI18next)
  .init({
    compatibilityJSON: 'v3',
    resources: {
      en: { translation: en },
      es: { translation: es },
      fr: { translation: fr },
      de: { translation: de },
    },
    fallbackLng: 'en', // Default fallback language
    lng: 'en', // Set initial language to English
    debug: __DEV__,
    interpolation: {
      escapeValue: false,
    },
    react: {
      useSuspense: false,
    },
  });

// Helper function to check if language is RTL
export const isRTL = (language: string = i18n.language): boolean => {
  return RTL_LANGUAGES.includes(language);
};

// Helper function to get text direction
export const getTextDirection = (language: string = i18n.language): 'ltr' | 'rtl' => {
  return isRTL(language) ? 'rtl' : 'ltr';
};

// Helper function to change language
export const changeLanguage = async (language: string) => {
  try {
    await i18n.changeLanguage(language);
    await AsyncStorage.setItem('user-language', language);
  } catch (error) {
    console.log('Error changing language:', error);
  }
};

export default i18n;
