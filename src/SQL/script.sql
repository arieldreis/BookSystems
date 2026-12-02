CREATE DATABASE `biblioteca`;

USE `biblioteca`;

CREATE TABLE `livros` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `titulo` VARCHAR(150) NOT NULL,
    `autor` VARCHAR(150) NOT NULL,
    `ano` INT,
    `genero` VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

SELECT * FROM `livros`;