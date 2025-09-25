import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { useSelector } from 'react-redux';
import { RootState } from '../redux/store';
import AuthNavigator from './AuthNavigator';
import MainNavigator from './MainNavigator';
import SplashScreen from '../screens/SplashScreen';
import LanguageScreen from '../screens/LanguageScreen';
import { NAVIGATION_SCREENS } from '../constants';

const Stack = createStackNavigator();

const AppNavigator: React.FC = () => {
  const { isAuthenticated, loading, splashCompleted } = useSelector((state: RootState) => state.auth);
  // Show splash screen while loading or splash not completed
  if (loading || !splashCompleted) {
    return <SplashScreen />;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          gestureEnabled: false,
        }}
        initialRouteName={NAVIGATION_SCREENS.LANGUAGE}
      >
        {!isAuthenticated ? (
          <>
            <Stack.Screen 
              name={NAVIGATION_SCREENS.LANGUAGE} 
              component={LanguageScreen}
              options={{ gestureEnabled: false }}
            />
            <Stack.Screen 
              name="Auth" 
              component={AuthNavigator}
              options={{ gestureEnabled: false }}
            />
          </>
        ) : (
          <Stack.Screen 
            name={NAVIGATION_SCREENS.MAIN} 
            component={MainNavigator}
            options={{ gestureEnabled: false }}
          />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
