/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';

import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import Onboarding from 'react-native-onboarding-swiper';

export type RootStackParamList = {
  PresentationScreen: undefined;
  AskHeroScreen: undefined;
};

type presentationScreenProp = StackNavigationProp<
  RootStackParamList,
  'PresentationScreen'
>;

type DotsProps = {
  selected: boolean;
};

const Dots = ({ selected }: DotsProps) => {
  let backgroundColor;

  backgroundColor = selected ? 'rgba(0, 0, 0, 0.8)' : 'rgba(0, 0, 0, 0.3)';

  return (
    <View
      style={{
        width: 6,
        height: 6,
        marginHorizontal: 3,
        backgroundColor,
      }}
    />
  );
};

const Skip = ({ ...props }) => (
  <TouchableOpacity style={{ marginHorizontal: 10 }} {...props}>
    <Text style={{ fontSize: 16 }}>Skip</Text>
  </TouchableOpacity>
);

const Next = ({ ...props }) => (
  <TouchableOpacity style={{ marginHorizontal: 10 }} {...props}>
    <Text style={{ fontSize: 16 }}>Next</Text>
  </TouchableOpacity>
);

const Done = ({ ...props }) => (
  <TouchableOpacity style={{ marginHorizontal: 10 }} {...props}>
    <Text style={{ fontSize: 16 }}>Done</Text>
  </TouchableOpacity>
);

export default function PresentationScreen() {
  const navigation = useNavigation<presentationScreenProp>();

  console.log(navigation);
  return (
    <Onboarding
      SkipButtonComponent={Skip}
      NextButtonComponent={Next}
      DoneButtonComponent={Done}
      DotComponent={Dots}
      onSkip={() => navigation.navigate('AskHeroScreen')}
      onDone={() => navigation.navigate('AskHeroScreen')}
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
