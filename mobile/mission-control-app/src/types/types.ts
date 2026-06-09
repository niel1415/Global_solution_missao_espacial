export type RootStackParamList = {
  Home: undefined;
  SensorList: undefined;
  SensorCreate: undefined;
  AlertaList: undefined;
  AlertaCreate: undefined;
  ModuloList: undefined;
  ModuloCreate: undefined;
};

export interface Sensor {
  id?: number;
  nome: string;
  tipo: string;
  valor: number;
  unidade: string;
  status: string;
  dataRegistro?: string;
}

export interface Alerta {
  id?: number;
  titulo: string;
  descricao: string;
  nivel: string;
  status: string;
  dataEvento?: string;
}

export interface ModuloComputacional {
  id?: number;
  nome: string;
  sistema: string;
  status: string;
  temperatura: number;
}
