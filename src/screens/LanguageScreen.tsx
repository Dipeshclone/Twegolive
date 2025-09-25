import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { COLORS, FONTS, SIZES } from '../constants';
import { changeLanguage, isRTL } from '../locales/i18n';

const languages = [
  { code: 'en', name: 'English', flag: '' },
  { code: 'es', name: 'Español', flag: '' },
  { code: 'fr', name: 'Français', flag: '' },
  { code: 'de', name: 'Deutsch', flag: '' },
];

const LanguageScreen: React.FC = () => {
  const navigation = useNavigation();
  const { t } = useTranslation();
  const [selectedLanguage, setSelectedLanguage] = useState('en');

  const handleLanguageSelect = async (languageCode: string) => {
    setSelectedLanguage(languageCode);
    // Change language using i18n
    await changeLanguage(languageCode);
    // Navigate to login after selection
    setTimeout(() => {
      navigation.navigate('Auth' as never);
    }, 500);
  };

  return (
    <SafeAreaView style={[styles.container, isRTL() && styles.rtlContainer]}>
      <View style={styles.content}>
        <Text style={styles.title}>{t('language.title')}</Text>
        <Text style={styles.subtitle}>{t('language.subtitle')}</Text>
        
        <View style={styles.languageList}>
          {languages.map((language) => (
            <TouchableOpacity
              key={language.code}
              style={[
                styles.languageItem,
                selectedLanguage === language.code && styles.selectedLanguageItem
              ]}
              onPress={() => handleLanguageSelect(language.code)}
            >
              <Text style={styles.flag}>{language.flag}</Text>
              <Text style={[
                styles.languageName,
                selectedLanguage === language.code && styles.selectedLanguageName
              ]}>
                {language.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  rtlContainer: {
    // RTL specific styles can be added here
  },
  content: {
    flex: 1,
    padding: SIZES.lg,
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: SIZES.sm,
    fontFamily: FONTS.bold,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: SIZES.xxl,
    fontFamily: FONTS.regular,
  },
  languageList: {
    gap: SIZES.md,
  },
  languageItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SIZES.lg,
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.md,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedLanguageItem: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primary + '10',
  },
  flag: {
    fontSize: 24,
    marginRight: SIZES.md,
  },
  languageName: {
    fontSize: 18,
    color: COLORS.text,
    fontFamily: FONTS.medium,
  },
  selectedLanguageName: {
    color: COLORS.primary,
    fontFamily: FONTS.bold,
  },
});

export default LanguageScreen;
