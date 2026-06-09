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
import { ModuloComputacional } from '../types/types';

export default function ModuloListScreen() {
  const [modulos, setModulos] = useState<ModuloComputacional[]>([]);
  const [loading, setLoading] = useState(false);

  async function carregarModulos() {
    try {
      setLoading(true);
      const response = await api.get<ModuloComputacional[]>('/modulos');
      setModulos(response.data);
    } catch (error) {
      console.log(error);
      alert('Erro ao carregar módulos. Verifique se o backend está rodando.');
    } finally {
      setLoading(false);
    }
  }

  useFocusEffect(
    useCallback(() => {
      carregarModulos();
    }, [])
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Módulos Computacionais</Text>

      <TouchableOpacity style={styles.refreshButton} onPress={carregarModulos}>
        <Text style={styles.refreshText}>Atualizar Módulos</Text>
      </TouchableOpacity>

      {loading ? (
        <ActivityIndicator size="large" color="#a855f7" />
      ) : (
        <FlatList
          data={modulos}
          keyExtractor={(item) => String(item.id)}
          ListEmptyComponent={<Text style={styles.empty}>Nenhum módulo cadastrado.</Text>}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>{item.nome}</Text>
              <Text style={styles.text}>Sistema: {item.sistema}</Text>
              <Text style={styles.text}>Status: {item.status}</Text>
              <Text style={styles.text}>Temperatura: {item.temperatura} °C</Text>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#020617' },
  title: { color: '#a855f7', fontSize: 24, fontWeight: 'bold', marginBottom: 16 },
  refreshButton: { backgroundColor: '#7c3aed', padding: 14, borderRadius: 8, marginBottom: 16 },
  refreshText: { color: '#ffffff', textAlign: 'center', fontWeight: 'bold' },
  card: { backgroundColor: '#111827', padding: 16, borderRadius: 10, marginBottom: 12, borderWidth: 1, borderColor: '#334155' },
  cardTitle: { color: '#ffffff', fontSize: 18, fontWeight: 'bold', marginBottom: 6 },
  text: { color: '#cbd5e1', fontSize: 15, marginBottom: 3 },
  empty: { color: '#cbd5e1', textAlign: 'center', marginTop: 30 },
});
