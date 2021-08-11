/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import { Image, SafeAreaView, StatusBar } from 'react-native';

import Onboarding from 'react-native-onboarding-swiper';

import { useNavigation } from '@react-navigation/native';

import { PresentationScreenProps } from '../../../types';

import { Next, Done, Skip } from '../../components/PresentationScreen/Buttons';
import Dots from '../../components/PresentationScreen/Dots';

import TypingText from 'react-native-typical';

export default function PresentationScreen() {
  const navigation = useNavigation<PresentationScreenProps>();

  function goToHeroScreen() {
    navigation.navigate('AskHeroScreen');
  }

  return (
    <SafeAreaView style={{ height: '100%' }}>
      <StatusBar backgroundColor="#E23636" />
      <Onboarding
        SkipButtonComponent={Skip}
        NextButtonComponent={Next}
        DoneButtonComponent={Done}
        DotComponent={Dots}
        onSkip={goToHeroScreen}
        onDone={goToHeroScreen}
        pages={[
          {
            backgroundColor: '#E23636',
            image: (
              <Image
                source={require('../../../../assets/onboarding-img1.png')}
              />
            ),
            title: 'Wellcome to the Marvel App',
            subtitle: 'We can show you the comics of your favorite hero',
          },
          {
            backgroundColor: '#E23636',
            image: (
              <TypingText
                steps={['Type your hero', 1000, '', 1000]}
                loop={1000}
                blinkCursor={true}
                editDelay={80}
                deleteDelay={10}
                style={{ color: 'white', fontSize: 30 }}
              />
            ),
            title: "It's simple",
            subtitle: "You only need to type the hero's name",
          },
          {
            backgroundColor: '#E23636',
            image: (
              <Image
                source={require('../../../../assets/onboarding-img3.jpg')}
              />
            ),
            title: 'All comics in your hands',
            subtitle: "We'll look for the comics of your hero",
          },
        ]}
      />
    </SafeAreaView>
  );
}
