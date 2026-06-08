type Prediction = {
  probability: number
  temperature: number
  precipitation: number
  economicImpactUSD?: number
}

function randomBetween(a:number,b:number){
  return a + Math.random()*(b-a)
}

const AIClimateEngine = {
  predictDrought: (countryCode:string): Prediction => {
    const p = randomBetween(0.1,0.95)
    return {
      probability: Math.round(p*100)/100,
      temperature: Math.round(randomBetween(30,45)*10)/10,
      precipitation: Math.round(randomBetween(0,20)*10)/10,
      economicImpactUSD: Math.round(randomBetween(1e6,5e8))
    }
  },
  predictFlood: (countryCode:string): Prediction => {
    const p = randomBetween(0.05,0.9)
    return {
      probability: Math.round(p*100)/100,
      temperature: Math.round(randomBetween(20,35)*10)/10,
      precipitation: Math.round(randomBetween(50,500)*10)/10,
      economicImpactUSD: Math.round(randomBetween(1e5,2e8))
    }
  },
  predictCropLoss: (countryCode:string): Prediction => {
    const p = randomBetween(0.05,0.9)
    return {
      probability: Math.round(p*100)/100,
      temperature: Math.round(randomBetween(25,40)*10)/10,
      precipitation: Math.round(randomBetween(0,300)*10)/10,
      economicImpactUSD: Math.round(randomBetween(1e5,8e8))
    }
  },
  predictWildfireRisk: (countryCode:string): Prediction => {
    const p = randomBetween(0.02,0.95)
    return {
      probability: Math.round(p*100)/100,
      temperature: Math.round(randomBetween(28,48)*10)/10,
      precipitation: Math.round(randomBetween(0,50)*10)/10
    }
  },
  generateRecommendations: (prediction: Prediction) => {
    const recs = [] as string[]
    if(prediction.probability > 0.7) {
      recs.push('Economizar recursos hídricos')
      recs.push('Planejar irrigação emergencial')
      recs.push('Preparar equipes de emergência')
    } else if(prediction.probability > 0.4){
      recs.push('Monitorar reservatórios')
      recs.push('Reforçar sistemas de alerta')
    } else {
      recs.push('Manter monitoramento regular')
    }
    return recs
  }
}

export default AIClimateEngine
