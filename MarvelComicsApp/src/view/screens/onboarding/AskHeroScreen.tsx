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
          "Dont' worry, you probably typed correctly but your hero wasn't found on the Marvel's database",
          'Hero not found :(',
        );
      } else if (error instanceof ApiError) {
        Alert(
          'Unfortunately we had an error connecting with Marvel',
          'Marvel is offline :(',
        );
      } else {
        Alert(
          "Don't worry, we're already working on to fix this",
          'An unexpected error has occurred',
        );
        //a good practice I would put in my apps:
        //Sentry.captureException(error);
      }
    }
  }

  function validateAndSaveHero() {
    if (hero === '') {
      Alert('You must enter a character name', 'Character name is required');
    } else {
      saveHero();
    }
  }

  return (
    <BorderLayout style={{ backgroundColor: '#E23636' }}>
      <StatusBar backgroundColor="#E23636" />
      <Top />
      <Center style={{ padding: 50 }}>
        <Text style={[GlobalStyles.h1, { marginBottom: 20 }]}>
          Let us know what are your favorite hero
        </Text>
        <TextInput
          placeholder="Type your favorite hero"
          value={hero}
          setValue={setHero}
        />
      </Center>
      <Bottom style={{ padding: 20 }}>
        <Button title="SAVE" onPress={() => validateAndSaveHero()} />
      </Bottom>
    </BorderLayout>
  );
}
