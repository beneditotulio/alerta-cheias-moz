import { useAppData } from '../context/SignalRContext';
import NivelBadge from '../components/NivelBadge';

export default function SensoresPage() {
  const { sensores } = useAppData();

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-bold">Sensores de Água</h2>
        <p className="text-sm text-slate-500">
          Monitorização dos rios de Moçambique em tempo real
        </p>
      </div>

      <div className="space-y-3">
        {sensores.map((sensor) => (
          <div
            key={sensor.id}
            className={`card border-l-4 ${
              sensor.nivelRisco === 'Vermelho'
                ? 'border-red-500 animate-pulse-alerta'
                : sensor.nivelRisco === 'Laranja'
                  ? 'border-orange-500'
                  : sensor.nivelRisco === 'Amarelo'
                    ? 'border-yellow-500'
                    : 'border-green-500'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-semibold text-slate-800">{sensor.nome}</h3>
                <p className="text-sm text-slate-500">{sensor.rio}</p>
                <p className="mt-1 text-xs text-slate-400">
                  📍 {sensor.latitude.toFixed(4)}, {sensor.longitude.toFixed(4)}
                </p>
              </div>
              <NivelBadge nivel={sensor.nivelRisco} />
            </div>
            <div className="mt-3 flex items-end justify-between">
              <div>
                <p className="text-3xl font-bold text-slate-900">
                  {sensor.nivelAguaCm.toFixed(0)}
                  <span className="text-base font-normal text-slate-500"> cm</span>
                </p>
                <p className="text-xs text-slate-400">Nível atual da água</p>
              </div>
              <span
                className={`rounded-full px-2 py-1 text-xs font-medium ${
                  sensor.estado === 'Ativo'
                    ? 'bg-green-100 text-green-700'
                    : 'bg-slate-100 text-slate-500'
                }`}
              >
                {sensor.estado}
              </span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  sensor.nivelRisco === 'Vermelho'
                    ? 'bg-red-500'
                    : sensor.nivelRisco === 'Laranja'
                      ? 'bg-orange-500'
                      : sensor.nivelRisco === 'Amarelo'
                        ? 'bg-yellow-500'
                        : 'bg-green-500'
                }`}
                style={{ width: `${Math.min(sensor.nivelAguaCm, 100)}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="card bg-blue-50">
        <h3 className="text-sm font-semibold text-blue-900">Escala de Risco</h3>
        <div className="mt-2 space-y-1 text-xs text-blue-800">
          <p>🟢 0–50 cm — Verde (Seguro)</p>
          <p>🟡 51–70 cm — Amarelo (Atenção)</p>
          <p>🟠 71–90 cm — Laranja (Perigo)</p>
          <p>🔴 &gt;90 cm — Vermelho (Crítico)</p>
        </div>
      </div>
    </div>
  );
}
