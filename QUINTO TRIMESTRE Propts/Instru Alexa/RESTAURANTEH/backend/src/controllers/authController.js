// registro e inicio de sesion
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { Usuario } = require('../models');

// POST /api/register
exports.register = async (req, res) => {
  try {
    const { nombre, correo, password } = req.body;

    if (!nombre || !correo || !password) {
      return res.status(400).json({ mensaje: 'Nombre, correo y contraseña son obligatorios' });
    }

    // el correo no puede estar repetido
    const existe = await Usuario.findOne({ where: { correo } });
    if (existe) return res.status(409).json({ mensaje: 'El correo ya está registrado' });

    // encriptar contraseña 
    const hash = await bcrypt.hash(password, 10);
    const usuario = await Usuario.create({ nombre, correo, password: hash });

    res.status(201).json({
      mensaje: 'Usuario registrado correctamente',
      usuario: { id: usuario.id, nombre: usuario.nombre, correo: usuario.correo },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error inesperado del servidor' });
  }
};

// POST /api/login
exports.login = async (req, res) => {
  try {
    const { correo, password } = req.body;
    if (!correo || !password) {
      return res.status(400).json({ mensaje: 'Correo y contraseña son obligatorios' });
    }

    const usuario = await Usuario.findOne({ where: { correo } });
    // mismo mensaje si falla el correo o la clave 
    if (!usuario) return res.status(401).json({ mensaje: 'Credenciales incorrectas' });

    const coincide = await bcrypt.compare(password, usuario.password);
    if (!coincide) return res.status(401).json({ mensaje: 'Credenciales incorrectas' });

    // generar JWT con tiempo de expiracion
    const token = jwt.sign(
      { id: usuario.id, nombre: usuario.nombre, correo: usuario.correo },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '2h' }
    );

    res.status(200).json({
      mensaje: 'Inicio de sesión exitoso',
      token,
      usuario: { id: usuario.id, nombre: usuario.nombre, correo: usuario.correo },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error inesperado del servidor' });
  }
};