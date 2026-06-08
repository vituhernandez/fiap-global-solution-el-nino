import React from 'react'
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend } from 'chart.js'
import { Line } from 'react-chartjs-2'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend)

const labels = Array.from({length:24}).map((_,i)=>`M${i+1}`)

const data = {
  labels,
  datasets: [
    {
      label: 'Temperatura Oceânica (°C)',
      data: labels.map((_,i)=> 27 + Math.sin(i/3) + Math.random()),
      borderColor: '#FACC15',
      backgroundColor: 'rgba(250,204,21,0.1)',
      tension: 0.3
    },
    {
      label: 'Índice El Niño',
      data: labels.map((_,i)=> 0.5 + Math.cos(i/4)/2 + Math.random()/4),
      borderColor: '#1E40AF',
      backgroundColor: 'rgba(30,64,175,0.08)',
      tension: 0.3
    },
    {
      label: 'Precipitação Global (mm)',
      data: labels.map((_,i)=> 100 + Math.cos(i/2)*20 + Math.random()*10),
      borderColor: '#22C55E',
      backgroundColor: 'rgba(34,197,94,0.08)',
      tension: 0.3
    }
  ]
}

export default function GlobalLineChart(){
  return (
    <div className="w-full">
      <Line data={data} />
    </div>
  )
}
