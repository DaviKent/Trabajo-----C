import { useState, useEffect } from 'react';
import { Container, Alert, Spinner } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';
import FormularioComida from '../components/FormularioComida.jsx';
import { peticion } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function EditarComida() {
  const { id } = useParams();
  const { token } = useAuth();
  const navigate = useNavigate();
  const [comida, setComida] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    peticion(`/comidas/${id}`).then(setComida).catch((err) => setError(err.message));
  }, [id]);

  const guardar = async (datos) => {
    await peticion(`/comidas/${id}`, { metodo: 'PUT', cuerpo: datos, token });
    navigate('/comidas/admin');
  };

  return (
    <Container as="main" className="py-5" style={{ maxWidth: 900 }}>
      <h2 className="mb-4">Editar comida</h2>
      {error && <Alert variant="danger">{error}</Alert>}
      {!comida && !error && <Spinner animation="border" />}
      {comida && <FormularioComida inicial={comida} onGuardar={guardar} textoBoton="Guardar cambios" />}
    </Container>
  );
}