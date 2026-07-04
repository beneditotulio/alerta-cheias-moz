interface Props {
  titulo: string;
  valor: number | string;
  icone: string;
  cor?: string;
  subtitulo?: string;
}

export default function StatCard({
  titulo,
  valor,
  icone,
  cor = 'border-blue-500',
  subtitulo,
}: Props) {
  return (
    <div className={`card border-l-4 ${cor}`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            {titulo}
          </p>
          <p className="mt-1 text-2xl font-bold text-slate-900">{valor}</p>
          {subtitulo && (
            <p className="mt-0.5 text-xs text-slate-400">{subtitulo}</p>
          )}
        </div>
        <span className="text-2xl">{icone}</span>
      </div>
    </div>
  );
}
