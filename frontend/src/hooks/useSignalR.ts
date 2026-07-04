import { useEffect, useRef, useState } from 'react';
import * as signalR from '@microsoft/signalr';
import type {
  Alerta,
  DashboardResumo,
  DemoStatus,
  LeituraAgua,
  Ocorrencia,
  Sensor,
  SmsMessage,
  SosRequest,
  StatusSos,
} from '../types';

const HUB_URL = '/hubs/alerta';

export function useSignalR() {
  const connectionRef = useRef<signalR.HubConnection | null>(null);
  const [conectado, setConectado] = useState(false);

  const [sensores, setSensores] = useState<Sensor[]>([]);
  const [alertas, setAlertas] = useState<Alerta[]>([]);
  const [sosList, setSosList] = useState<SosRequest[]>([]);
  const [smsList, setSmsList] = useState<SmsMessage[]>([]);
  const [resumo, setResumo] = useState<DashboardResumo | null>(null);
  const [leiturasRecentes, setLeiturasRecentes] = useState<LeituraAgua[]>([]);
  const [demoStatus, setDemoStatus] = useState<DemoStatus>({ ativo: false, fator: 1 });
  const [ocorrencias, setOcorrencias] = useState<Ocorrencia[]>([]);

  useEffect(() => {
    const connection = new signalR.HubConnectionBuilder()
      .withUrl(HUB_URL)
      .withAutomaticReconnect()
      .build();

    connection.on('SensoresAtualizados', (data: Sensor[]) => setSensores(data));
    connection.on('AlertaCriado', (alerta: Alerta) =>
      setAlertas((prev) => [alerta, ...prev].slice(0, 50))
    );
    connection.on('SosCriado', (sos: SosRequest) =>
      setSosList((prev) => [sos, ...prev])
    );
    connection.on('SosAtualizado', (id: string, status: StatusSos) =>
      setSosList((prev) =>
        prev.map((s) => (s.id === id ? { ...s, status } : s))
      )
    );
    connection.on('SmsEnviado', (sms: SmsMessage) =>
      setSmsList((prev) => [sms, ...prev].slice(0, 30))
    );
    connection.on('ResumoAtualizado', (data: DashboardResumo) => setResumo(data));
    connection.on('LeiturasAtualizadas', (data: LeituraAgua[]) =>
      setLeiturasRecentes((prev) => [...prev, ...data].slice(-100))
    );
    connection.on('ModoDemonstracaoAtualizado', (data: DemoStatus) =>
      setDemoStatus(data)
    );
    connection.on('OcorrenciaCriada', (oc: Ocorrencia) =>
      setOcorrencias((prev) => [oc, ...prev])
    );

    connectionRef.current = connection;

    connection
      .start()
      .then(() => setConectado(true))
      .catch(() => setConectado(false));

    return () => {
      connection.stop();
    };
  }, []);

  return {
    conectado,
    sensores,
    setSensores,
    alertas,
    setAlertas,
    sosList,
    setSosList,
    smsList,
    setSmsList,
    resumo,
    setResumo,
    leiturasRecentes,
    demoStatus,
    setDemoStatus,
    ocorrencias,
    setOcorrencias,
  };
}

export type SignalRState = ReturnType<typeof useSignalR>;
