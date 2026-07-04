import { useState } from 'react';
import { useAppData } from '../context/SignalRContext';
import { api } from '../services/api';
import type { TipoOcorrencia } from '../types';
import { formatarData, formatarTipoOcorrencia } from '../utils/helpers';

const tipos: { value: TipoOcorrencia; label: string; icone: string }[] = [
  { value: 'Agua', label: 'Água', icone: '💧' },
  { value: 'Saude', label: 'Saúde', icone: '🏥' },
  { value: 'Infraestrutura', label: 'Infraestrutura', icone: '🏗️' },
  { value: 'Alimentacao', label: 'Alimentação', icone: '🍞' },
];

export default function OcorrenciasPage() {
  const { ocorrencias } = useAppData();
  const [tipo, setTipo] = useState<TipoOcorrencia>('Agua');
  const [descricao, setDescricao] = useState('');
  const [enviando, setEnviando] = useState(false);

  const reportar = async () => {
    if (!descricao.trim()) return;
    setEnviando(true);
    try {
      await api.criarOcorrencia({
        tipo,
        descricao,
        latitude: -18.665695 + (Math.random() - 0.5) * 2,
        longitude: 35.529562 + (Math.random() - 0.5) * 2,
      });
      setDescricao('');
    } catch {
      alert('Erro ao reportar ocorrência.');
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-bold">Ocorrências</h2>
        <p className="text-sm text-slate-500">
          Problemas reportados pela população
        </p>
      </div>

      <div className="card space-y-3">
        <h3 className="text-sm font-semibold">Reportar Problema</h3>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {tipos.map((t) => (
            <button
              key={t.value}
              onClick={() => setTipo(t.value)}
              className={`rounded-lg border p-2 text-center text-xs transition ${
                tipo === t.value
                  ? 'border-blue-500 bg-blue-50 font-semibold text-blue-700'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <span className="text-lg">{t.icone}</span>
              <p>{t.label}</p>
            </button>
          ))}
        </div>
        <textarea
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
          placeholder="Descreva o problema..."
          rows={3}
          className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
        />
        <button
          onClick={reportar}
          disabled={enviando || !descricao.trim()}
          className="w-full rounded-lg bg-blue-600 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {enviando ? 'A enviar...' : 'Reportar Ocorrência'}
        </button>
      </div>

      <div className="space-y-2">
        {ocorrencias.map((oc) => {
          const tipoInfo = tipos.find((t) => t.value === oc.tipo);
          return (
            <div key={oc.id} className="card">
              <div className="flex items-start gap-2">
                <span className="text-xl">{tipoInfo?.icone ?? '📋'}</span>
                <div className="flex-1">
                  <div className="flex justify-between">
                    <span className="text-xs font-semibold uppercase text-slate-500">
                      {formatarTipoOcorrencia(oc.tipo)}
                    </span>
                    <span className="text-xs text-slate-400">
                      {formatarData(oc.data)}
                    </span>
                  </div>
                  <p className="mt-1 text-sm">{oc.descricao}</p>
                  <p className="mt-1 text-xs text-slate-400">
                    📍 {oc.latitude.toFixed(4)}, {oc.longitude.toFixed(4)}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
        {ocorrencias.length === 0 && (
          <p className="py-8 text-center text-slate-400">
            Nenhuma ocorrência reportada.
          </p>
        )}
      </div>
    </div>
  );
}
