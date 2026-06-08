import React from 'react'
import dynamic from 'next/dynamic'
import GlobalStats from '../components/dashboard/GlobalStats'
import GlobalLineChart from '../components/charts/GlobalLineChart'
import MapWorld from '../components/maps/MapWorld'

export default function Page(){
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <section className="grid gap-6">
        <div className="flex items-start justify-between gap-6">
          <div>
            <h1 className="text-4xl font-extrabold">Monitoramento Global do Super El Niño</h1>
            <p className="mt-2 text-slate-300">Previsão, monitoramento e mitigação de impactos climáticos utilizando inteligência artificial e dados espaciais.</p>
            <div className="mt-4 flex gap-3">
              <a href="#map" className="px-4 py-2 bg-sentinel-green rounded-md text-dark-blue font-semibold">Ver Mapa Global</a>
              <button className="px-4 py-2 bg-space-blue rounded-md">Gerar Relatório</button>
            </div>
          </div>
          <div className="w-96 card">
            <h3 className="text-lg font-semibold">Resumo</h3>
            <p className="mt-2 text-slate-300">Visão geral de riscos e alertas ativos.</p>
          </div>
        </div>

        <GlobalStats />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 card">
            <h2 className="text-xl font-semibold mb-2">Mapa Mundi Interativo</h2>
            <div id="map" className="h-96">
              <MapWorld />
            </div>
          </div>
          <div className="card">
            <h2 className="text-xl font-semibold mb-2">Gráfico Global</h2>
            <GlobalLineChart />
          </div>
        </div>
      </section>
    </div>
  )
}
