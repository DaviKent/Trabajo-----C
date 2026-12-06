// CRUD de comidas
const { Comida, Usuario } = require('../models');

const incluirUsuario = [{ model: Usuario, as: 'usuario', attributes: ['id', 'nombre'] }];

// Valida los campos
function validar({ nombre, precio }) {
  if (!nombre || String(nombre).trim() === '') return 'El nombre es obligatorio';
  if (precio === undefined || precio === '' || isNaN(Number(precio)) || Number(precio) < 0) {
    return 'El precio es obligatorio y debe ser un número válido';
  }
  return null;
}

// GET /api/comidas
exports.listar = async (req, res) => {
  try {
    const comidas = await Comida.findAll({ include: incluirUsuario, order: [['id', 'DESC']] });
    res.status(200).json(comidas);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error inesperado del servidor' });
  }
};

// GET /api/comidas/mias
exports.listarMias = async (req, res) => {
  try {
    const comidas = await Comida.findAll({
      where: { id_usuario: req.usuario.id },
      order: [['id', 'DESC']],
    });
    res.status(200).json(comidas);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error inesperado del servidor' });
  }
};

// GET /api/comidas/:id
exports.obtener = async (req, res) => {
  try {
    const comida = await Comida.findByPk(req.params.id, { include: incluirUsuario });
    if (!comida) return res.status(404).json({ mensaje: 'Comida no encontrada' });
    res.status(200).json(comida);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error inesperado del servidor' });
  }
};

// POST /api/comidas 
exports.crear = async (req, res) => {
  try {
    const error = validar(req.body);
    if (error) return res.status(400).json({ mensaje: error });

    const { nombre, descripcion, precio, categoria, imagen, disponible } = req.body;
    const comida = await Comida.create({
      nombre, descripcion, precio, categoria, imagen,
      disponible: disponible === undefined ? true : Boolean(disponible),
      id_usuario: req.usuario.id,
    });
    res.status(201).json({ mensaje: 'Comida creada correctamente', comida });
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error inesperado del servidor' });
  }
};

// PUT /api/comidas/:id 
exports.actualizar = async (req, res) => {
  try {
    const comida = await Comida.findByPk(req.params.id);
    if (!comida) return res.status(404).json({ mensaje: 'Comida no encontrada' });

    // Comprobación de propiedad
    if (comida.id_usuario !== req.usuario.id) {
      return res.status(403).json({ mensaje: 'No tienes permiso para modificar esta comida' });
    }

    const error = validar({ nombre: req.body.nombre ?? comida.nombre, precio: req.body.precio ?? comida.precio });
    if (error) return res.status(400).json({ mensaje: error });

    const { nombre, descripcion, precio, categoria, imagen, disponible } = req.body;
    await comida.update({ nombre, descripcion, precio, categoria, imagen, disponible });
    res.status(200).json({ mensaje: 'Comida actualizada correctamente', comida });
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error inesperado del servidor' });
  }
};

// DELETE /api/comidas/:id 
exports.eliminar = async (req, res) => {
  try {
    const comida = await Comida.findByPk(req.params.id);
    if (!comida) return res.status(404).json({ mensaje: 'Comida no encontrada' });

    if (comida.id_usuario !== req.usuario.id) {
      return res.status(403).json({ mensaje: 'No tienes permiso para eliminar esta comida' });
    }

    await comida.destroy();
    res.status(200).json({ mensaje: 'Comida eliminada correctamente' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error inesperado del servidor' });
  }
};
