import React, { useState } from 'react';
import {
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { api } from '../services/api';
import { RootStackParamList } from '../types/types';

type Props = NativeStackScreenProps<RootStackParamList, 'SensorCreate'>;

export default function SensorCreateScreen({ navigation }: Props) {
  const [nome, setNome] = useState('');
  const [tipo, setTipo] = useState('');
  const [valor, setValor] = useState('');
  const [unidade, setUnidade] = useState('');
  const [status, setStatus] = useState('');

  async function cadastrarSensor() {
    if (!nome || !tipo || !valor || !unidade || !status) {
      alert('Preencha todos os campos.');
      return;
    }

    try {
      await api.post('/sensores', { nome, tipo, valor: Number(valor), unidade, status });
      alert('Sensor cadastrado com sucesso!');
      setNome('');
      setTipo('');
      setValor('');
      setUnidade('');
      setStatus('');
      navigation.navigate('SensorList');
    } catch (error) {
      console.log(error);
      alert('Erro ao cadastrar sensor. Verifique se o backend está rodando.');
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Cadastrar Sensor</Text>
      <TextInput style={styles.input} placeholder="Nome do sensor" placeholderTextColor="#94a3b8" value={nome} onChangeText={setNome} />
      <TextInput style={styles.input} placeholder="Tipo do sensor" placeholderTextColor="#94a3b8" value={tipo} onChangeText={setTipo} />
      <TextInput style={styles.input} placeholder="Valor" placeholderTextColor="#94a3b8" value={valor} onChangeText={setValor} keyboardType="numeric" />
      <TextInput style={styles.input} placeholder="Unidade" placeholderTextColor="#94a3b8" value={unidade} onChangeText={setUnidade} />
      <TextInput style={styles.input} placeholder="Status" placeholderTextColor="#94a3b8" value={status} onChangeText={setStatus} />
      <TouchableOpacity style={styles.button} onPress={cadastrarSensor}>
        <Text style={styles.buttonText}>Salvar Sensor</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: '#020617', padding: 20 },
  title: { color: '#38bdf8', fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  input: { backgroundColor: '#111827', color: '#ffffff', padding: 14, borderRadius: 8, marginBottom: 12, borderWidth: 1, borderColor: '#334155' },
  button: { backgroundColor: '#22c55e', padding: 16, borderRadius: 10, marginTop: 8 },
  buttonText: { color: '#ffffff', fontWeight: 'bold', textAlign: 'center' },
});
