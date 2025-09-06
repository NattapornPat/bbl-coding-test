import React, { useState } from 'react';
import { Text, StyleSheet, View, Button, TouchableOpacity } from 'react-native';

const ToDoListItems = ({ item, deleteItem, checkItem }) => {
  return (
    <View style={styles.listItem}>
      <View style={styles.list}>
        <TouchableOpacity
          style={[styles.checkbox, item.completed && styles.checkedBox]}
          onPress={() => checkItem(item.id)}
        >
          {item.done && <Text >✅</Text>}
        </TouchableOpacity>
        <Text style={styles.listItemText}>{item.text}</Text>
      </View>

      <Button color="red" title="Delete" onPress={() => deleteItem(item.id)} />
    </View>
  );
};

const styles = StyleSheet.create({
  checkbox: {
    width: 20,
    height: 20,
    marginRight: 10,
    backgroundColor: '#fff',
  },
  list: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  listItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#e1f5fc',
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  listItemText: {
    fontSize: 18,
    fontFamily: 'Avenir',
    color: 'black',
  },
});

export default ToDoListItems;
