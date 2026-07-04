import { useAppData } from '../context/SignalRContext';
import MapaMozambique from '../components/MapaMozambique';
import { useEffect, useState } from 'react';
import { api } from '../services/api';
import type { Abrigo } from '../types';

export default function MapaPage() {
  const { sensores, sosList } = useAppData();
  const [abrigos, setAbrigos] = useState<Abrigo[]>([]);

  useEffect(() => {
    api.getAbrigos().then(setAbrigos).catch(() => {});
  }, []);

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-bold">Mapa de Moçambique</h2>
        <p className="text-sm text-slate-500">
          Sensores, abrigos, zonas de risco e pedidos SOS
        </p>
      </div>

      <MapaMozambique
        sensores={sensores}
        abrigos={abrigos}
        sosList={sosList}
        height="calc(100vh - 220px)"
      />

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <div className="card text-center">
          <span className="text-lg">📡</span>
          <p className="text-xs text-slate-500">Sensores</p>
          <p className="font-bold">{sensores.length}</p>
        </div>
        <div className="card text-center">
          <span className="text-lg">🏠</span>
          <p className="text-xs text-slate-500">Abrigos</p>
          <p className="font-bold">{abrigos.length}</p>
        </div>
        <div className="card text-center">
          <span className="text-lg">🔴</span>
          <p className="text-xs text-slate-500">Zonas Críticas</p>
          <p className="font-bold">
            {sensores.filter((s) => s.nivelRisco === 'Vermelho').length}
          </p>
        </div>
        <div className="card text-center">
          <span className="text-lg">🆘</span>
          <p className="text-xs text-slate-500">SOS Ativos</p>
          <p className="font-bold">
            {sosList.filter((s) => s.status === 'Pendente').length}
          </p>
        </div>
      </div>

      <div className="card">
        <h3 className="mb-2 text-sm font-semibold">Legenda</h3>
        <div className="flex flex-wrap gap-3 text-xs">
          <span>📡 Sensores de água</span>
          <span>🏠 Abrigos seguros</span>
          <span>🆘 Pedidos SOS</span>
          <span className="text-red-600">⭕ Zona de risco crítico</span>
          <span className="text-orange-600">⭕ Zona de perigo</span>
        </div>
      </div>
    </div>
  );
}
