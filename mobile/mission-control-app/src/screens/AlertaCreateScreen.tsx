import React, { useState } from 'react';
import {
  ScrollView,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from 'react-native';

import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { api } from '../services/api';
import { RootStackParamList } from '../types/types';

type Props = NativeStackScreenProps<RootStackParamList, 'AlertaCreate'>;

export default function AlertaCreateScreen({ navigation }: Props) {
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [nivel, setNivel] = useState('');
  const [status, setStatus] = useState('');

  async function cadastrarAlerta() {
    if (!titulo || !descricao || !nivel || !status) {
      alert('Preencha todos os campos.');
      return;
    }

    try {
      await api.post('/alertas', { titulo, descricao, nivel, status });
      alert('Alerta cadastrado com sucesso!');
      setTitulo('');
      setDescricao('');
      setNivel('');
      setStatus('');
      navigation.navigate('AlertaList');
    } catch (error) {
      console.log(error);
      alert('Erro ao cadastrar alerta. Verifique se o backend está rodando.');
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Cadastrar Alerta</Text>
      <TextInput style={styles.input} placeholder="Título do alerta" placeholderTextColor="#94a3b8" value={titulo} onChangeText={setTitulo} />
      <TextInput style={[styles.input, styles.textArea]} placeholder="Descrição" placeholderTextColor="#94a3b8" value={descricao} onChangeText={setDescricao} multiline />
      <TextInput style={styles.input} placeholder="Nível do alerta" placeholderTextColor="#94a3b8" value={nivel} onChangeText={setNivel} />
      <TextInput style={styles.input} placeholder="Status" placeholderTextColor="#94a3b8" value={status} onChangeText={setStatus} />
      <TouchableOpacity style={styles.button} onPress={cadastrarAlerta}>
        <Text style={styles.buttonText}>Salvar Alerta</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: '#020617', padding: 20 },
  title: { color: '#f97316', fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  input: { backgroundColor: '#111827', color: '#ffffff', padding: 14, borderRadius: 8, marginBottom: 12, borderWidth: 1, borderColor: '#334155' },
  textArea: { height: 100, textAlignVertical: 'top' },
  button: { backgroundColor: '#ea580c', padding: 16, borderRadius: 10, marginTop: 8 },
  buttonText: { color: '#ffffff', fontWeight: 'bold', textAlign: 'center' },
});
