import './globals.css'
import React from 'react'

export const metadata = {
  title: 'Climate Sentinel AI',
  description: 'Monitoramento e previsão dos impactos do Super El Niño',
}

export default function RootLayout({ children }: { children: React.ReactNode }){
  return (
    <html lang="pt-BR">
      <body>
        <div className="min-h-screen flex flex-col">
          <header className="w-full border-b border-slate-800/40">
            <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="text-2xl font-bold text-space-blue">Climate Sentinel AI</div>
                <nav className="hidden md:flex gap-4 text-sm text-slate-300">
                  <a href="/" className="hover:text-white">Dashboard</a>
                  <a href="/monitoramento" className="hover:text-white">Monitoramento</a>
                  <a href="/alertas" className="hover:text-white">Alertas</a>
                  <a href="/simulacao" className="hover:text-white">Simulação</a>
                </nav>
              </div>
              <div className="flex items-center gap-3">
                <button className="bg-space-blue hover:bg-indigo-600 text-white px-4 py-2 rounded-md">Análise IA</button>
              </div>
            </div>
          </header>
          <main className="flex-1">
            {children}
          </main>
          <footer className="w-full border-t border-slate-800/40 py-4">
            <div className="max-w-7xl mx-auto px-4 text-sm text-slate-400">© Climate Sentinel AI — Dados simulados para demonstração</div>
          </footer>
        </div>
      </body>
    </html>
  )
}
