import { useEffect, useState } from 'react';
import { api } from '../services/api';
import type { Abrigo } from '../types';

export default function AbrigosPage() {
  const [abrigos, setAbrigos] = useState<Abrigo[]>([]);

  useEffect(() => {
    api.getAbrigos().then(setAbrigos).catch(() => {});
  }, []);

  const totalCapacidade = abrigos.reduce((s, a) => s + a.capacidade, 0);
  const totalDisponivel = abrigos.reduce(
    (s, a) => s + (a.capacidade - a.ocupacao),
    0
  );

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-bold">Abrigos Seguros</h2>
        <p className="text-sm text-slate-500">
          Locais seguros para evacuação durante cheias
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="card border-l-4 border-blue-500 text-center">
          <p className="text-2xl font-bold">{abrigos.length}</p>
          <p className="text-xs text-slate-500">Abrigos Disponíveis</p>
        </div>
        <div className="card border-l-4 border-green-500 text-center">
          <p className="text-2xl font-bold">{totalDisponivel}</p>
          <p className="text-xs text-slate-500">Vagas Livres</p>
        </div>
      </div>

      <div className="space-y-3">
        {abrigos.map((abrigo) => {
          const disponivel = abrigo.capacidade - abrigo.ocupacao;
          const percentagem = (abrigo.ocupacao / abrigo.capacidade) * 100;

          return (
            <div key={abrigo.id} className="card">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold">{abrigo.nome}</h3>
                  <p className="text-xs text-slate-400">
                    📍 {abrigo.latitude.toFixed(4)}, {abrigo.longitude.toFixed(4)}
                  </p>
                </div>
                <span
                  className={`rounded-full px-2 py-1 text-xs font-bold ${
                    disponivel > 100
                      ? 'bg-green-100 text-green-700'
                      : disponivel > 0
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-red-100 text-red-700'
                  }`}
                >
                  {disponivel} vagas
                </span>
              </div>
              <div className="mt-3">
                <div className="flex justify-between text-xs text-slate-500">
                  <span>Ocupação: {abrigo.ocupacao}/{abrigo.capacidade}</span>
                  <span>{percentagem.toFixed(0)}%</span>
                </div>
                <div className="mt-1 h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${
                      percentagem > 80
                        ? 'bg-red-500'
                        : percentagem > 50
                          ? 'bg-yellow-500'
                          : 'bg-green-500'
                    }`}
                    style={{ width: `${percentagem}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="card bg-blue-50 text-sm text-blue-800">
        <p>
          <strong>Capacidade total:</strong> {totalCapacidade} pessoas em{' '}
          {abrigos.length} abrigos.
        </p>
      </div>
    </div>
  );
}
