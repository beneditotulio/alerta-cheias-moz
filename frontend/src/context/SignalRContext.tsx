import { createContext, useContext, useEffect, type ReactNode } from 'react';
import { useSignalR, type SignalRState } from '../hooks/useSignalR';
import { api } from '../services/api';

const SignalRContext = createContext<SignalRState | null>(null);

export function SignalRProvider({ children }: { children: ReactNode }) {
  const signalRState = useSignalR();

  useEffect(() => {
    const carregarDados = async () => {
      try {
        const [sensores, alertas, sos, sms, resumo, demo, ocorrencias] =
          await Promise.all([
            api.getSensores(),
            api.getAlertas(),
            api.getSos(),
            api.getSms(),
            api.getDashboard(),
            api.getDemoStatus(),
            api.getOcorrencias(),
          ]);

        signalRState.setSensores(sensores);
        signalRState.setAlertas(alertas);
        signalRState.setSosList(sos);
        signalRState.setSmsList(sms);
        signalRState.setResumo(resumo);
        signalRState.setDemoStatus(demo);
        signalRState.setOcorrencias(ocorrencias);
      } catch {
        // API pode ainda não estar disponível
      }
    };

    carregarDados();
  }, []);

  return (
    <SignalRContext.Provider value={signalRState}>
      {children}
    </SignalRContext.Provider>
  );
}

export function useAppData() {
  const ctx = useContext(SignalRContext);
  if (!ctx) throw new Error('useAppData deve ser usado dentro de SignalRProvider');
  return ctx;
}
