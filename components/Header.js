import React from 'react';
import { StyleSheet, View, Text } from 'react-native';

const Header = ({ title = 'To-Do List' }) => {
  return (
    <View style={styles.header}>
      <Text style={styles.text}>{title}</Text>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  header: {
    height: 100,
    padding: 15,
    backgroundColor: 'darkblue',
    justifyContent: 'center',
  },
  text: {
    fontSize: 30,
    color: 'white',
    fontFamily: 'Avenir',
    textAlign: 'center',
    fontWeight: 500,
  },
});
