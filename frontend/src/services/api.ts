import type {
  Abrigo,
  Alerta,
  DashboardResumo,
  DemoStatus,
  LeituraAgua,
  Ocorrencia,
  Sensor,
  SmsMessage,
  SosRequest,
  TipoEmergencia,
  TipoOcorrencia,
} from '../types';

const API_BASE = '/api';

async function fetchJson<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${url}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) throw new Error(`Erro API: ${res.status}`);
  return res.json();
}

export const api = {
  getDashboard: () => fetchJson<DashboardResumo>('/dashboard'),
  getSensores: () => fetchJson<Sensor[]>('/sensores'),
  getLeiturasSensor: (id: string, limit = 20) =>
    fetchJson<LeituraAgua[]>(`/sensores/${id}/leituras?limit=${limit}`),
  getAlertas: (limit = 50) => fetchJson<Alerta[]>(`/alertas?limit=${limit}`),
  getSos: () => fetchJson<SosRequest[]>('/sos'),
  criarSos: (data: {
    nomeUtilizador: string;
    latitude: number;
    longitude: number;
    tipoEmergencia: TipoEmergencia;
  }) =>
    fetchJson<SosRequest>('/sos', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  getAbrigos: () => fetchJson<Abrigo[]>('/abrigos'),
  getOcorrencias: () => fetchJson<Ocorrencia[]>('/ocorrencias'),
  criarOcorrencia: (data: {
    tipo: TipoOcorrencia;
    descricao: string;
    latitude: number;
    longitude: number;
  }) =>
    fetchJson<Ocorrencia>('/ocorrencias', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  getSms: (limit = 30) => fetchJson<SmsMessage[]>(`/sms?limit=${limit}`),
  iniciarDemonstracao: () =>
    fetchJson<{ mensagem: string; ativo: boolean }>('/demonstracao/iniciar', {
      method: 'POST',
    }),
  pararDemonstracao: () =>
    fetchJson<{ mensagem: string; ativo: boolean }>('/demonstracao/parar', {
      method: 'POST',
    }),
  getDemoStatus: () => fetchJson<DemoStatus>('/demonstracao/status'),
};
