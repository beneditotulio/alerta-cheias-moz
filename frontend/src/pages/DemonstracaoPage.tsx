import { useState } from 'react';
import { useAppData } from '../context/SignalRContext';
import { api } from '../services/api';
import MapaMozambique from '../components/MapaMozambique';
import AlertaCard from '../components/AlertaCard';
import { formatarData } from '../utils/helpers';

export default function DemonstracaoPage() {
  const { demoStatus, setDemoStatus, sensores, alertas, sosList, smsList, resumo } =
    useAppData();
  const [carregando, setCarregando] = useState(false);

  const iniciar = async () => {
    setCarregando(true);
    try {
      await api.iniciarDemonstracao();
      setDemoStatus({ ativo: true, fator: 2.5 });
    } catch {
      alert('Erro ao iniciar demonstração. Verifique o servidor.');
    } finally {
      setCarregando(false);
    }
  };

  const parar = async () => {
    setCarregando(true);
    try {
      await api.pararDemonstracao();
      setDemoStatus({ ativo: false, fator: 1 });
    } catch {
      alert('Erro ao parar demonstração.');
    } finally {
      setCarregando(false);
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-bold">Modo Demonstração</h2>
        <p className="text-sm text-slate-500">
          Simulação completa de enchente para apresentação
        </p>
      </div>

      <div
        className={`card border-2 ${
          demoStatus.ativo ? 'border-red-500 bg-red-50' : 'border-slate-200'
        }`}
      >
        <div className="text-center">
          {demoStatus.ativo ? (
            <>
              <div className="animate-pulse-alerta text-4xl">🌊</div>
              <h3 className="mt-2 text-lg font-bold text-red-700">
                SIMULAÇÃO DE CHEIA EM CURSO
              </h3>
              <p className="mt-1 text-sm text-red-600">
                Níveis de água a subir rapidamente. Alertas e SOS a serem gerados.
              </p>
              <button
                onClick={parar}
                disabled={carregando}
                className="mt-4 w-full rounded-xl bg-slate-700 py-4 text-lg font-bold text-white hover:bg-slate-800 disabled:opacity-50"
              >
                {carregando ? 'A parar...' : '⏹ PARAR SIMULAÇÃO'}
              </button>
            </>
          ) : (
            <>
              <div className="text-4xl">🎬</div>
              <h3 className="mt-2 text-lg font-bold text-slate-800">
                Pronto para Demonstração
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Inicie a simulação para ver alertas, SMS e SOS em tempo real.
                A enchente completa demora menos de 30 segundos.
              </p>
              <button
                onClick={iniciar}
                disabled={carregando}
                className="mt-4 w-full rounded-xl bg-red-600 py-5 text-xl font-bold text-white shadow-lg hover:bg-red-700 disabled:opacity-50"
              >
                {carregando ? 'A iniciar...' : '🌊 INICIAR SIMULAÇÃO DE CHEIA'}
              </button>
            </>
          )}
        </div>
      </div>

      {demoStatus.ativo && (
        <>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            <div className="card bg-red-50 text-center">
              <p className="text-2xl font-bold text-red-700">
                {sensores.filter((s) => s.nivelRisco === 'Vermelho').length}
              </p>
              <p className="text-[10px] font-medium text-red-600">CRÍTICOS</p>
            </div>
            <div className="card bg-orange-50 text-center">
              <p className="text-2xl font-bold text-orange-700">
                {sensores.filter((s) => s.nivelRisco === 'Laranja').length}
              </p>
              <p className="text-[10px] font-medium text-orange-600">PERIGO</p>
            </div>
            <div className="card bg-yellow-50 text-center">
              <p className="text-2xl font-bold text-yellow-700">
                {resumo?.totalAlertas ?? alertas.length}
              </p>
              <p className="text-[10px] font-medium text-yellow-600">ALERTAS</p>
            </div>
            <div className="card bg-blue-50 text-center">
              <p className="text-2xl font-bold text-blue-700">
                {sosList.filter((s) => s.status === 'Pendente').length}
              </p>
              <p className="text-[10px] font-medium text-blue-600">SOS</p>
            </div>
          </div>

          <MapaMozambique sensores={sensores} sosList={sosList} height="250px" />

          <div>
            <h3 className="mb-2 text-sm font-semibold">Alertas em Tempo Real</h3>
            <div className="max-h-48 space-y-2 overflow-y-auto">
              {alertas.slice(0, 8).map((a) => (
                <AlertaCard key={a.id} alerta={a} />
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-2 text-sm font-semibold">SMS Simulados</h3>
            <div className="max-h-36 space-y-2 overflow-y-auto">
              {smsList.slice(0, 5).map((sms) => (
                <div key={sms.id} className="card text-xs">
                  <div className="flex justify-between">
                    <span className="font-medium">{sms.numero}</span>
                    <span className="text-green-600">{sms.status}</span>
                  </div>
                  <p className="mt-1">{sms.mensagem}</p>
                  <p className="text-slate-400">{formatarData(sms.data)}</p>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      <div className="card bg-slate-50 text-xs text-slate-600">
        <h3 className="mb-2 font-semibold text-slate-800">
          Roteiro de Demonstração (30 seg)
        </h3>
        <ol className="list-inside list-decimal space-y-1">
          <li>Clique em &quot;INICIAR SIMULAÇÃO DE CHEIA&quot;</li>
          <li>Observe os sensores a subir no Painel e no Mapa</li>
          <li>Alertas escalam de Verde → Vermelho automaticamente</li>
          <li>SMS simulados aparecem em tempo real</li>
          <li>Pedidos SOS são gerados automaticamente</li>
          <li>Mostre o botão &quot;PRECISO DE AJUDA&quot; na página SOS</li>
        </ol>
      </div>
    </div>
  );
}
