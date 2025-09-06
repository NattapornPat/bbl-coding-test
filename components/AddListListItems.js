import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
} from 'react-native';

const AddListListItems = ({ addItem }) => {
  const [text, setText] = useState('');
  const onchange = textValue => setText(textValue);

  return (
    <View style={styles.input}>
      <TextInput
        style={styles.textArea}
        placeholder="Add Your To do List"
        onChangeText={onchange}
        value={text}
      />
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => {
          addItem(text);
          setText('');
        }}
      >
        <Text style={styles.textButton}>+ Add To do List</Text>
      </TouchableOpacity>
    </View>
  );
};

export default AddListListItems;

const styles = StyleSheet.create({
  input: {
    height: 140,
    padding: 10,
    fontSize: 16,
    fontFamily: 'Avenir',
  },
  textArea: {
    backgroundColor: '#e1e2e6',
    height: 50,
    padding: 8,
    margin: 10,
    borderRadius: 30,
    textAlign: 'center',
    fontSize: 18,
    fontFamily: 'Avenir',
  },
  addButton: {
    backgroundColor: '#d0f7b0',
    padding: 8,
    margin: 5,
    borderRadius: 30,
  },
  textButton: {
    color: 'gray',
    fontSize: 14,
    textAlign: 'center',
    fontFamily: 'Avenir',
  },
});
