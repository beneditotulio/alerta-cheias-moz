# Alerta Cheias Moçambique

Sistema de Alerta Precoce de Cheias para Moçambique — MVP para Hackathon.

## Requisitos

- [.NET 9 SDK](https://dotnet.microsoft.com/download)
- [Node.js 18+](https://nodejs.org/)

## Execução Rápida

### 1. Backend (Terminal 1)

```bash
cd backend/AlertaCheiasMoz.Api
dotnet run
```

API disponível em: `http://localhost:5000`

### 2. Frontend (Terminal 2)

```bash
cd frontend
npm install
npm run dev
```

App disponível em: `http://localhost:5173`

## Demonstração ao Vivo

1. Abra `http://localhost:5173`
2. Vá para **Modo Demonstração** (aba Demo)
3. Clique em **INICIAR SIMULAÇÃO DE CHEIA**
4. Em ~30 segundos verá:
   - Níveis de água a subir
   - Alertas Verde → Vermelho
   - SMS simulados
   - Pedidos SOS automáticos
   - Mapa e painel em tempo real

## Funcionalidades

| Módulo | Descrição |
|--------|-----------|
| Painel | Cards, gráficos e resumo em tempo real |
| Mapa | Sensores, abrigos, zonas de risco (Leaflet) |
| Sensores | Monitorização dos rios de Moçambique |
| Alertas | Histórico com níveis de risco |
| SOS | Botão de emergência "PRECISO DE AJUDA" |
| Abrigos | Locais seguros para evacuação |
| Ocorrências | Reportes da população |
| Modo Demo | Simulação completa de enchente |

## Stack Tecnológica

**Frontend:** React, Vite, TypeScript, TailwindCSS, Leaflet, Chart.js, SignalR

**Backend:** ASP.NET Core 9 Minimal API, SignalR, In-Memory Storage

## Arquitectura

- Sem base de dados — todos os dados em memória
- `SimulationBackgroundService` — simula leituras a cada 5 segundos
- SignalR Hub — actualizações em tempo real
- Modo Demonstração — acelera a simulação para apresentações

## Escala de Alertas

| Nível | Faixa | Cor |
|-------|-------|-----|
| Verde | 0–50 cm | Seguro |
| Amarelo | 51–70 cm | Atenção |
| Laranja | 71–90 cm | Perigo |
| Vermelho | >90 cm | Crítico |

## Repositório

https://github.com/beneditotulio/alerta-cheias-moz.git
