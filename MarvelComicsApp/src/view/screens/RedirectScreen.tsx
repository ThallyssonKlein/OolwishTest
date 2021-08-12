import React, { useEffect } from 'react';

import { useNavigation } from '@react-navigation/native';
import { RedirectScreenProps } from '../../types';

import { BorderLayout } from '../Layout';
import { primaryColor } from '../../Colors';

import { loadKeysFromStorage, keys } from '../../storage';
import RNBootSplash from 'react-native-bootsplash';

export default function RedirectScreen() {
  const navigation = useNavigation<RedirectScreenProps>();

  useEffect(() => {
    (async _ => {
      try {
        (await loadKeysFromStorage(keys.onboardingDisplayed)) as boolean;
        navigation.navigate('Home');
      } catch (error) {
        navigation.navigate('PresentationScreen');
      }

      await RNBootSplash.hide({ fade: true });
    })();
  }, []);

  return <BorderLayout style={{ backgroundColor: primaryColor }} />;
}
