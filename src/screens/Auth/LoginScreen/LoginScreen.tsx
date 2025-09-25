import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, Alert } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { AppDispatch, RootState } from '../../../redux/store';
import { loginUser, clearError, setCredentials } from '../../../redux/authSlice';
import { COLORS, FONTS, SIZES } from '../../../constants';
import { isRTL } from '../../../locales/i18n';

const LoginScreen: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { loading, error } = useSelector((state: RootState) => state.auth);
  const { t } = useTranslation();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert(t('common.error'), t('auth.login.fillAllFields'));
      return;
    }

    dispatch(clearError());
    
    // Mock authentication for testing - replace with actual API call
    if (email && password) {
      // Simulate successful login
      const mockUser = {
        id: '1',
        email: email,
        username: email.split('@')[0],
        avatar: ''
      };
      const mockToken = 'mock-jwt-token';
      
      // Set credentials in Redux store - this will trigger navigation automatically
      dispatch(setCredentials({ user: mockUser, token: mockToken }));
      
      // Navigation will be handled automatically by AppNavigator based on isAuthenticated state
    } else {
      Alert.alert(t('auth.login.loginFailed'), t('auth.login.invalidCredentials'));
    }
  };

  return (
    <SafeAreaView style={[styles.container, isRTL() && styles.rtlContainer]}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.logo}>{t('splash.title')}</Text>
          <Text style={styles.subtitle}>{t('auth.login.title')}</Text>
        </View>

        <View style={styles.form}>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>{t('auth.login.email')}</Text>
            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              placeholder={t('auth.login.emailPlaceholder')}
              placeholderTextColor={COLORS.textSecondary}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>{t('auth.login.password')}</Text>
            <TextInput
              style={styles.input}
              value={password}
              onChangeText={setPassword}
              placeholder={t('auth.login.passwordPlaceholder')}
              placeholderTextColor={COLORS.textSecondary}
              secureTextEntry
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>

          <TouchableOpacity
            style={[styles.loginButton, loading && styles.loginButtonDisabled]}
            onPress={handleLogin}
            disabled={loading}
          >
            <Text style={styles.loginButtonText}>
              {loading ? t('auth.login.signingIn') : t('auth.login.signIn')}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.forgotPassword}>
            <Text style={styles.forgotPasswordText}>{t('auth.login.forgotPassword')}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>{t('auth.login.noAccount')}</Text>
          <TouchableOpacity>
            <Text style={styles.signUpText}>{t('auth.login.signUp')}</Text>
          </TouchableOpacity>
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
  header: {
    alignItems: 'center',
    marginBottom: SIZES.xxl * 2,
  },
  logo: {
    fontSize: 36,
    fontWeight: 'bold',
    color: COLORS.primary,
    fontFamily: FONTS.bold,
    marginBottom: SIZES.sm,
  },
  subtitle: {
    fontSize: 18,
    color: COLORS.textSecondary,
    fontFamily: FONTS.regular,
  },
  form: {
    marginBottom: SIZES.xxl,
  },
  inputContainer: {
    marginBottom: SIZES.lg,
  },
  label: {
    fontSize: 16,
    color: COLORS.text,
    marginBottom: SIZES.sm,
    fontFamily: FONTS.medium,
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: SIZES.md,
    padding: SIZES.md,
    fontSize: 16,
    color: COLORS.text,
    backgroundColor: COLORS.surface,
    fontFamily: FONTS.regular,
  },
  loginButton: {
    backgroundColor: COLORS.primary,
    borderRadius: SIZES.md,
    padding: SIZES.md,
    alignItems: 'center',
    marginTop: SIZES.lg,
  },
  loginButtonDisabled: {
    opacity: 0.6,
  },
  loginButtonText: {
    color: COLORS.background,
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: FONTS.bold,
  },
  forgotPassword: {
    alignItems: 'center',
    marginTop: SIZES.lg,
  },
  forgotPasswordText: {
    color: COLORS.primary,
    fontSize: 16,
    fontFamily: FONTS.medium,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerText: {
    color: COLORS.textSecondary,
    fontSize: 16,
    fontFamily: FONTS.regular,
  },
  signUpText: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: 'bold',
    fontFamily: FONTS.bold,
  },
});

export default LoginScreen;
