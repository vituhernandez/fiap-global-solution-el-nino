import React from 'react'
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import mockData from '../../data/mockData'

function riskColor(level: string){
  switch(level){
    case 'Baixo': return '#22C55E'
    case 'Médio': return '#FACC15'
    case 'Alto': return '#F97316'
    case 'Crítico': return '#EF4444'
    default: return '#94A3B8'
  }
}

export default function MapWorld(){
  return (
    <MapContainer center={[0,0]} zoom={2} className="h-full rounded">
      <TileLayer
        attribution='&copy; OpenStreetMap'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {mockData.countries.map(c=> (
        <CircleMarker key={c.code} center={[c.lat,c.lng]} radius={10} pathOptions={{ color: riskColor(c.risk) }}>
          <Popup>
            <div className="text-sm">
              <strong>{c.name}</strong>
              <div>Nível: {c.risk}</div>
              <div>Temp média: {c.temp}°C</div>
              <div>Precip: {c.precip} mm</div>
              <div>Impacto: {c.impact}</div>
            </div>
          </Popup>
        </CircleMarker>
      ))}
    </MapContainer>
  )
}
