// Constants for TwegoLive App

export const COLORS = {
  primary: '#FF6B6B',
  secondary: '#4ECDC4',
  background: '#FFFFFF',
  surface: '#F8F9FA',
  text: '#2C3E50',
  textSecondary: '#7F8C8D',
  border: '#E1E8ED',
  error: '#E74C3C',
  success: '#27AE60',
  warning: '#F39C12',
  info: '#3498DB',
  blue: '#007AFF', // Added for onboarding buttons
};

export const FONTS = {
  regular: 'System',
  medium: 'System',
  bold: 'System',
  light: 'System',
};

export const SIZES = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const API_ENDPOINTS = {
  BASE_URL: process.env.EXPO_PUBLIC_API_BASE_URL || 'http://localhost:3000/api',
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
  },
  REELS: {
    GET_REELS: '/reels',
    UPLOAD_REEL: '/reels/upload',
    LIKE_REEL: '/reels/like',
    COMMENT_REEL: '/reels/comment',
  },
  POSTS: {
    GET_POSTS: '/posts',
    CREATE_POST: '/posts/create',
    LIKE_POST: '/posts/like',
  },
};

export const REEL_CONFIG = {
  MAX_DURATION: 60, // seconds
  MIN_DURATION: 3, // seconds
  MAX_FILE_SIZE: 50 * 1024 * 1024, // 50MB
  SUPPORTED_FORMATS: ['mp4', 'mov', 'avi'],
};

export const STORAGE_CONFIG = {
  AWS_S3: {
    BUCKET: process.env.EXPO_PUBLIC_AWS_S3_BUCKET || 'twegolive-videos',
    REGION: 'us-east-1',
  },
  BUDDY_CDN: {
    BASE_URL: 'https://cdn.buddy.com',
  },
};

export const NAVIGATION_SCREENS = {
  SPLASH: 'Splash',
  ONBOARDING: 'Onboarding', // Added onboarding screen
  LANGUAGE: 'Language',
  LOGIN: 'Login',
  MAIN: 'Main',
  POSTS: 'Posts',
  REELS: 'Reels',
} as const;
