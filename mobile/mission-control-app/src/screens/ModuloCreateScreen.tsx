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

type Props = NativeStackScreenProps<RootStackParamList, 'ModuloCreate'>;

export default function ModuloCreateScreen({ navigation }: Props) {
  const [nome, setNome] = useState('');
  const [sistema, setSistema] = useState('');
  const [status, setStatus] = useState('');
  const [temperatura, setTemperatura] = useState('');

  async function cadastrarModulo() {
    if (!nome || !sistema || !status || !temperatura) {
      alert('Preencha todos os campos.');
      return;
    }

    try {
      await api.post('/modulos', { nome, sistema, status, temperatura: Number(temperatura) });
      alert('Módulo cadastrado com sucesso!');
      setNome('');
      setSistema('');
      setStatus('');
      setTemperatura('');
      navigation.navigate('ModuloList');
    } catch (error) {
      console.log(error);
      alert('Erro ao cadastrar módulo. Verifique se o backend está rodando.');
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Cadastrar Módulo</Text>
      <TextInput style={styles.input} placeholder="Nome do módulo" placeholderTextColor="#94a3b8" value={nome} onChangeText={setNome} />
      <TextInput style={styles.input} placeholder="Sistema monitorado" placeholderTextColor="#94a3b8" value={sistema} onChangeText={setSistema} />
      <TextInput style={styles.input} placeholder="Status" placeholderTextColor="#94a3b8" value={status} onChangeText={setStatus} />
      <TextInput style={styles.input} placeholder="Temperatura" placeholderTextColor="#94a3b8" value={temperatura} onChangeText={setTemperatura} keyboardType="numeric" />
      <TouchableOpacity style={styles.button} onPress={cadastrarModulo}>
        <Text style={styles.buttonText}>Salvar Módulo</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: '#020617', padding: 20 },
  title: { color: '#a855f7', fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  input: { backgroundColor: '#111827', color: '#ffffff', padding: 14, borderRadius: 8, marginBottom: 12, borderWidth: 1, borderColor: '#334155' },
  button: { backgroundColor: '#7c3aed', padding: 16, borderRadius: 10, marginTop: 8 },
  buttonText: { color: '#ffffff', fontWeight: 'bold', textAlign: 'center' },
});
