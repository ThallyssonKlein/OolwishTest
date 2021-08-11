import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function Comic({ title, thumbnail, issueNumber, prices }) {
  const cover = thumbnail.path + '/portrait_xlarge.' + thumbnail.extension;

  return (
    <View style={styles.container}>
      <Image
        source={{
          uri: cover.includes('image_not_available')
            ? 'https://via.placeholder.com/150?text=image_not_available'
            : cover,
        }}
        style={{ height: 150, width: 150 }}
      />
      <Text>{title}</Text>
      <Text>
        <B>Issue Number:</B> {issueNumber}
      </Text>
      <Text>
        <B>Print Price:</B> {prices[0].price}
      </Text>
      {prices.length > 1 && (
        <Text>
          <B>Digital Purchase Price:</B> {prices[1].price}
        </Text>
      )}
    </View>
  );
}

const B = ({ children }) => {
  return <Text style={styles.bold}>{children}</Text>;
};

const styles = StyleSheet.create({
  container: {
    display: 'flex',
    flexDirection: 'column',
    margin: 10,
    width: 150,
  },
  bold: {
    fontWeight: 'bold',
  },
});
