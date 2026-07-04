import { useState } from 'react';
import { useAppData } from '../context/SignalRContext';
import { api } from '../services/api';
import type { TipoEmergencia } from '../types';
import { formatarData, formatarStatusSos, formatarTipoEmergencia } from '../utils/helpers';

const tiposEmergencia: { value: TipoEmergencia; label: string }[] = [
  { value: 'Enchente', label: 'Enchente' },
  { value: 'Saude', label: 'Saúde' },
  { value: 'Alimentacao', label: 'Alimentação' },
  { value: 'Infraestrutura', label: 'Infraestrutura' },
  { value: 'Outro', label: 'Outro' },
];

export default function SosPage() {
  const { sosList } = useAppData();
  const [nome, setNome] = useState('');
  const [tipo, setTipo] = useState<TipoEmergencia>('Enchente');
  const [enviando, setEnviando] = useState(false);
  const [enviado, setEnviado] = useState(false);

  const enviarSos = async () => {
    setEnviando(true);
    try {
      const lat = -18.665695 + (Math.random() - 0.5) * 2;
      const lng = 35.529562 + (Math.random() - 0.5) * 2;

      await api.criarSos({
        nomeUtilizador: nome || 'Cidadão Anónimo',
        latitude: lat,
        longitude: lng,
        tipoEmergencia: tipo,
      });

      setEnviado(true);
      setNome('');
      setTimeout(() => setEnviado(false), 5000);
    } catch {
      alert('Erro ao enviar SOS. Verifique se o servidor está activo.');
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-bold">Pedido de SOS</h2>
        <p className="text-sm text-slate-500">
          Peça ajuda de emergência rapidamente
        </p>
      </div>

      <div className="card space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700">
            Seu Nome (opcional)
          </label>
          <input
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Ex: Maria João"
            className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">
            Tipo de Emergência
          </label>
          <select
            value={tipo}
            onChange={(e) => setTipo(e.target.value as TipoEmergencia)}
            className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
          >
            {tiposEmergencia.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </div>

        <p className="text-xs text-slate-400">
          📍 A sua localização será enviada automaticamente (simulada)
        </p>

        <button
          onClick={enviarSos}
          disabled={enviando}
          className="btn-emergencia disabled:opacity-50"
        >
          {enviando ? 'A ENVIAR...' : '🆘 PRECISO DE AJUDA'}
        </button>

        {enviado && (
          <div className="rounded-lg bg-green-100 p-3 text-center text-sm font-semibold text-green-800">
            ✅ SOS enviado com sucesso! Equipes foram notificadas.
          </div>
        )}
      </div>

      <div>
        <h3 className="mb-2 text-sm font-semibold">
          Pedidos SOS ({sosList.length})
        </h3>
        <div className="space-y-2">
          {sosList.map((sos) => (
            <div
              key={sos.id}
              className={`card border-l-4 ${
                sos.status === 'Pendente'
                  ? 'border-red-500'
                  : sos.status === 'EmAtendimento'
                    ? 'border-yellow-500'
                    : 'border-green-500'
              }`}
            >
              <div className="flex justify-between">
                <p className="font-semibold">{sos.nomeUtilizador}</p>
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                    sos.status === 'Pendente'
                      ? 'bg-red-100 text-red-700'
                      : sos.status === 'EmAtendimento'
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-green-100 text-green-700'
                  }`}
                >
                  {formatarStatusSos(sos.status)}
                </span>
              </div>
              <p className="text-sm text-slate-600">
                {formatarTipoEmergencia(sos.tipoEmergencia)}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                📍 {sos.latitude.toFixed(4)}, {sos.longitude.toFixed(4)} —{' '}
                {formatarData(sos.data)}
              </p>
            </div>
          ))}
          {sosList.length === 0 && (
            <p className="text-sm text-slate-400">Nenhum pedido SOS registado.</p>
          )}
        </div>
      </div>
    </div>
  );
}
