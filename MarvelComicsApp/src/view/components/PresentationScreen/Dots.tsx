import React from 'react';
import { View, StyleSheet } from 'react-native';

import { DotsProps } from '../../../types';

export default function Dots({ selected }: DotsProps) {
  let backgroundColor = selected
    ? 'rgba(255, 255, 255, 0.8)'
    : 'rgba(255, 255, 255, 0.3)';

  return <View style={{ ...styles.container, backgroundColor }} />;
}

const styles = StyleSheet.create({
  container: {
    width: 6,
    height: 6,
    marginHorizontal: 3,
  },
});
