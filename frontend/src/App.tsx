import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { SignalRProvider } from './context/SignalRContext';
import Layout from './components/Layout';
import DashboardPage from './pages/DashboardPage';
import MapaPage from './pages/MapaPage';
import SensoresPage from './pages/SensoresPage';
import AlertasPage from './pages/AlertasPage';
import SosPage from './pages/SosPage';
import AbrigosPage from './pages/AbrigosPage';
import OcorrenciasPage from './pages/OcorrenciasPage';
import DemonstracaoPage from './pages/DemonstracaoPage';

export default function App() {
  return (
    <SignalRProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/mapa" element={<MapaPage />} />
            <Route path="/sensores" element={<SensoresPage />} />
            <Route path="/alertas" element={<AlertasPage />} />
            <Route path="/sos" element={<SosPage />} />
            <Route path="/abrigos" element={<AbrigosPage />} />
            <Route path="/ocorrencias" element={<OcorrenciasPage />} />
            <Route path="/demonstracao" element={<DemonstracaoPage />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </SignalRProvider>
  );
}
