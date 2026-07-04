import { useAppData } from '../context/SignalRContext';
import StatCard from '../components/StatCard';
import AlertaCard from '../components/AlertaCard';
import GraficoNiveis from '../components/GraficoNiveis';
import MapaMozambique from '../components/MapaMozambique';
import { formatarData } from '../utils/helpers';

export default function DashboardPage() {
  const { resumo, sensores, alertas, sosList, smsList } = useAppData();

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-bold text-slate-900">Painel de Controlo</h2>
        <p className="text-sm text-slate-500">
          Monitorização em tempo real das cheias em Moçambique
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        <StatCard
          titulo="Sensores"
          valor={resumo?.sensoresAtivos ?? sensores.length}
          icone="📡"
          cor="border-blue-500"
          subtitulo={`de ${resumo?.totalSensores ?? sensores.length} total`}
        />
        <StatCard
          titulo="Alertas"
          valor={resumo?.totalAlertas ?? alertas.length}
          icone="⚠️"
          cor="border-orange-500"
          subtitulo={`${resumo?.alertasVermelhos ?? 0} críticos`}
        />
        <StatCard
          titulo="SOS Pendentes"
          valor={resumo?.sosPendentes ?? sosList.filter((s) => s.status === 'Pendente').length}
          icone="🆘"
          cor="border-red-500"
          subtitulo={`${resumo?.totalSos ?? sosList.length} total`}
        />
        <StatCard
          titulo="Abrigos Livres"
          valor={resumo?.capacidadeDisponivel ?? '—'}
          icone="🏠"
          cor="border-green-500"
          subtitulo={`${resumo?.totalAbrigos ?? 0} abrigos`}
        />
      </div>

      <GraficoNiveis sensores={sensores} />

      <div className="card p-0 overflow-hidden">
        <div className="border-b border-slate-100 px-4 py-3">
          <h3 className="text-sm font-semibold">Mapa de Situação</h3>
        </div>
        <MapaMozambique sensores={sensores} height="280px" />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <h3 className="mb-2 text-sm font-semibold text-slate-700">
            Alertas Recentes
          </h3>
          <div className="space-y-2">
            {alertas.slice(0, 5).map((a) => (
              <AlertaCard key={a.id} alerta={a} />
            ))}
            {alertas.length === 0 && (
              <p className="text-sm text-slate-400">Nenhum alerta registado.</p>
            )}
          </div>
        </div>

        <div>
          <h3 className="mb-2 text-sm font-semibold text-slate-700">
            SMS Simulados
          </h3>
          <div className="space-y-2">
            {smsList.slice(0, 5).map((sms) => (
              <div key={sms.id} className="card border-l-4 border-blue-400">
                <div className="flex justify-between text-xs text-slate-500">
                  <span>{sms.numero}</span>
                  <span className="font-semibold text-green-600">{sms.status}</span>
                </div>
                <p className="mt-1 text-sm">{sms.mensagem}</p>
                <p className="mt-1 text-xs text-slate-400">{formatarData(sms.data)}</p>
              </div>
            ))}
            {smsList.length === 0 && (
              <p className="text-sm text-slate-400">Nenhum SMS enviado ainda.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
