import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { RootStackParamList } from './src/types/types';

import HomeScreen from './src/screens/HomeScreen';
import SensorListScreen from './src/screens/SensorListScreen';
import SensorCreateScreen from './src/screens/SensorCreateScreen';
import AlertaListScreen from './src/screens/AlertaListScreen';
import AlertaCreateScreen from './src/screens/AlertaCreateScreen';
import ModuloListScreen from './src/screens/ModuloListScreen';
import ModuloCreateScreen from './src/screens/ModuloCreateScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#111827',
          },
          headerTintColor: '#ffffff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Controle de Missão' }} />
        <Stack.Screen name="SensorList" component={SensorListScreen} options={{ title: 'Sensores' }} />
        <Stack.Screen name="SensorCreate" component={SensorCreateScreen} options={{ title: 'Cadastrar Sensor' }} />
        <Stack.Screen name="AlertaList" component={AlertaListScreen} options={{ title: 'Alertas' }} />
        <Stack.Screen name="AlertaCreate" component={AlertaCreateScreen} options={{ title: 'Cadastrar Alerta' }} />
        <Stack.Screen name="ModuloList" component={ModuloListScreen} options={{ title: 'Módulos' }} />
        <Stack.Screen name="ModuloCreate" component={ModuloCreateScreen} options={{ title: 'Cadastrar Módulo' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
