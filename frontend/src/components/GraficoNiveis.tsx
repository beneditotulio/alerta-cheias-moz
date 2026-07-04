import { useEffect, useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import type { Sensor } from '../types';
import { api } from '../services/api';
import { CORES_ALERTA_HEX } from '../utils/helpers';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface Props {
  sensores: Sensor[];
}

export default function GraficoNiveis({ sensores }: Props) {
  const [dados, setDados] = useState<Record<string, number[]>>({});

  useEffect(() => {
    if (sensores.length === 0) return;

    const carregar = async () => {
      const resultados: Record<string, number[]> = {};
      await Promise.all(
        sensores.slice(0, 4).map(async (s) => {
          try {
            const leituras = await api.getLeiturasSensor(s.id, 10);
            resultados[s.nome] = leituras.map((l) => l.nivelAguaCm);
          } catch {
            resultados[s.nome] = [s.nivelAguaCm];
          }
        })
      );
      setDados(resultados);
    };

    carregar();
    const interval = setInterval(carregar, 10000);
    return () => clearInterval(interval);
  }, [sensores]);

  const maxLen = Math.max(...Object.values(dados).map((d) => d.length), 1);
  const labels = Array.from({ length: maxLen }, (_, i) => `T-${maxLen - i}`);

  const cores = ['#3b82f6', '#22c55e', '#f97316', '#ef4444'];

  const chartData = {
    labels,
    datasets: Object.entries(dados).map(([nome, valores], i) => ({
      label: nome.split(' - ')[1] ?? nome,
      data: valores,
      borderColor: cores[i % cores.length],
      backgroundColor: `${cores[i % cores.length]}20`,
      fill: true,
      tension: 0.4,
    })),
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom' as const, labels: { boxWidth: 12, font: { size: 10 } } },
      title: { display: false },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: { display: true, text: 'Nível (cm)' },
        grid: { color: '#f1f5f9' },
      },
      x: { grid: { display: false } },
    },
    animation: { duration: 500 },
  };

  const linhasReferencia = [50, 70, 90];

  return (
    <div className="card">
      <h3 className="mb-3 text-sm font-semibold text-slate-700">
        Níveis de Água — Últimas Leituras
      </h3>
      <div className="relative h-56">
        <Line data={chartData} options={options} />
      </div>
      <div className="mt-2 flex flex-wrap gap-2 text-[10px]">
        {linhasReferencia.map((n, i) => (
          <span
            key={n}
            className="rounded px-1.5 py-0.5 font-medium text-white"
            style={{ background: [CORES_ALERTA_HEX.Verde, CORES_ALERTA_HEX.Amarelo, CORES_ALERTA_HEX.Laranja][i] }}
          >
            {n}cm
          </span>
        ))}
        <span className="rounded bg-red-500 px-1.5 py-0.5 font-medium text-white">
          &gt;90cm Crítico
        </span>
      </div>
    </div>
  );
}
