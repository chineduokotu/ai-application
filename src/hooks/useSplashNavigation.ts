import { useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { RootStackParamList } from '../navigation/types';
import { SPLASH_DELAY_MS } from '../services/mock/navigationDelay';

type SplashNavigation = NativeStackNavigationProp<RootStackParamList, 'Splash'>;

export function useSplashNavigation(): void {
  const navigation = useNavigation<SplashNavigation>();

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      navigation.replace('AuthStack');
    }, SPLASH_DELAY_MS);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [navigation]);
}
