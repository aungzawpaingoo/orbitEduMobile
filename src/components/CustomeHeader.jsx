import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function CustomHeader({ title }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      {/* You can add back button, icons, etc. here */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 60,            // or responsive height
    backgroundColor: '#2563eb',
    justifyContent: 'center',
    paddingHorizontal: 15,
    // elevation / shadow if you want
  },
  title: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
