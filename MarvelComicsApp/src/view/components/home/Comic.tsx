import React from 'react';
import { View, Text, Image } from 'react-native';

export default function Comic({ title }) {
  return (
    <View style={{ display: 'flex', flexDirection: 'column' }}>
      <Image source={{ uri: 'https://via.placeholder.com/150' }} />
      <Text>{title}</Text>
    </View>
  );
}
