import React, { useState, useEffect } from 'react';
import { Text } from 'react-native';

import { findCharacterComics } from '../../service/ComicsService';

import { loadKeysFromStorage } from '../../storage';

import { keys } from '../../storage';

import Comic from '../components/home/Comic';

import { BorderLayout, Center } from '../Layout';

export default function Home() {
  const [comics, setComics] = useState(null);

  useEffect(() => {
    (async _ => {
      const heroId = (await loadKeysFromStorage(keys.heroId)) as number;
      console.log('Carregou a key:');
      console.log(heroId);
      const serviceResponse = await findCharacterComics(heroId);
      console.log('Passou do service response');
      console.log(serviceResponse);
      setComics(mapComics(serviceResponse));
    })();
  });

  function mapComics(comics: Array<Comic>) {
    return comics.map(comic => {
      return <Comic title={comic.title} />;
    });
  }

  return (
    <BorderLayout>
      <Center>{comics ? comics : <Text>Loading your comics...</Text>}</Center>
    </BorderLayout>
  );
}
