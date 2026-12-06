import { useState, useEffect } from 'react';
import { Container, Table, Button, Badge, Modal, Alert, Spinner } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { peticion, formatoPrecio, SIN_IMAGEN } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function Comidas() {
  const { token, cerrarSesion } = useAuth();
  const navigate = useNavigate();
  const [comidas, setComidas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [aEliminar, setAEliminar] = useState(null); 

  // si el token expiro (401) se cierra la sesión y se vuelve al login
  const manejarError = (err) => {
    if (err.status === 401) { cerrarSesion(); navigate('/login'); }
    else setError(err.message);
  };

  useEffect(() => {
    peticion('/comidas/mias', { token })
      .then(setComidas)
      .catch(manejarError)
      .finally(() => setCargando(false));
  }, []);

  const eliminar = async () => {
    try {
      await peticion(`/comidas/${aEliminar.id}`, { metodo: 'DELETE', token });
      setComidas(comidas.filter((c) => c.id !== aEliminar.id));
    } catch (err) {
      manejarError(err);
    } finally {
      setAEliminar(null);
    }
  };

  return (
    <Container as="main" className="py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="mb-0">Mis comidas</h2>
        <Button as={Link} to="/comidas/nuevo">Nueva comida</Button>
      </div>

      {error && <Alert variant="danger">{error}</Alert>}
      {cargando ? <Spinner animation="border" /> : comidas.length === 0 ? (
        <Alert variant="secondary">Aún no has registrado comidas. Empieza con “Nueva comida”.</Alert>
      ) : (
        <div className="table-responsive">
          <Table hover align="middle" className="bg-white">
            <thead>
              <tr><th>Imagen</th><th>Nombre</th><th>Precio</th><th>Categoría</th><th>Disponibilidad</th><th className="text-end">Acciones</th></tr>
            </thead>
            <tbody>
              {comidas.map((c) => (
                <tr key={c.id}>
                  <td><img className="miniatura" src={c.imagen || SIN_IMAGEN} alt={c.nombre} onError={(e) => { e.currentTarget.src = SIN_IMAGEN; }} /></td>
                  <td>{c.nombre}</td>
                  <td>{formatoPrecio(c.precio)}</td>
                  <td>{c.categoria}</td>
                  <td>{c.disponible ? <Badge bg="success">Disponible</Badge> : <Badge bg="danger">Agotado</Badge>}</td>
                  <td className="text-end">
                    <Button as={Link} to={`/comidas/editar/${c.id}`} size="sm" variant="outline-primary" className="me-2">Editar</Button>
                    <Button size="sm" variant="danger" onClick={() => setAEliminar(c)}>Eliminar</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      )}

      {/* Confirmación antes de eliminar */}
      <Modal show={!!aEliminar} onHide={() => setAEliminar(null)} centered>
        <Modal.Header closeButton><Modal.Title>Eliminar comida</Modal.Title></Modal.Header>
        <Modal.Body>¿Seguro que quieres eliminar “{aEliminar?.nombre}”? Esta acción no se puede deshacer.</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setAEliminar(null)}>Cancelar</Button>
          <Button variant="danger" onClick={eliminar}>Sí, eliminar</Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}
