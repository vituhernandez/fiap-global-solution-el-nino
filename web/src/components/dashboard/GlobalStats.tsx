import React from 'react'

const stats = [
  { label: 'Regiões em risco', value: '156' },
  { label: 'Alertas ativos', value: '48' },
  { label: 'Países monitorados', value: '112' },
  { label: 'Precisão IA', value: '94%' },
]

export default function GlobalStats(){
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {stats.map(s => (
        <div key={s.label} className="card">
          <div className="text-sm text-slate-300">{s.label}</div>
          <div className="mt-2 text-2xl font-bold">{s.value}</div>
        </div>
      ))}
    </div>
  )
}
