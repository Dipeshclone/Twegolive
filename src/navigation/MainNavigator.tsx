import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import PostScreen from '../screens/Main/PostScreen/PostScreen';
import ReelsScreen from '../screens/Main/ReelsScreen/ReelsScreen';
import { NAVIGATION_SCREENS, COLORS } from '../constants';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SafeAreaView } from 'react-native-safe-area-context';
import { isRTL } from '../locales/i18n';

const Tab = createBottomTabNavigator();

const MainNavigator: React.FC = () => {
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();
  
  return (
    <SafeAreaView style={{ flex: 1 }}>
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap;

          if (route.name === NAVIGATION_SCREENS.POSTS) {
            iconName = focused ? 'grid' : 'grid-outline';
          } else if (route.name === NAVIGATION_SCREENS.REELS) {
            iconName = focused ? 'play-circle' : 'play-circle-outline';
          } else {
            iconName = 'help-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textSecondary,
        tabBarStyle: {
          backgroundColor: COLORS.background,
          borderTopColor: COLORS.border,
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
        },
        headerShown: false,
      })}
    >
      <Tab.Screen 
        name={NAVIGATION_SCREENS.POSTS} 
        component={PostScreen}
        options={{
          tabBarLabel: t('navigation.posts'),
        }}
      />
      <Tab.Screen 
        name={NAVIGATION_SCREENS.REELS} 
        component={ReelsScreen}
        options={{
          tabBarLabel: t('navigation.reels'),
        }}
      />
    </Tab.Navigator>
    </SafeAreaView>
  );
};

export default MainNavigator;
