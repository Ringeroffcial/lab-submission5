import { Alert, StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';

export default function App() {
  const [input, setInput] = useState('');
  const [task, setTasks] = useState([]);
  const [editId, setEditId] = useState(null);

  // Add Task
  const AddTask = () => {
    if (!input.trim()) {
      Alert.alert('Missing Task');
      setInput('');
      return;
    }
    const newTask = [...task, { id: Date.now(), text: input, completed: false }];
    setTasks(newTask);
    setInput('');
  };

  
  const toggleComplete = (id) => {
    const updatedTasks = task.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    setTasks(updatedTasks);
  };


  const removeTask = (id) => {
    const updatedTasks = task.filter((todo) => todo.id !== id);
    setTasks(updatedTasks);
  };

 
  const EditTask = (id, text) => {
    setEditId(id);
    setInput(text);
  };


  const saveTask = () => {
    if (!input.trim()) {
      Alert.alert('Task cannot be empty');
      return;
    }

    const updatedTasks = task.map((todo) =>
      todo.id === editId ? { ...todo, text: input } : todo
    );

    setTasks(updatedTasks);
    setEditId(null);
    setInput('');
    Alert.alert('Task has been updated');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.Header}>To Do List App Practice</Text>

      <TextInput
        style={styles.textInput}
        value={input}
        onChangeText={setInput}
        placeholder="Enter task here"
      />

      {editId ? (
        <TouchableOpacity onPress={saveTask} style={styles.AddTask}>
          <Text style={styles.AddTaskText}>Save Task</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity onPress={AddTask} style={styles.AddTask}>
          <Text style={styles.AddTaskText}>Add Task</Text>
        </TouchableOpacity>
      )}

      <View style={styles.ul}>
        {task.map((t) => (
          <View key={t.id} style={styles.taskItem}>
            <TouchableOpacity onPress={() => toggleComplete(t.id)}>
              <Text style={[styles.taskText, t.completed && styles.completed]}>
                {t.text}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => removeTask(t.id)}>
              <Text style={{ color: 'red', marginLeft: 10 }}>Delete</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => EditTask(t.id, t.text)}>
              <Text style={{ color: 'blue', marginLeft: 10 }}>Edit</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    padding: 20,
    marginTop: 50,
  },
  textInput: {
    width: 290,
    borderWidth: 2,
    borderRadius: 10,
    margin: 10,
    padding: 8,
  },
  Header: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  ul: {
    margin: 10,
    width: '100%',
  },
  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    borderBottomWidth: 1,
    borderColor: '#ccc',
    paddingVertical: 5,
    justifyContent: 'space-between',
  },
  AddTask: {
    backgroundColor: 'blue',
    width: 250,
    padding: 16,
    borderRadius: 10,
    marginBottom: 20,
  },
  AddTaskText: {
    color: '#fff',
    textAlign: 'center',
  },
  taskText: {
    fontSize: 16,
  },
  completed: {
    textDecorationLine: 'line-through',
    color: 'gray',
  },
});
