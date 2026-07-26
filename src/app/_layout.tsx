import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useColorScheme, View } from 'react-native';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import AppTabs from '@/components/app-tabs';
import MiniPlayer from '@/components/miniplayer';
import { useRadioStore } from '@/store';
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
  const selectedStationFromStore = useRadioStore(state => state.selectedStation)
  const isPlayingFromStore = useRadioStore(state => state.isPlaying);
  const setIsPlayingFromStore = useRadioStore(state => state.setIsPlaying);

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <AnimatedSplashOverlay />

      <AppTabs />
      <View style={{ position: 'absolute', bottom: 100, left: 10, right: 10 }}>
        {selectedStationFromStore && (
          <MiniPlayer station={selectedStationFromStore} isPlaying={isPlayingFromStore} setIsPlaying={setIsPlayingFromStore} />
        )}
      </View>
      <ToastManager />
    </ThemeProvider>
  );
}
