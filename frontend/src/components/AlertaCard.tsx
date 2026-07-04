import type { Alerta } from '../types';
import { formatarData } from '../utils/helpers';
import NivelBadge from './NivelBadge';

interface Props {
  alerta: Alerta;
}

export default function AlertaCard({ alerta }: Props) {
  return (
    <div
      className={`card border-l-4 ${
        alerta.nivel === 'Vermelho'
          ? 'border-red-500 bg-red-50'
          : alerta.nivel === 'Laranja'
            ? 'border-orange-500'
            : alerta.nivel === 'Amarelo'
              ? 'border-yellow-500'
              : 'border-green-500'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1">
          <p className="text-sm font-medium text-slate-800">{alerta.mensagem}</p>
          {alerta.rio && (
            <p className="mt-1 text-xs text-slate-500">Rio: {alerta.rio}</p>
          )}
          <p className="mt-1 text-xs text-slate-400">{formatarData(alerta.data)}</p>
        </div>
        <NivelBadge nivel={alerta.nivel} />
      </div>
    </div>
  );
}
