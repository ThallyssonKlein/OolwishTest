/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import { Image, SafeAreaView, StatusBar } from 'react-native';

import Onboarding from 'react-native-onboarding-swiper';

import { useNavigation } from '@react-navigation/native';

import { PresentationScreenProps } from '../../../types';

import { Next, Done, Skip } from '../../components/PresentationScreen/Buttons';
import Dots from '../../components/PresentationScreen/Dots';

import TypingText from 'react-native-typical';

import { primaryColor, white } from '../../../Colors';

import Strings from '../../../Strings';

export default function PresentationScreen() {
  const navigation = useNavigation<PresentationScreenProps>();

  function goToHeroScreen() {
    navigation.navigate('AskHeroScreen');
  }

  return (
    <SafeAreaView style={{ height: '100%' }}>
      <StatusBar backgroundColor={primaryColor} />
      <Onboarding
        SkipButtonComponent={Skip}
        NextButtonComponent={Next}
        DoneButtonComponent={Done}
        DotComponent={Dots}
        onSkip={goToHeroScreen}
        onDone={goToHeroScreen}
        pages={[
          {
            backgroundColor: primaryColor,
            image: (
              <Image source={require('../../../assets/onboarding-img1.png')} />
            ),
            title: Strings.onboarding.presentationScreen.steps[0].title,
            subtitle:
              Strings.onboarding.presentationScreen.steps[0].description,
          },
          {
            backgroundColor: primaryColor,
            image: (
              <TypingText
                steps={[
                  Strings.onboarding.presentationScreen.typingText,
                  1000,
                  '',
                  1000,
                ]}
                loop={1000}
                blinkCursor={true}
                editDelay={80}
                deleteDelay={10}
                style={{ color: white, fontSize: 30 }}
              />
            ),
            title: Strings.onboarding.presentationScreen.steps[1].title,
            subtitle: Strings.onboarding.presentationScreen.steps[1].description,
          },
          {
            backgroundColor: primaryColor,
            image: (
              <Image source={require('../../../assets/onboarding-img3.jpg')} />
            ),
            title: Strings.onboarding.presentationScreen.steps[2].title,
            subtitle:
              Strings.onboarding.presentationScreen.steps[2].description,
          },
        ]}
      />
    </SafeAreaView>
  );
}
