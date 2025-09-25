import 'react-native-gesture-handler';
import React from 'react';
import { Provider } from 'react-redux';
import { store } from './src/redux/store';
import AppNavigaator from './src/navigation/AppNavigator';
import Toast from 'react-native-toast-message';
// Initialize i18n
import './src/locales/i18n';

export default function App() {
  return (
    <Provider store={store}>
      <AppNavigaator />
      <Toast />
    </Provider>
  );
}
