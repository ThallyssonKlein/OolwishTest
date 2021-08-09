/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import { Image } from 'react-native';

import Onboarding from 'react-native-onboarding-swiper';

import { useNavigation } from '@react-navigation/native';

import { PresentationScreenProps } from '../../../types';

import { Next, Done, Skip } from '../../components/PresentationScreen/Buttons';
import Dots from '../../components/PresentationScreen/Dots';

export default function PresentationScreen() {
  const navigation = useNavigation<PresentationScreenProps>();

  function goToHeroScreen() {
    navigation.navigate('AskHeroScreen');
  }

  return (
    <Onboarding
      SkipButtonComponent={Skip}
      NextButtonComponent={Next}
      DoneButtonComponent={Done}
      DotComponent={Dots}
      onSkip={goToHeroScreen}
      onDone={goToHeroScreen}
      pages={[
        {
          backgroundColor: '#a6e4d0',
          image: (
            <Image source={require('../../../../assets/onboarding-img1.png')} />
          ),
          title: 'Wellcome to the Marvel App',
          subtitle: 'We can show you the comics of your favorite hero',
        },
        {
          backgroundColor: '#fdeb93',
          image: (
            <Image source={require('../../../../assets/onboarding-img2.png')} />
          ),
          title: "It's simple",
          subtitle: "You only need to type the hero's name",
        },
        {
          backgroundColor: '#e9bcbe',
          image: (
            <Image source={require('../../../../assets/onboarding-img3.png')} />
          ),
          title: 'All comics in your hands',
          subtitle: "We'll look for the comics of your hero",
        },
      ]}
    />
  );
}
