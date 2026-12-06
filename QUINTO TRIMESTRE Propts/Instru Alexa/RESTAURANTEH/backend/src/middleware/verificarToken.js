const jwt = require('jsonwebtoken');

module.exports = function verificarToken(req, res, next) {
  const cabecera = req.headers['authorization'];

  // viene el token?
  if (!cabecera || !cabecera.startsWith('Bearer ')) {
    return res.status(401).json({ mensaje: 'Token no proporcionado' });
  }
  const token = cabecera.split(' ')[1];

  try {
    // validar firma y expiracion
    const datos = jwt.verify(token, process.env.JWT_SECRET);
    req.usuario = { id: datos.id, nombre: datos.nombre, correo: datos.correo };
    next(); // deja pasar a la ruta
  } catch (error) {
    // token expirado o inválido 401
    const mensaje = error.name === 'TokenExpiredError' ? 'El token ha expirado' : 'Token inválido';
    return res.status(401).json({ mensaje });
  }
};
