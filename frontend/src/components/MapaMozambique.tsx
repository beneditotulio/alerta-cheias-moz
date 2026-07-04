import { Fragment, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import L from 'leaflet';
import type { Abrigo, Sensor, SosRequest } from '../types';
import { CORES_ALERTA_HEX, MOOCAMBIQUE_CENTER, MOOCAMBIQUE_ZOOM } from '../utils/helpers';
import NivelBadge from './NivelBadge';

interface Props {
  sensores: Sensor[];
  abrigos?: Abrigo[];
  sosList?: SosRequest[];
  height?: string;
}

function criarIcone(cor: string, emoji: string) {
  return L.divIcon({
    className: 'custom-marker',
    html: `<div style="background:${cor};width:28px;height:28px;border-radius:50%;border:2px solid white;box-shadow:0 2px 6px rgba(0,0,0,0.3);display:flex;align-items:center;justify-content:center;font-size:14px;">${emoji}</div>`,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
  });
}

export default function MapaMozambique({
  sensores,
  abrigos = [],
  sosList = [],
  height = '400px',
}: Props) {
  useEffect(() => {
    delete (L.Icon.Default.prototype as unknown as { _getIconUrl?: unknown })._getIconUrl;
  }, []);

  return (
    <div style={{ height }} className="overflow-hidden rounded-xl border border-slate-200">
      <MapContainer
        center={MOOCAMBIQUE_CENTER}
        zoom={MOOCAMBIQUE_ZOOM}
        scrollWheelZoom
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {sensores.map((sensor) => (
          <Fragment key={sensor.id}>
            <Marker
              position={[sensor.latitude, sensor.longitude]}
              icon={criarIcone(CORES_ALERTA_HEX[sensor.nivelRisco], '📡')}
            >
              <Popup>
                <div className="min-w-[180px]">
                  <p className="font-bold">{sensor.nome}</p>
                  <p className="text-sm">{sensor.rio}</p>
                  <p className="text-sm">
                    Nível: <strong>{sensor.nivelAguaCm.toFixed(0)} cm</strong>
                  </p>
                  <NivelBadge nivel={sensor.nivelRisco} className="mt-1" />
                </div>
              </Popup>
            </Marker>
            {sensor.nivelRisco === 'Vermelho' && (
              <Circle
                center={[sensor.latitude, sensor.longitude]}
                radius={15000}
                pathOptions={{ color: '#ef4444', fillColor: '#ef4444', fillOpacity: 0.15 }}
              />
            )}
            {sensor.nivelRisco === 'Laranja' && (
              <Circle
                center={[sensor.latitude, sensor.longitude]}
                radius={10000}
                pathOptions={{ color: '#f97316', fillColor: '#f97316', fillOpacity: 0.1 }}
              />
            )}
          </Fragment>
        ))}

        {abrigos.map((abrigo) => (
          <Marker
            key={abrigo.id}
            position={[abrigo.latitude, abrigo.longitude]}
            icon={criarIcone('#3b82f6', '🏠')}
          >
            <Popup>
              <div>
                <p className="font-bold">{abrigo.nome}</p>
                <p className="text-sm">
                  Capacidade: {abrigo.capacidade - abrigo.ocupacao} vagas
                </p>
              </div>
            </Popup>
          </Marker>
        ))}

        {sosList
          .filter((s) => s.status === 'Pendente')
          .map((sos) => (
            <Marker
              key={sos.id}
              position={[sos.latitude, sos.longitude]}
              icon={criarIcone('#dc2626', '🆘')}
            >
              <Popup>
                <div>
                  <p className="font-bold text-red-700">SOS — {sos.nomeUtilizador}</p>
                  <p className="text-sm">{sos.tipoEmergencia}</p>
                </div>
              </Popup>
            </Marker>
          ))}
      </MapContainer>
    </div>
  );
}
