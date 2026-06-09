import React from 'react';
import {
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  View,
} from 'react-native';

import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Orbital Mission Control</Text>
      <Text style={styles.subtitle}>Plataforma integrada para monitoramento de missão espacial</Text>

      <View style={styles.statusBox}>
        <Text style={styles.statusTitle}>Status da Missão</Text>
        <Text style={styles.statusText}>Operacional</Text>
        <Text style={styles.statusDescription}>Sistemas principais ativos, sensores disponíveis e alertas sendo monitorados.</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('SensorList')}>
        <Text style={styles.buttonText}>Ver Sensores</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('SensorCreate')}>
        <Text style={styles.buttonText}>Cadastrar Sensor</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('AlertaList')}>
        <Text style={styles.buttonText}>Ver Alertas</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('AlertaCreate')}>
        <Text style={styles.buttonText}>Cadastrar Alerta</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('ModuloList')}>
        <Text style={styles.buttonText}>Ver Módulos</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('ModuloCreate')}>
        <Text style={styles.buttonText}>Cadastrar Módulo</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#020617',
    padding: 24,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    color: '#38bdf8',
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 20,
  },
  subtitle: {
    color: '#cbd5e1',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 24,
  },
  statusBox: {
    width: '100%',
    backgroundColor: '#111827',
    borderRadius: 12,
    padding: 18,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#38bdf8',
  },
  statusTitle: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  statusText: {
    color: '#22c55e',
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 8,
  },
  statusDescription: {
    color: '#cbd5e1',
    marginTop: 8,
    fontSize: 14,
  },
  button: {
    backgroundColor: '#2563eb',
    width: '100%',
    padding: 16,
    borderRadius: 10,
    marginBottom: 12,
  },
  buttonText: {
    color: '#ffffff',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
