import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

const App: React.FC = () => {
  const [name, setName] = useState<string>('');
  const [greeting, setGreeting] = useState<string>('');

  const handleGreet = () => {
    if (name.trim() !== '') {
      setGreeting(`Hello, ${name}! Welcome to MAST5112.`);
    } else {
      setGreeting('Please enter your name first.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome Message App</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter your name"
        value={name}
        onChangeText={(text: string) => setName(text)}
      />

      <Button title="Greet Me" onPress={handleGreet} />

      {greeting !== '' && <Text style={styles.greeting}>{greeting}</Text>}
    </View>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f8ff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  input: {
    height: 45,
    width: '100%',
    borderColor: '#333',
    borderWidth: 1,
    paddingHorizontal: 10,
    marginBottom: 20,
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  greeting: {
    fontSize: 20,
    marginTop: 20,
    color: '#0066cc',
    textAlign: 'center',
  },
});
