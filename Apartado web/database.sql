-- Base de datos para Rough Motorway
-- Ejecutar este script en MySQL para crear las tablas necesarias

CREATE DATABASE IF NOT EXISTS rough_motorway;
USE rough_motorway;

-- Tabla de usuarios
CREATE TABLE IF NOT EXISTS usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  contraseña VARCHAR(255) NOT NULL,
  rol VARCHAR(20) DEFAULT 'cliente'
);

-- Tabla de motos
CREATE TABLE IF NOT EXISTS motos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  modelo VARCHAR(100) NOT NULL,
  precio DECIMAL(10, 2) NOT NULL,
  descripcion TEXT,
  imagen VARCHAR(255)
);

-- Tabla de pedidos
CREATE TABLE IF NOT EXISTS pedidos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  id_usuario INT NOT NULL,
  id_moto INT NOT NULL,
  tipo VARCHAR(50) DEFAULT 'normal',
  estado VARCHAR(50) DEFAULT 'pendiente',
  fecha_pedido TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (id_usuario) REFERENCES usuarios(id),
  FOREIGN KEY (id_moto) REFERENCES motos(id)
);

-- Tabla de pedidos custom
CREATE TABLE IF NOT EXISTS custom (
  id INT AUTO_INCREMENT PRIMARY KEY,
  id_usuario INT NOT NULL,
  descripcion TEXT NOT NULL,
  presupuesto DECIMAL(10, 2),
  estado VARCHAR(50) DEFAULT 'pendiente',
  fecha_solicitud TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (id_usuario) REFERENCES usuarios(id)
);

-- Insertar algunas motos de ejemplo
INSERT INTO motos (nombre, modelo, precio, descripcion, imagen) VALUES
('Thunderbolt', 'Custom Chopper', 15000.00, 'Moto chopper personalizada con motor V-Twin. Horquilla delantera extendida y asiento bajo.', 'thunderbolt.jpg'),
('Shadow Rider', 'Bobber Classic', 12500.00, 'Bobber clásica con líneas minimalistas. Motor 1200cc, acabados cromados.', 'shadow.jpg'),
('Iron Beast', 'Cafe Racer', 13800.00, 'Cafe racer con estilo retro y motor potente. Manillar bajo y diseño agresivo.', 'iron.jpg'),
('Night Hawk', 'Scrambler', 14200.00, 'Scrambler lista para cualquier terreno. Suspensión reforzada y neumáticos todo terreno.', 'hawk.jpg');

-- Insertar un usuario admin de ejemplo (contraseña: admin123)
INSERT INTO usuarios (nombre, email, contraseña, rol) VALUES
('Admin', 'admin@roughmotorway.com', 'admin123', 'admin');
-- Fin del script