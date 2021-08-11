import React from 'react';
import { TouchableOpacity, StyleSheet, Text } from 'react-native';

type Props = {
  title: string;
  type?: string;
  onPress: () => void;
};

export default function Button({ title, type, onPress }: Props) {
  return (
    <TouchableOpacity
      style={[
        styles.touchableOpacity,
        type ? styles.neonTouchableOpacity : styles.touchableOpacity,
      ]}
      onPress={() => onPress()}>
      <Text style={[styles.text, type ? styles.textOnNeon : styles.text]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  touchableOpacity: {
    backgroundColor: '#518CCA',
    padding: 10,
    borderRadius: 50,
    alignItems: 'center',
    width: '100%',
  },
  neonTouchableOpacity: {
    backgroundColor: 'white',
  },
  text: {
    color: 'white',
    textAlign: 'center',
  },
  textOnNeon: {
    color: '#518CCA',
  },
});
