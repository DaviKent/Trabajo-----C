import { useState } from 'react';
import { Form, Button, Alert } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { peticion } from '../api.js';

export default function Register() {
  const [datos, setDatos] = useState({ nombre: '', correo: '', password: '' });
  const [mensaje, setMensaje] = useState(null);
  const [cargando, setCargando] = useState(false);
  const navigate = useNavigate();

  const cambiar = (e) => setDatos({ ...datos, [e.target.name]: e.target.value });

  const enviar = async (e) => {
    e.preventDefault();
    setCargando(true);
    setMensaje(null);
    try {
      const res = await peticion('/register', { metodo: 'POST', cuerpo: datos });
      setMensaje({ tipo: 'success', texto: res.mensaje + '. Redirigiendo al inicio de sesión…' });
      setTimeout(() => navigate('/login'), 1500);
    } catch (err) {
      setMensaje({ tipo: 'danger', texto: err.message });
      setCargando(false);
    }
  };

  return (
    <main className="container">
      <div className="caja-acceso">
        <h2 className="mb-4">Crear cuenta</h2>
        {mensaje && <Alert variant={mensaje.tipo}>{mensaje.texto}</Alert>}
        <Form onSubmit={enviar}>
          <Form.Group className="mb-3" controlId="nombre">
            <Form.Label>Nombre</Form.Label>
            <Form.Control name="nombre" value={datos.nombre} onChange={cambiar} required />
          </Form.Group>
          <Form.Group className="mb-3" controlId="correo">
            <Form.Label>Correo electrónico</Form.Label>
            <Form.Control type="email" name="correo" value={datos.correo} onChange={cambiar} required />
          </Form.Group>
          <Form.Group className="mb-4" controlId="password">
            <Form.Label>Contraseña</Form.Label>
            <Form.Control type="password" name="password" minLength={6} value={datos.password} onChange={cambiar} required />
          </Form.Group>
          <Button type="submit" className="w-100" disabled={cargando}>Crear cuenta</Button>
        </Form>
        <p className="mt-3 mb-0 text-center">¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link></p>
      </div>
    </main>
  );
}
