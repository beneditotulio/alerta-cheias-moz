export type NivelAlerta = 'Verde' | 'Amarelo' | 'Laranja' | 'Vermelho';
export type EstadoSensor = 'Ativo' | 'Inativo' | 'Manutencao';
export type StatusSos = 'Pendente' | 'EmAtendimento' | 'Resolvido';
export type TipoEmergencia = 'Enchente' | 'Saude' | 'Alimentacao' | 'Infraestrutura' | 'Outro';
export type TipoOcorrencia = 'Agua' | 'Saude' | 'Infraestrutura' | 'Alimentacao';
export type StatusSms = 'Enviado' | 'Falhou';

export interface Sensor {
  id: string;
  nome: string;
  rio: string;
  latitude: number;
  longitude: number;
  estado: EstadoSensor;
  nivelAguaCm: number;
  nivelRisco: NivelAlerta;
}

export interface LeituraAgua {
  id: string;
  sensorId: string;
  nivelAguaCm: number;
  timestamp: string;
}

export interface Alerta {
  id: string;
  nivel: NivelAlerta;
  mensagem: string;
  data: string;
  sensorId?: string;
  rio?: string;
}

export interface SosRequest {
  id: string;
  nomeUtilizador: string;
  latitude: number;
  longitude: number;
  tipoEmergencia: TipoEmergencia;
  status: StatusSos;
  data: string;
}

export interface Abrigo {
  id: string;
  nome: string;
  latitude: number;
  longitude: number;
  capacidade: number;
  ocupacao: number;
}

export interface Ocorrencia {
  id: string;
  tipo: TipoOcorrencia;
  descricao: string;
  latitude: number;
  longitude: number;
  data: string;
}

export interface SmsMessage {
  id: string;
  numero: string;
  mensagem: string;
  data: string;
  status: StatusSms;
}

export interface DashboardResumo {
  totalSensores: number;
  sensoresAtivos: number;
  totalAlertas: number;
  alertasVermelhos: number;
  totalSos: number;
  sosPendentes: number;
  totalAbrigos: number;
  capacidadeDisponivel: number;
  totalOcorrencias: number;
  modoDemonstracaoAtivo: boolean;
}

export interface DemoStatus {
  ativo: boolean;
  fator: number;
}
