import React, { useState } from 'react'
import mockData from '../../data/mockData'
import AIClimateEngine from '../../services/AIClimateEngine'

export default function SimulacaoPage(){
  const [country, setCountry] = useState('Brasil')
  const [intensity, setIntensity] = useState('Fraco')
  const [result, setResult] = useState<any>(null)

  function handleSimulate(){
    // use simple mapping for demonstration
    const code = mockData.countries.find(c=> c.name === country)?.code ?? 'BR'
    const drought = AIClimateEngine.predictDrought(code)
    const flood = AIClimateEngine.predictFlood(code)
    const loss = AIClimateEngine.predictCropLoss(code)
    setResult({ drought, flood, loss })
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-4">Simulação</h1>
      <div className="card">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div>
            <label className="block text-sm text-slate-300">País</label>
            <select value={country} onChange={e=>setCountry(e.target.value)} className="mt-1 w-full bg-slate-800/40 rounded p-2">
              {mockData.countries.map(c=> <option key={c.code} value={c.name}>{c.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm text-slate-300">Região</label>
            <input placeholder="Região (opcional)" className="mt-1 w-full bg-slate-800/40 rounded p-2" />
          </div>
          <div>
            <label className="block text-sm text-slate-300">Intensidade do El Niño</label>
            <select value={intensity} onChange={e=>setIntensity(e.target.value)} className="mt-1 w-full bg-slate-800/40 rounded p-2">
              <option>Fraco</option>
              <option>Moderado</option>
              <option>Forte</option>
              <option>Super El Niño</option>
            </select>
          </div>
        </div>
        <div className="mt-4">
          <button onClick={handleSimulate} className="px-4 py-2 bg-space-blue rounded">Simular Cenário</button>
        </div>
      </div>

      {result && (
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="card">
            <h3 className="font-semibold">Temperatura prevista</h3>
            <div className="text-2xl">{result.drought.temperature}°C</div>
          </div>
          <div className="card">
            <h3 className="font-semibold">Precipitação prevista</h3>
            <div className="text-2xl">{result.flood.precipitation ?? result.flood.precipitation} mm</div>
          </div>
          <div className="card">
            <h3 className="font-semibold">Probabilidade de seca</h3>
            <div className="text-2xl">{Math.round(result.drought.probability*100)}%</div>
          </div>
        </div>
      )}
    </div>
  )
}
