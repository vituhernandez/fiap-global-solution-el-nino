# ElNiño Watch — Especificação do Produto

> **Contexto:** Projeto acadêmico da Global Solution (FIAP — Engenharia de Software), com o tema de uso de tecnologias espaciais para resolver problemas terrestres. A especificação foi elaborada com base na proposta do time e nos ODS 2, 9, 11 e 13.

## Overview

ElNiño Watch é uma plataforma mobile que coleta dados de satélites e sensores climáticos para monitorar e prever impactos do fenômeno El Niño em diferentes regiões do globo. Usuários comuns recebem alertas personalizados e sugestões de ação preventiva com base na sua localização; analistas e órgãos públicos acessam um painel com mapa interativo global. O sistema **não** substitui sistemas meteorológicos oficiais — funciona como camada de inteligência e comunicação sobre os dados existentes.

---

## Goals

- Emitir alertas antecipados de risco (seca, enchente, incêndio, crise hídrica) com pelo menos 30 dias de antecedência.
- Classificar regiões em 4 níveis de risco (Baixo, Médio, Alto, Crítico) com base em modelos de IA treinados sobre dados históricos e em tempo real.
- Fornecer sugestões de ação preventiva contextualizadas por perfil de usuário (urbano, rural, órgão público).
- Integrar dados de pelo menos 3 fontes espaciais independentes (NASA, NOAA, Copernicus).
- Entregar alertas personalizados com latência máxima de 1 hora após atualização dos dados de satélite.

---

## User Roles

### Usuário Comum
- Compartilha localização (geolocalização do dispositivo ou manual).
- Recebe alertas push personalizados para a sua região.
- Visualiza o nível de risco atual e previsão para 30 e 60 dias.
- Acessa sugestões de ação preventiva baseadas no tipo de risco e perfil (urbano/rural).
- Pode configurar preferências de notificação (frequência, tipos de alerta).
- Não acessa dados brutos nem o painel analítico.

### Analista / Órgão Público
- Acessa painel web com mapa global interativo.
- Visualiza séries históricas e tendências por região.
- Exporta relatórios em PDF ou CSV.
- Não recebe alertas push — consome dados diretamente pelo painel.
- Autenticação via email + senha; acesso concedido mediante cadastro institucional aprovado.

---

## Core Features

### 1. Coleta e Ingestão de Dados Espaciais

O backend realiza polling periódico (a cada 6 horas) nas seguintes fontes:
- **NASA Earthdata** — dados de temperatura da superfície do oceano (SST), índice NDVI (vegetação) e umidade via satélites MODIS/VIIRS.
- **NOAA ERDDAP** — dados oceânicos em tempo real, incluindo anomalias de temperatura do Pacífico (índices ONI/ENSO) e nível de precipitação.
- **Copernicus Climate Data Store (CDS)** — dados de reanálise ERA5, previsões sazonais e índices de seca (SPI/SPEI).

Os dados são normalizados para um schema interno comum e armazenados em banco de séries temporais. Falhas de coleta de uma fonte não bloqueiam o pipeline — o sistema opera em modo degradado com as fontes disponíveis e loga o incidente.

### 2. Modelo de IA para Classificação de Risco

Um modelo de machine learning (Random Forest + XGBoost em ensemble) analisa os dados coletados e atribui a cada região (grade de ~50km²) um nível de risco:

| Nível   | Descrição |
|---------|-----------|
| Baixo   | Condições normais, sem anomalia significativa |
| Médio   | Anomalia detectada, monitoramento ativo |
| Alto    | Impacto provável nos próximos 30 dias |
| Crítico | Impacto iminente ou em curso |

O modelo é re-treinado mensalmente com novos dados. A previsão cobre horizontes de 15, 30 e 60 dias. O score de confiança é exposto junto ao nível de risco.

**Tipos de risco classificados:** seca severa, enchente/alagamento, incêndio florestal, crise hídrica, quebra de safra.

### 3. Mapa Global Interativo

Disponível no painel web (analistas) e em versão simplificada no app (usuários comuns):
- Camada de risco por tipo (seca, enchente, incêndio etc.), alternável.
- Escala de cores por nível (verde → amarelo → laranja → vermelho).
- Clique/toque em região exibe resumo: nível de risco, tipos, confiança do modelo e previsão.
- Camadas opcionais: temperatura da superfície oceânica, NDVI, precipitação acumulada.
- No app, o mapa centraliza automaticamente na região do usuário.

### 4. Central de Alertas Personalizados

Quando o nível de risco de uma região muda, o sistema notifica os usuários cadastrados naquela área:
- **Push notification** com severidade, tipo de risco e prazo estimado.
- Dentro do app, a notificação abre um card com detalhes e sugestões preventivas.
- Sugestões são selecionadas por um conjunto de regras baseadas no tipo de risco + perfil do usuário:
  - *Seca / urbano:* reduzir consumo de água, acionar reservatórios estratégicos.
  - *Seca / rural:* alterar calendário de plantio, acionar seguro agrícola.
  - *Enchente / urbano:* esvaziar áreas de várzea, verificar bueiros e drenagem.
  - *Incêndio / rural:* aceiros preventivos, comunicar brigadas locais.
- Usuário pode marcar alerta como "ciente" para limpar a notificação.

### 5. Histórico e Previsões

- Timeline de alertas recebidos, filtráveis por tipo e período.
- Gráfico de evolução do nível de risco da região do usuário nos últimos 90 dias.
- Previsão em horizonte de 15/30/60 dias com intervalo de confiança.
- Exportação do histórico pessoal em CSV (opt-in).

### 6. Onboarding e Perfil do Usuário

- Cadastro com email + senha ou login social (Google/Apple).
- Durante o onboarding: seleção de localização e perfil (urbano/rural) — pode ser alterado depois.
- Configuração de tipos de alerta desejados e frequência mínima de notificação.
- Opção de adicionar múltiplas regiões de interesse (ex.: cidade natal + cidade atual).

