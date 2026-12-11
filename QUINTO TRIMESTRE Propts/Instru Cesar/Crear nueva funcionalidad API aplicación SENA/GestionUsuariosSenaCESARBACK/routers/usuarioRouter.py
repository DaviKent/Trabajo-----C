from flask import request, jsonify
from app import api
from flask_jwt_extended import create_access_token, jwt_required
from controllers.usuarioController import UsuarioController

@api.route('/api/usuarios', methods=['POST'])
def registrarUsuario():
    if request.content_type and 'multipart/form-data' in request.content_type:
        data = request.form.to_dict()
        fileFoto = request.files.get('fileFoto')
    else:
        data = request.get_json() or {}
        fileFoto = None

    resultado, status_code = UsuarioController.registrarUsuario(data, fileFoto)
    return jsonify(resultado), status_code

@api.route('/api/auth/login', methods=['POST'])
def login():
    data = request.get_json() or {}
    username = data.get('username')
    password = data.get('password')

    if not username or not password:
        return jsonify({"error": "Se requiere username y password"}), 400

    resultado = UsuarioController.validarCredenciales(username, password)
    if isinstance(resultado, tuple):
        return jsonify(resultado[0]), resultado[1]

    usuario = resultado
    #crear el token
    tokenAcceso=create_access_token(identity=str(usuario.idUsuario))

    return jsonify({
        "mensaje": "Inicio de sesión exitoso",
        "tokenAcceso": tokenAcceso,
        "usuario": usuario.toDict()
    }), 200

@api.route('/api/auth/recuperar-password', methods=['POST'])
def solicitarRecuperacion():
    data = request.get_json() or {}
    correo = data.get('correo')
    if not correo:
        return jsonify({"error": "Se requiere el correo"}), 400
    resultado, statusCode = UsuarioController.solicitarRecuperacion(correo)
    return jsonify(resultado), statusCode


@api.route('/api/auth/restablecer-password', methods=['POST'])
def restablecerPassword():
    data = request.get_json() or {}

    token = data.get('token')
    nuevaPassword = data.get('nuevaPassword')
    if not token or not nuevaPassword:
        return jsonify({"error": "Se requiere token y nueva contraseña"}), 400
    if len(nuevaPassword) < 8:
        return jsonify({"error": "La contraseña debe tener mínimo 8 caracteres"}), 400
    resultado, statusCode = UsuarioController.restablecerPassword(
        token,
        nuevaPassword)
    return jsonify(resultado), statusCode

@api.route("/api/usuarios", methods=["GET"])
@jwt_required()
def consultar_usuarios():
    resultado, statusCode = UsuarioController.consultarUsuarios()
    return jsonify(resultado), statusCode