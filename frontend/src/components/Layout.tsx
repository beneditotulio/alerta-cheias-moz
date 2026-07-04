import { NavLink } from 'react-router-dom';
import { useAppData } from '../context/SignalRContext';

const links = [
  { to: '/', label: 'Painel', icon: '📊' },
  { to: '/mapa', label: 'Mapa', icon: '🗺️' },
  { to: '/sensores', label: 'Sensores', icon: '📡' },
  { to: '/alertas', label: 'Alertas', icon: '⚠️' },
  { to: '/sos', label: 'SOS', icon: '🆘' },
  { to: '/abrigos', label: 'Abrigos', icon: '🏠' },
  { to: '/ocorrencias', label: 'Ocorrências', icon: '📋' },
  { to: '/demonstracao', label: 'Demonstração', icon: '🎬' },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const { conectado, resumo, demoStatus } = useAppData();

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white shadow-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div>
            <h1 className="text-lg font-bold text-blue-900">
              Alerta Cheias Moçambique
            </h1>
            <p className="text-xs text-slate-500">
              Sistema de Alerta Precoce de Cheias
            </p>
          </div>
          <div className="flex items-center gap-2">
            {demoStatus.ativo && (
              <span className="animate-pulse-alerta rounded-full bg-red-100 px-2 py-1 text-xs font-bold text-red-700">
                DEMO ATIVA
              </span>
            )}
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium ${
                conectado
                  ? 'bg-green-100 text-green-700'
                  : 'bg-red-100 text-red-700'
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  conectado ? 'bg-green-500' : 'bg-red-500'
                }`}
              />
              {conectado ? 'Tempo Real' : 'Desligado'}
            </span>
          </div>
        </div>
        {resumo && resumo.alertasVermelhos > 0 && (
          <div className="bg-red-600 px-4 py-2 text-center text-sm font-semibold text-white">
            ⚠️ {resumo.alertasVermelhos} ALERTA(S) VERMELHO(S) ATIVO(S) — EVACUAR ZONAS DE RISCO
          </div>
        )}
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-4 pb-24">
        {children}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-slate-200 bg-white shadow-lg">
        <div className="mx-auto flex max-w-6xl overflow-x-auto">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `flex min-w-[72px] flex-col items-center px-2 py-2 text-[10px] font-medium transition ${
                  isActive
                    ? 'text-blue-700 bg-blue-50'
                    : 'text-slate-500 hover:text-slate-700'
                }`
              }
            >
              <span className="text-lg">{link.icon}</span>
              {link.label}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}
