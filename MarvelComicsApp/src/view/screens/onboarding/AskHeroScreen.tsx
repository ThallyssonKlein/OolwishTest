/* eslint-disable react-native/no-inline-styles */
import React, { useState } from 'react';
import { Text, StatusBar } from 'react-native';

import { BorderLayout, Center, Bottom, Top } from '../../Layout';

import { saveKeysToStorage } from '../../../storage';

import TextInput from '../../components/common/TextInput';
import Button from '../../components/common/Button';
import Alert from '../../components/common/Alert';

import { findCharacterIdByName } from '../../../service/CharacterService';

import HeroNotFoundError from '../../../constants/errors/HeroNotFoundError';
import ApiError from '../../../constants/errors/ApiError';

import { useNavigation } from '@react-navigation/native';
import { AskheroScreenProps } from '../../../types';

import GlobalStyles from '../../components/common/GlobalStyles';

import { primaryColor } from '../../../Colors';

import Strings from '../../../Strings';

export default function AskHeroScreen() {
  const navigation = useNavigation<AskheroScreenProps>();
  const [hero, setHero] = useState('');

  async function saveHero() {
    try {
      const serviceResponse = await findCharacterIdByName(hero);
      await saveKeysToStorage([
        {
          key: 'heroId',
          value: serviceResponse.id,
        },
        {
          key: 'hero',
          value: serviceResponse,
        },
      ]);
      navigation.navigate('Home');
    } catch (error) {
      if (error instanceof HeroNotFoundError) {
        Alert(
          Strings.onboarding.askHeroScreen.saveHero[0].alertDescription,
          Strings.onboarding.askHeroScreen.saveHero[0].alertTitle,
        );
      } else if (error instanceof ApiError) {
        Alert(
          Strings.onboarding.askHeroScreen.saveHero[1].alertDescription,
          Strings.onboarding.askHeroScreen.saveHero[1].alertTitle,
        );
      } else {
        Alert(
          Strings.onboarding.askHeroScreen.saveHero[2].alertDescription,
          Strings.onboarding.askHeroScreen.saveHero[2].alertTitle,
        );
        //a good practice I would put in my apps:
        //Sentry.captureException(error);
      }
    }
  }

  function validateAndSaveHero() {
    if (hero === '') {
      Alert(
        Strings.onboarding.askHeroScreen.validateAndSaveHero.alertDescription,
        Strings.onboarding.askHeroScreen.validateAndSaveHero.alertTitle,
      );
    } else {
      saveHero();
    }
  }

  return (
    <BorderLayout style={{ backgroundColor: primaryColor }}>
      <StatusBar backgroundColor={primaryColor} />
      <Top />
      <Center style={{ padding: 50 }}>
        <Text style={[GlobalStyles.h1, { marginBottom: 20 }]}>
          Let us know what are your favorite hero
        </Text>
        <TextInput
          placeholder={Strings.onboarding.askHeroScreen.textInputPlaceHolder}
          value={hero}
          setValue={setHero}
        />
      </Center>
      <Bottom style={{ padding: 20 }}>
        <Button
          title={Strings.onboarding.askHeroScreen.button}
          onPress={() => validateAndSaveHero()}
        />
      </Bottom>
    </BorderLayout>
  );
}
