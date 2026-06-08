-- =====================================================
-- GLOBAL SOLUTION 2026
-- SUPER EL NIÑO E MUDANÇAS CLIMÁTICAS
-- Script de Criação do Banco de Dados
-- =====================================================

CREATE TABLE USUARIO (
    id_usuario NUMBER PRIMARY KEY,
    nome VARCHAR2(100) NOT NULL,
    email VARCHAR2(100) UNIQUE NOT NULL,
    senha VARCHAR2(100) NOT NULL,
    compartilhar_localizacao CHAR(1),
    latitude NUMBER(10,6),
    longitude NUMBER(10,6)
);

CREATE TABLE REGIAO (
    id_regiao NUMBER PRIMARY KEY,
    nome VARCHAR2(100) NOT NULL,
    pais VARCHAR2(100) NOT NULL,
    nivel_risco VARCHAR2(20) NOT NULL
);

CREATE TABLE SATELITE (
    id_satelite NUMBER PRIMARY KEY,
    nome VARCHAR2(100) NOT NULL,
    agencia VARCHAR2(100),
    tipo_monitoramento VARCHAR2(100)
);

CREATE TABLE EVENTO_CLIMATICO (
    id_evento NUMBER PRIMARY KEY,
    tipo_evento VARCHAR2(50) NOT NULL,
    intensidade VARCHAR2(20),
    data_prevista DATE,
    descricao VARCHAR2(300),

    id_regiao NUMBER NOT NULL,
    id_satelite NUMBER NOT NULL,

    CONSTRAINT fk_evento_regiao
        FOREIGN KEY (id_regiao)
        REFERENCES REGIAO(id_regiao),

    CONSTRAINT fk_evento_satelite
        FOREIGN KEY (id_satelite)
        REFERENCES SATELITE(id_satelite)
);

CREATE TABLE ALERTA (
    id_alerta NUMBER PRIMARY KEY,
    titulo VARCHAR2(100) NOT NULL,
    mensagem VARCHAR2(300) NOT NULL,
    prioridade VARCHAR2(20),
    data_emissao DATE,

    id_evento NUMBER NOT NULL,

    CONSTRAINT fk_alerta_evento
        FOREIGN KEY (id_evento)
        REFERENCES EVENTO_CLIMATICO(id_evento)
);

CREATE TABLE ALERTA_USUARIO (
    id_alerta_usuario NUMBER PRIMARY KEY,

    visualizado CHAR(1) DEFAULT 'N',

    id_usuario NUMBER NOT NULL,
    id_alerta NUMBER NOT NULL,

    CONSTRAINT fk_au_usuario
        FOREIGN KEY (id_usuario)
        REFERENCES USUARIO(id_usuario),

    CONSTRAINT fk_au_alerta
        FOREIGN KEY (id_alerta)
        REFERENCES ALERTA(id_alerta)
);