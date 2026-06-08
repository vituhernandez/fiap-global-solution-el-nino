import React from 'react'
import mockData from '../../data/mockData'
import AIClimateEngine from '../../services/AIClimateEngine'

export default function AlertasPage(){
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-4">Alertas</h1>
      <div className="grid gap-4">
        {mockData.alerts.map(a=> (
          <div key={a.id} className="card">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-alert-yellow-600 text-slate-300 font-bold">{a.title}</div>
                <div className="font-semibold">{a.region}</div>
                <div className="text-slate-300 mt-2">{a.message}</div>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold">{Math.round(a.risk*100)}%</div>
                <div className="text-sm text-slate-400">Risco estimado</div>
              </div>
            </div>
            <div className="mt-3">
              <strong>Recomendações:</strong>
              <ul className="list-disc ml-5 mt-2 text-slate-300">
                {AIClimateEngine.generateRecommendations({ probability: a.risk, temperature: 30, precipitation: 10 }).map(r=> (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
