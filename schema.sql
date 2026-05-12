
CREATE DATABASE IF NOT EXISTS mercafacil_db;

USE mercafacil_db;

CREATE TABLE IF NOT EXISTS productos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(200) NOT NULL,
    precio INT NOT NULL,
    categoria VARCHAR(100),
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY uk_nombre(nombre)
);
