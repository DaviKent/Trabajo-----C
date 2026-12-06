import { useState } from 'react';
import { Form, Button, Alert } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { peticion } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function Login() {
  const [datos, setDatos] = useState({ correo: '', password: '' });
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);
  const { iniciarSesion } = useAuth();
  const navigate = useNavigate();

  const cambiar = (e) => setDatos({ ...datos, [e.target.name]: e.target.value });

  const enviar = async (e) => {
    e.preventDefault();
    setCargando(true);
    setError('');
    try {
      const res = await peticion('/login', { metodo: 'POST', cuerpo: datos });
      iniciarSesion(res.token, res.usuario); 
      navigate('/comidas/admin');
    } catch (err) {
      setError(err.message);
      setCargando(false);
    }
  };

  return (
    <main className="container">
      <div className="caja-acceso">
        <h2 className="mb-4">Iniciar sesión</h2>
        {error && <Alert variant="danger">{error}</Alert>}
        <Form onSubmit={enviar}>
          <Form.Group className="mb-3" controlId="correo">
            <Form.Label>Correo electrónico</Form.Label>
            <Form.Control type="email" name="correo" value={datos.correo} onChange={cambiar} required />
          </Form.Group>
          <Form.Group className="mb-4" controlId="password">
            <Form.Label>Contraseña</Form.Label>
            <Form.Control type="password" name="password" value={datos.password} onChange={cambiar} required />
          </Form.Group>
          <Button type="submit" className="w-100" disabled={cargando}>Entrar</Button>
        </Form>
        <p className="mt-3 mb-0 text-center">¿No tienes cuenta? <Link to="/register">Regístrate</Link></p>
      </div>
    </main>
  );
}
