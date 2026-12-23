
import React from 'react';
import { StyleSheet, Text, View, Image } from 'react-native';

export default function App() {

  /* Background image */
  const image = require('./assets/icon.png');

  return (
    <View style={styles.container}>

      <View style={[styles.box, styles.box1]}>
        <Text style={styles.label}>View 1</Text>
      </View>

      <View style={[styles.box, styles.box2]}>
        <Text style={styles.label}>View 2</Text>
      </View>

      <View style={[styles.box, styles.box3]}>
        <Text style={styles.label}>View 3</Text>
      </View>

      {/* Image container fills remaining screen space */}
      <View style={styles.imageContainer}>
        <Image
          source={image}
          style={styles.image}
          resizeMode="contain"
        />
      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'stretch',
    gap: 0,
    padding: 0,
    backgroundColor: '#F1F5F9',
  },

  box: {
    height: 80,
    minWidth: 110,
    paddingHorizontal: 16,
    borderRadius: 12,
    alignItems: 'center',
  },

  box1: {
    backgroundColor: '#6366F1',
  },

  box2: {
    backgroundColor: '#0EA5E9',
  },

  box3: {
    backgroundColor: '#10B981',
  },

  label: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },

  /* Image container */
  imageContainer: {
    flex: 1,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },

  /* Image styling */
  image: {
    width: '100%',
    height: '100%',
  },

});
