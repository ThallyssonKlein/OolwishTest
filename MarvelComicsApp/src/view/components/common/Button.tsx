/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import { TouchableOpacity, StyleSheet, Text } from 'react-native';

import { secondaryColor, white } from '../../../Colors';

type Props = {
  title: string;
  onPress: () => void;
  width?: string | number;
};

export default function Button({ title, onPress, width }: Props) {
  return (
    <TouchableOpacity
      style={[
        styles.touchableOpacity,
        styles.touchableOpacity,
        { width: width ? width : '100%' },
      ]}
      onPress={() => onPress()}>
      <Text style={[styles.text, styles.text]}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  touchableOpacity: {
    backgroundColor: secondaryColor,
    padding: 10,
    borderRadius: 50,
    alignItems: 'center',
  },
  text: {
    color: white,
    textAlign: 'center',
  },
});
