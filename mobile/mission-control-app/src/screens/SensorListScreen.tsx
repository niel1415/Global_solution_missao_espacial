import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';

import { useFocusEffect } from '@react-navigation/native';
import { api } from '../services/api';
import { Sensor } from '../types/types';

export default function SensorListScreen() {
  const [sensores, setSensores] = useState<Sensor[]>([]);
  const [loading, setLoading] = useState(false);

  async function carregarSensores() {
    try {
      setLoading(true);
      const response = await api.get<Sensor[]>('/sensores');
      setSensores(response.data);
    } catch (error) {
      console.log(error);
      alert('Erro ao carregar sensores. Verifique se o backend está rodando.');
    } finally {
      setLoading(false);
    }
  }

  useFocusEffect(
    useCallback(() => {
      carregarSensores();
    }, [])
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Leituras dos Sensores</Text>

      <TouchableOpacity style={styles.refreshButton} onPress={carregarSensores}>
        <Text style={styles.refreshText}>Atualizar Dados</Text>
      </TouchableOpacity>

      {loading ? (
        <ActivityIndicator size="large" color="#38bdf8" />
      ) : (
        <FlatList
          data={sensores}
          keyExtractor={(item) => String(item.id)}
          ListEmptyComponent={<Text style={styles.empty}>Nenhum sensor cadastrado.</Text>}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>{item.nome}</Text>
              <Text style={styles.text}>Tipo: {item.tipo}</Text>
              <Text style={styles.text}>Valor: {item.valor} {item.unidade}</Text>
              <Text style={styles.text}>Status: {item.status}</Text>
              <Text style={styles.date}>Registro: {item.dataRegistro}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#020617' },
  title: { color: '#38bdf8', fontSize: 24, fontWeight: 'bold', marginBottom: 16 },
  refreshButton: { backgroundColor: '#2563eb', padding: 14, borderRadius: 8, marginBottom: 16 },
  refreshText: { color: '#ffffff', textAlign: 'center', fontWeight: 'bold' },
  card: { backgroundColor: '#111827', padding: 16, borderRadius: 10, marginBottom: 12, borderWidth: 1, borderColor: '#334155' },
  cardTitle: { color: '#ffffff', fontSize: 18, fontWeight: 'bold', marginBottom: 6 },
  text: { color: '#cbd5e1', fontSize: 15, marginBottom: 3 },
  date: { color: '#94a3b8', fontSize: 12, marginTop: 6 },
  empty: { color: '#cbd5e1', textAlign: 'center', marginTop: 30 },
});
