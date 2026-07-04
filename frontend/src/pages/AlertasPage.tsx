import { useAppData } from '../context/SignalRContext';
import AlertaCard from '../components/AlertaCard';

export default function AlertasPage() {
  const { alertas } = useAppData();

  const contagem = {
    Verde: alertas.filter((a) => a.nivel === 'Verde').length,
    Amarelo: alertas.filter((a) => a.nivel === 'Amarelo').length,
    Laranja: alertas.filter((a) => a.nivel === 'Laranja').length,
    Vermelho: alertas.filter((a) => a.nivel === 'Vermelho').length,
  };

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-bold">Alertas</h2>
        <p className="text-sm text-slate-500">Histórico de alertas de cheias</p>
      </div>

      <div className="grid grid-cols-4 gap-2">
        {(['Verde', 'Amarelo', 'Laranja', 'Vermelho'] as const).map((nivel) => (
          <div
            key={nivel}
            className={`card text-center ${
              nivel === 'Verde'
                ? 'bg-green-50'
                : nivel === 'Amarelo'
                  ? 'bg-yellow-50'
                  : nivel === 'Laranja'
                    ? 'bg-orange-50'
                    : 'bg-red-50'
            }`}
          >
            <p className="text-2xl font-bold">{contagem[nivel]}</p>
            <p className="text-[10px] font-medium uppercase">{nivel}</p>
          </div>
        ))}
      </div>

      <div className="space-y-2">
        {alertas.map((alerta) => (
          <AlertaCard key={alerta.id} alerta={alerta} />
        ))}
        {alertas.length === 0 && (
          <p className="py-8 text-center text-slate-400">
            Nenhum alerta registado. O sistema monitoriza automaticamente.
          </p>
        )}
      </div>
    </div>
  );
}
