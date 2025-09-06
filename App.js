import React, { useState } from 'react';
import { Alert, FlatList, StyleSheet, View } from 'react-native';
import Header from './components/Header';
import ToDoListItems from './components/ToDoListItems';
import AddListListItems from './components/AddListListItems';
import uuid from 'uuid-random';

const App = () => {
  const [items, setItems] = useState([
    { id: uuid(), text: 'Drink water after wake up', done: false },
    { id: uuid(), text: 'Eat Healthy Breakfast', done: false },
    { id: uuid(), text: 'Read 1 Book', done: false },
  ]);

  const deleteItem = id => {
    setItems(prev => {
      return prev.filter(item => item.id !== id);
    });
  };

  const addItem = text => {
    if (!text) {
      Alert.alert('Error', 'Please fill To Do list', { text: 'OK' });
      return;
    }
    setItems(prev => {
      return [{ id: uuid(), text }, ...prev];
    });
  };

  const checkItem = id => {
    setItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, done: !item.done } : item,
      ),
    );
  };

  return (
    <View style={styles.container}>
      <Header />
      <AddListListItems addItem={addItem} />
      <FlatList
        data={items}
        renderItem={({ item }) => (
          <ToDoListItems
            item={item}
            deleteItem={deleteItem}
            checkItem={checkItem}
          />
        )}
        keyExtractor={item => item.id}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
  },
});

export default App;
