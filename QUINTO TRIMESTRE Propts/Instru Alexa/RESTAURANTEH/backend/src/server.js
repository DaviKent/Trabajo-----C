// punto de entrada del servidor
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const sequelize = require('./config/db');
require('./models'); // registra modelos y relaciones

const app = express();
app.use(cors());          // permite peticiones desde el frontend
app.use(express.json());  // permite leer JSON en req.body

app.use('/api', require('./routes/auth'));
app.use('/api/comidas', require('./routes/comidas'));

// ruta inexistente
app.use((req, res) => res.status(404).json({ mensaje: 'Ruta no encontrada' }));

const PORT = process.env.PORT || 3000;

sequelize.sync() // crea las tablas si aun no existen
  .then(() => app.listen(PORT, () => console.log(`API lista en http://localhost:${PORT}`)))
  .catch((err) => console.error('No se pudo conectar a MySQL:', err.message));
