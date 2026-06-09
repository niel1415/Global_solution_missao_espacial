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
import { Alerta } from '../types/types';

export default function AlertaListScreen() {
  const [alertas, setAlertas] = useState<Alerta[]>([]);
  const [loading, setLoading] = useState(false);

  async function carregarAlertas() {
    try {
      setLoading(true);
      const response = await api.get<Alerta[]>('/alertas');
      setAlertas(response.data);
    } catch (error) {
      console.log(error);
      alert('Erro ao carregar alertas. Verifique se o backend está rodando.');
    } finally {
      setLoading(false);
    }
  }

  useFocusEffect(
    useCallback(() => {
      carregarAlertas();
    }, [])
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Alertas Críticos</Text>

      <TouchableOpacity style={styles.refreshButton} onPress={carregarAlertas}>
        <Text style={styles.refreshText}>Atualizar Alertas</Text>
      </TouchableOpacity>

      {loading ? (
        <ActivityIndicator size="large" color="#38bdf8" />
      ) : (
        <FlatList
          data={alertas}
          keyExtractor={(item) => String(item.id)}
          ListEmptyComponent={<Text style={styles.empty}>Nenhum alerta cadastrado.</Text>}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>{item.titulo}</Text>
              <Text style={styles.text}>Descrição: {item.descricao}</Text>
              <Text style={styles.text}>Nível: {item.nivel}</Text>
              <Text style={styles.text}>Status: {item.status}</Text>
              <Text style={styles.date}>Evento: {item.dataEvento}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#020617' },
  title: { color: '#f97316', fontSize: 24, fontWeight: 'bold', marginBottom: 16 },
  refreshButton: { backgroundColor: '#ea580c', padding: 14, borderRadius: 8, marginBottom: 16 },
  refreshText: { color: '#ffffff', textAlign: 'center', fontWeight: 'bold' },
  card: { backgroundColor: '#111827', padding: 16, borderRadius: 10, marginBottom: 12, borderWidth: 1, borderColor: '#334155' },
  cardTitle: { color: '#ffffff', fontSize: 18, fontWeight: 'bold', marginBottom: 6 },
  text: { color: '#cbd5e1', fontSize: 15, marginBottom: 3 },
  date: { color: '#94a3b8', fontSize: 12, marginTop: 6 },
  empty: { color: '#cbd5e1', textAlign: 'center', marginTop: 30 },
});
