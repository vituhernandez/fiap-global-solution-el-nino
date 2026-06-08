import React, { useState } from 'react'
import mockData from '../../data/mockData'
import dynamic from 'next/dynamic'

export default function MonitoramentoPage(){
  const [filter, setFilter] = useState('')
  const rows = mockData.events.filter(e=> e.country.toLowerCase().includes(filter.toLowerCase()))

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-4">Monitoramento</h1>
      <div className="mb-4 flex gap-2">
        <input value={filter} onChange={e=>setFilter(e.target.value)} placeholder="Filtrar por país" className="px-3 py-2 rounded bg-slate-800/50" />
      </div>

      <div className="card">
        <table className="w-full text-left">
          <thead>
            <tr className="text-slate-300 text-sm">
              <th className="py-2">País</th>
              <th>Evento</th>
              <th>Nível</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(r=> (
              <tr key={r.country} className="border-t border-slate-800/40">
                <td className="py-2">{r.country}</td>
                <td>{r.event}</td>
                <td>{r.level}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  )
}
