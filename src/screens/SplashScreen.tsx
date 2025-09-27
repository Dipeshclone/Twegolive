import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { AppDispatch } from '../redux/store';
import { completeSplash } from '../redux/authSlice';
import { COLORS, FONTS, SIZES } from '../constants';
import { isRTL } from '../locales/i18n';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

const SplashScreen: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { t } = useTranslation();

  useEffect(() => {
    // Dispatch the splash completion action
    dispatch(completeSplash());
  }, [dispatch]);

  return (
    <View style={[styles.container, isRTL() && styles.rtlContainer]}>
      <LinearGradient
        colors={['#3059a9', '#a442a7']} // Customize gradient colors
        style={styles.gradient}
      >
      <View style={styles.content}>
        <Text style={styles.logo}>{t('splash.title')}</Text>
        <Text style={styles.tagline}>{t('splash.tagline')}</Text>
      </View>
      <View style={styles.loadingContainer}>
        <View style={styles.loadingBar} />
      </View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: COLORS.primary,
    // justifyContent: 'center',
    // alignItems: 'center',
  },
  rtlContainer: {
    // RTL specific styles can be added here
  },
  gradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    marginBottom: SIZES.xxl * 2,
  },
  logo: {
    fontSize: 48,
    fontWeight: 'bold',
    color: COLORS.background,
    fontFamily: FONTS.bold,
    marginBottom: SIZES.sm,
  },
  tagline: {
    fontSize: 18,
    color: COLORS.background,
    fontFamily: FONTS.regular,
    opacity: 0.9,
  },
  loadingContainer: {
    width: width * 0.6,
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  loadingBar: {
    width: '100%',
    height: '100%',
    backgroundColor: COLORS.background,
    borderRadius: 2,
  },
});

export default SplashScreen;
