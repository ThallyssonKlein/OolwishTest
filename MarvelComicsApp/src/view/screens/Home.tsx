/* eslint-disable react-native/no-inline-styles */
import React, { useState, useEffect } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StatusBar,
  View,
  Text,
  StyleSheet,
} from 'react-native';

import { findCharacterComics } from '../../service/ComicsService';

import { loadKeysFromStorage, saveKeysToStorage } from '../../storage';

import { keys } from '../../storage';

import Comic from '../components/home/Comic';

import { BorderLayout, Center, Top } from '../Layout';

import { Comic as ComicType } from '../../types';

import Button from '../components/common/Button';

import GlobalStyles from '../components/common/GlobalStyles';

import { useNavigation } from '@react-navigation/native';
import { HomeScreenProps } from '../../types';

import { primaryColor } from '../../Colors';

import Strings from '../../Strings';

export default function Home() {
  const navigation = useNavigation<HomeScreenProps>();
  const [comics, setComics] = useState(null);

  useEffect(() => {
    (async _ => {
      const heroId = (await loadKeysFromStorage(keys.heroId)) as number;
      const serviceResponse = await findCharacterComics(heroId);
      setComics(mapComics(serviceResponse));

      try {
        (await loadKeysFromStorage(keys.onboardingDisplayed)) as boolean;
      } catch (error) {
        await saveKeysToStorage({
          key: keys.onboardingDisplayed,
          value: true,
        });
      }
    })();
  }, []);

  function mapComics(comicsArray: Array<ComicType>) {
    console.log(comicsArray[0]);
    return (
      <FlatList
        columnWrapperStyle={{ flexWrap: 'wrap' }}
        keyExtractor={({ id }) => id + ''}
        renderItem={({ item }) => (
          <Comic
            key={item.id}
            title={item.title}
            thumbnail={item.thumbnail}
            issueNumber={item.issueNumber}
            prices={item.prices}
          />
        )}
        data={comicsArray}
        numColumns={2}
      />
    );
  }

  return (
    <BorderLayout>
      <Top flex={0.4}>
        <StatusBar backgroundColor={primaryColor} />
        <View style={styles.navbar}>
          <Text style={[GlobalStyles.h1]}>Comics Explorer</Text>
          <Button
            title={Strings.home.navbar.button}
            width={'25%'}
            onPress={() => navigation.navigate('AskHeroScreen')}
          />
        </View>
      </Top>
      <Center style={{ alignItems: 'center' }}>
        {comics ? (
          comics
        ) : (
          <ActivityIndicator size="large" color={primaryColor} />
        )}
      </Center>
    </BorderLayout>
  );
}

const styles = StyleSheet.create({
  navbar: {
    backgroundColor: primaryColor,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 10,
    margin: 0,
    width: '100%',
    alignItems: 'center',
  },
});
