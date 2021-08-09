import React, { useState } from 'react';
import {
  View,
  TextInput as RNTextInput,
  StyleSheet,
  KeyboardType,
} from 'react-native';

type Props = {
  value: string;
  setValue: (value: string) => void;
  placeholder?: string;
  keyboardType?: KeyboardType;
};

export default function TextInput({
  value,
  setValue,
  placeholder,
  keyboardType,
}: Props) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View>
      <RNTextInput
        style={[styles.textInput, isFocused ? { ...styles.focused } : null]}
        placeholder={placeholder}
        placeholderTextColor={isFocused ? 'blue' : 'white'}
        onChangeText={text => setValue(text)}
        value={value}
        onFocus={() => setIsFocused(!isFocused)}
        onBlur={() => setIsFocused(!isFocused)}
        keyboardType={keyboardType ?? 'default'}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  textInput: {
    borderRadius: 50,
    backgroundColor: 'blue',
    color: 'white',
    paddingHorizontal: 10,
    marginBottom: 10,
  },
  focused: {
    backgroundColor: 'white',
    color: 'blue',
  },
});
