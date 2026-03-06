import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { useState } from 'react';

export default function App() {
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');


  return (
    <View style={styles.container}>
      <Text>Cadastro</Text>
      <StatusBar style="auto" />

      <TextInput 
      style={styles.input}
      placeholder="Digite seu nome"/>
      placeholderTextColor="#ffa600"
      secureTextEntry={true}
      keyboardType="email-address"
      value={email}
      onChangeText={setEmail}
      /
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    height: 40,
    width: 200,
    borderColor: 'gray',
    borderWidth: 1,
    margin: 10,
    backgroundColor: 'black',
    padding: 10,
  }
});