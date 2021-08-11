import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function Comic({ title }) {
  //display cover, issue number, name and price. 
  return (
    <View style={styles.container}>
      <Image source={{ uri: 'https://via.placeholder.com/150' }} />
      <Text>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    display: 'flex',
    flexDirection: 'column',
    margin: 10,
    backgroundColor: 'blue',
  },
});
