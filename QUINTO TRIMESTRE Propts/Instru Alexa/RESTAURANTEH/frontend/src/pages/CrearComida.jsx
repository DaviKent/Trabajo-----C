import { Container } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import FormularioComida from '../components/FormularioComida.jsx';
import { peticion } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function CrearComida() {
  const { token } = useAuth();
  const navigate = useNavigate();

  const guardar = async (datos) => {
    await peticion('/comidas', { metodo: 'POST', cuerpo: datos, token });
    navigate('/comidas/admin');
  };

  return (
    <Container as="main" className="py-5" style={{ maxWidth: 900 }}>
      <h2 className="mb-4">Nueva comida</h2>
      <FormularioComida onGuardar={guardar} textoBoton="Guardar comida" />
    </Container>
  );
}