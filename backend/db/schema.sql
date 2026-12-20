DROP DATABASE IF EXISTS lotm;

CREATE DATABASE IF NOT EXISTS lotm;

USE lotm;

CREATE TABLE IF NOT EXISTS usuario (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    senha VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS admins (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    senha VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS Fichas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome_character VARCHAR(100) NOT NULL,
    nome_player VARCHAR(100) NOT NULL,
    historia TEXT NOT NULL,
    descricao VARCHAR(100) NOT NULL,
    san DECIMAL(10, 2) NOT NULL,
    pv INT NOT NULL,
    pr INT NOT NULL,
    pe INT NOT NULL,
    sequencia INT NOT NULL,
    img_url TEXT NOT NULL,
    condicao ENUM ('vivo', 'morto', 'enloquecido') NOT NULL,
    data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO Fichas (nome_character, nome_player, historia, descricao, san, pv, pr, pe, sequencia, img_url, data_cadastro, condicao) VALUES
('','','','',0,0,0,0,0,'','2026-12-20 00:00:00','vivo');

INSERT INTO usuario (nome, email, senha) VALUES
('Usuario_1', 'usuario1@gmail.com', 'senha123'),
('Usuario_2', 'usuario2@gmail.com', 'senha456'),
('Usuario_3', 'usuario3@gmail.com', 'senha789'),
('Usuario_4', 'usuario4@gmail.com', 'senha101'),
('Usuario_5', 'usuario5@gmail.com', 'senha112'),
('Usuario_6', 'usuario6@gmail.com', 'senha131'),
('Usuario_7', 'usuario7@gmail.com', 'senha415');

INSERT INTO admins (nome, email, senha) VALUES
('VIRIMVITIM', 'VV@gmail.com', 'senha654321+'),
('Admin_2', 'admin2@gmail.com', 'senha789');

SELECT * FROM usuario;
SELECT * FROM admins;
SELECT * FROM Fichas;