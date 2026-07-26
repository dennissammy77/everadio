import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useColorScheme } from 'react-native';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import AppTabs from '@/components/app-tabs';
import NetInfo from '@react-native-community/netinfo';
import ToastManager from 'toastify-react-native';

SplashScreen.preventAutoHideAsync();

export default function TabLayout() {
  const colorScheme = useColorScheme();

  const netStatus = NetInfo.fetch().then(state => {
    console.log('state: ', state);
    return state.isConnected;
  });
  console.log('netStatus: ', !!netStatus);

  // if (!!netStatus) {
  //   // Redirect to NoInternet component
  //   return (
  //     <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
  //       <NoInternet />
  //     </ThemeProvider>);
  // }

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <AnimatedSplashOverlay />
      <AppTabs />
      <ToastManager />
    </ThemeProvider>
  );
}
