CREATE DATABASE restaurante;
USE restaurante;

CREATE TABLE IF NOT EXISTS usuarios (
  id        INT AUTO_INCREMENT PRIMARY KEY,
  nombre    VARCHAR(100) NOT NULL,
  correo    VARCHAR(150) NOT NULL UNIQUE,
  password  VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS comidas (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  nombre      VARCHAR(100) NOT NULL,
  descripcion TEXT,
  precio      DECIMAL(10,2) NOT NULL,
  categoria   VARCHAR(50),
  imagen      VARCHAR(255),
  disponible  BOOLEAN DEFAULT TRUE,
  id_usuario  INT NOT NULL,
  CONSTRAINT fk_comidas_usuario FOREIGN KEY (id_usuario) REFERENCES usuarios(id)
);

USE restaurante;

INSERT IGNORE INTO usuarios (nombre, correo, password) VALUES
('Restaurante Delicias', 'restaurante@delicias.com', '$2b$10$yS5h1QAKQoaYghte/fTlvOs6Yala90B1Qx8LQsqmHEwMoGRtSdIh6');

SET @uid = (SELECT id FROM usuarios WHERE correo = 'restaurante@delicias.com');

INSERT INTO comidas (nombre, descripcion, precio, categoria, imagen, disponible, id_usuario) VALUES

-- ALMUERZOS
('Asado de res',
 'Cortes de res a la parrilla con chorizo y morcilla, servidos con chimichurri y ensalada de tomate.',
 38000, 'almuerzo', 'https://www.themealdb.com/images/media/meals/kgfh3q1763075438.jpg', TRUE, @uid),

('Arroz con gambas y calamar',
 'Arroz meloso con azafrán, camarones y calamar, cocinado en caldo de mariscos.',
 34000, 'almuerzo', 'https://www.themealdb.com/images/media/meals/jc6oub1763196663.jpg', TRUE, @uid),

('Hamburguesa de la casa',
 'Carne de res a la parrilla sobre pan naan, con remolacha, rúcula y crema agria.',
 26000, 'almuerzo', 'https://www.themealdb.com/images/media/meals/44bzep1761848278.jpg', TRUE, @uid),

('Pollo asado con salsa de coco',
 'Muslos de pollo marinados en especias y leche de coco, horneados y servidos sobre arroz.',
 28000, 'almuerzo', 'https://www.themealdb.com/images/media/meals/020z181619788503.jpg', TRUE, @uid),

('Arepa pabellón',
 'Arepa rellena con carne desmechada, frijoles negros, plátano maduro frito y pico de gallo.',
 21000, 'almuerzo', 'https://www.themealdb.com/images/media/meals/13fg4j1764441982.jpg', TRUE, @uid),

('Kebab Adana',
 'Brochetas de cordero picante asadas al horno o a la parrilla, listas para acompañar con pan.',
 32000, 'almuerzo', 'https://www.themealdb.com/images/media/meals/04axct1763793018.jpg', TRUE, @uid),

-- ENTRADAS
('Almojábanas',
 'Panecillos de queso y masarepa horneados, suaves por dentro y dorados por fuera.',
 6500, 'entrada', 'https://www.themealdb.com/images/media/meals/ymk7gt1783803106.jpg', TRUE, @uid),

('Arepa de maíz',
 'Arepa blanca asada en sartén y terminada en el horno. Perfecta para acompañar.',
 4500, 'entrada', 'https://www.themealdb.com/images/media/meals/ejht7k1780092390.jpg', TRUE, @uid),

('Patatas bravas',
 'Papas doradas en freidora de aire con salsa de tomate y pimentón ahumado.',
 12000, 'entrada', 'https://www.themealdb.com/images/media/meals/3m8yae1763257951.jpg', TRUE, @uid),

-- DESAYUNOS
('Panqueques con banano',
 'Torre de panqueques caseros con rodajas de banano y miel.',
 14000, 'desayuno', 'https://www.themealdb.com/images/media/meals/sywswr1511383814.jpg', TRUE, @uid),

('Desayuno antiguano',
 'Guiso suave de berenjena, ahuyama y espinaca salteado con cebolla y ajo.',
 13000, 'desayuno', 'https://www.themealdb.com/images/media/meals/jvjnoh1780086318.jpg', TRUE, @uid),

-- POSTRES
('Arroz con leche',
 'Arroz cremoso con canela, vainilla y leche condensada, servido frío.',
 8500, 'postre', 'https://www.themealdb.com/images/media/meals/jp09191782856005.jpg', TRUE, @uid),

('Alfajores',
 'Galletas de mantequilla rellenas de arequipe y pasadas por coco rallado.',
 7500, 'postre', 'https://www.themealdb.com/images/media/meals/a4kgf21763075288.jpg', TRUE, @uid),

('Crumble de manzana y mora',
 'Compota tibia de manzana y mora con cubierta crujiente, ideal con helado de vainilla.',
 12000, 'postre', 'https://www.themealdb.com/images/media/meals/xvsurr1511719182.jpg', TRUE, @uid),

('Tarta de manzana y almendra',
 'Tarta con base de galleta y relleno de almendra y manzana, servida tibia.',
 12500, 'postre', 'https://www.themealdb.com/images/media/meals/wxywrq1468235067.jpg', TRUE, @uid);

SELECT id, nombre, categoria, precio, disponible FROM comidas ORDER BY id;