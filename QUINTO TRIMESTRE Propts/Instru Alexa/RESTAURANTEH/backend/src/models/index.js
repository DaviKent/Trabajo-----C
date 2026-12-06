// relaciones
const Usuario = require('./Usuario');
const Comida = require('./Comida');

Usuario.hasMany(Comida, { foreignKey: 'id_usuario', as: 'comidas' });
Comida.belongsTo(Usuario, { foreignKey: 'id_usuario', as: 'usuario' });

module.exports = { Usuario, Comida };