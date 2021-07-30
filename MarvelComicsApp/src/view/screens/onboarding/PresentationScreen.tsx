import React from 'react';
import { Text } from 'react-native';

import { BorderLayout, Top, Center } from '../../Layout';

export default function PresentationScreen() {
  return (
    <BorderLayout>
      <Top>
        <Text>Wellcome to the Marvel Commics App</Text>
      </Top>
      <Center />
    </BorderLayout>
  );
}
