"use client"

import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import { useEffect } from "react";
import styles from './mapa.module.css'


const pinVermelho = new L.Icon({
  iconUrl: "/assets/pin.png",
  iconSize: [35, 35],
  iconAnchor: [17, 35],
  popupAnchor: [0, -35],
});


const locais = [
  {
    id: 1,
    nome: "Matriz - Rio de Janeiro",
    lat: -22.83893,
    lng: -43.27987,
  },
  {
    id: 2,
    nome: "Filial São Paulo",
    lat: -23.56962,
    lng: -46.64534,
  },
  {
    id: 3,
    nome: "Filial Duque de Caxias",
    lat: -22.68626,
    lng: -43.26941,
  },
];


const center: [number, number] = [-22.83893, -43.27987];


function AjustarBounds({ locais }: { locais: { lat: number; lng: number }[] }) {
  const map = useMap();

  useEffect(() => {
    const bounds = L.latLngBounds(locais.map((l) => [l.lat, l.lng]));
    map.fitBounds(bounds, { padding: [40, 40] });
  }, [locais, map]);

  return null;
}


function CorrigirTamanho() {
  const map = useMap();

  useEffect(() => {
    const resizeMap = () => map.invalidateSize();

    resizeMap();

   
    window.addEventListener("resize", resizeMap);
    return () => window.removeEventListener("resize", resizeMap);
  }, [map]);

  return null;
}

export default function MapaContato() {
  return (
    <MapContainer
      center={center}
      zoom={10}
      className={styles.mapaContainer}
      scrollWheelZoom={false}
    >
      <CorrigirTamanho />
      <AjustarBounds locais={locais} />

      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {locais.map((local) => (
        <Marker
          key={local.id}
          position={[local.lat, local.lng]}
          icon={pinVermelho}
        >
          <Popup>{local.nome}</Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}