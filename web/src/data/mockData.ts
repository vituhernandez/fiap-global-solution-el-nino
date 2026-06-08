const countries = [
  { code: 'BR', name: 'Brasil', lat: -14.2350, lng: -51.9253, risk: 'Alto', temp: 32.1, precip: 10, impact: 'Seca, agricultura' },
  { code: 'AR', name: 'Argentina', lat: -38.4161, lng: -63.6167, risk: 'Médio', temp: 26.3, precip: 60, impact: 'Quebra de Safra' },
  { code: 'PE', name: 'Peru', lat: -9.189967, lng: -75.015152, risk: 'Crítico', temp: 29.4, precip: 300, impact: 'Enchentes' },
  { code: 'CL', name: 'Chile', lat: -35.6751, lng: -71.5430, risk: 'Alto', temp: 31.2, precip: 5, impact: 'Incêndios' },
  { code: 'US', name: 'Estados Unidos', lat: 37.0902, lng: -95.7129, risk: 'Médio', temp: 25.5, precip: 80, impact: 'Seca localizada' }
]

const events = [
  { country: 'Brasil', event: 'Seca Extrema', level: 'Alto' },
  { country: 'Argentina', event: 'Quebra de Safra', level: 'Médio' },
  { country: 'Peru', event: 'Enchentes', level: 'Crítico' },
  { country: 'Chile', event: 'Incêndios', level: 'Alto' }
]

const alerts = [
  { id: 1, title: 'ALERTA CRÍTICO', region: 'Centro Oeste - Brasil', message: 'Probabilidade de seca extrema nos próximos 60 dias.', risk: 0.92 },
  { id: 2, title: 'ALERTA ALTO', region: 'Peru - Costa', message: 'Risco de enchentes localizadas.', risk: 0.78 }
]

export default { countries, events, alerts }
