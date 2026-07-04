import type { NivelAlerta } from '../types';

export const CORES_ALERTA: Record<NivelAlerta, string> = {
  Verde: 'bg-green-500',
  Amarelo: 'bg-yellow-500',
  Laranja: 'bg-orange-500',
  Vermelho: 'bg-red-500',
};

export const CORES_ALERTA_TEXTO: Record<NivelAlerta, string> = {
  Verde: 'text-green-700',
  Amarelo: 'text-yellow-700',
  Laranja: 'text-orange-700',
  Vermelho: 'text-red-700',
};

export const CORES_ALERTA_BORDA: Record<NivelAlerta, string> = {
  Verde: 'border-green-500',
  Amarelo: 'border-yellow-500',
  Laranja: 'border-orange-500',
  Vermelho: 'border-red-500',
};

export const CORES_ALERTA_HEX: Record<NivelAlerta, string> = {
  Verde: '#22c55e',
  Amarelo: '#eab308',
  Laranja: '#f97316',
  Vermelho: '#ef4444',
};

export const LABELS_NIVEL: Record<NivelAlerta, string> = {
  Verde: 'Seguro',
  Amarelo: 'Atenção',
  Laranja: 'Perigo',
  Vermelho: 'Crítico',
};

export const MOOCAMBIQUE_CENTER: [number, number] = [-18.665695, 35.529562];
export const MOOCAMBIQUE_ZOOM = 6;

export function formatarData(iso: string): string {
  return new Date(iso).toLocaleString('pt-MZ', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatarTipoEmergencia(tipo: string): string {
  const map: Record<string, string> = {
    Enchente: 'Enchente',
    Saude: 'Saúde',
    Alimentacao: 'Alimentação',
    Infraestrutura: 'Infraestrutura',
    Outro: 'Outro',
  };
  return map[tipo] ?? tipo;
}

export function formatarTipoOcorrencia(tipo: string): string {
  const map: Record<string, string> = {
    Agua: 'Água',
    Saude: 'Saúde',
    Infraestrutura: 'Infraestrutura',
    Alimentacao: 'Alimentação',
  };
  return map[tipo] ?? tipo;
}

export function formatarStatusSos(status: string): string {
  const map: Record<string, string> = {
    Pendente: 'Pendente',
    EmAtendimento: 'Em Atendimento',
    Resolvido: 'Resolvido',
  };
  return map[status] ?? status;
}
