import { useState, useEffect } from 'react';
import { Container, Row, Col, Badge, Alert, Spinner, Button } from 'react-bootstrap';
import { useParams, Link } from 'react-router-dom';
import { peticion, formatoPrecio, SIN_IMAGEN } from '../api.js';

export default function DetalleComida() {
  const { id } = useParams(); //lee el :id de la URL
  const [comida, setComida] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    peticion(`/comidas/${id}`).then(setComida).catch((err) => setError(err.message));
  }, [id]);

  if (error) return <Container className="py-5"><Alert variant="danger">{error}</Alert><Link to="/comidas">Volver al menú</Link></Container>;
  if (!comida) return <Container className="py-5"><Spinner animation="border" /></Container>;

  return (
    <Container as="main" className="py-5">
      <Row className="g-5">
        <Col md={6}>
          <img className="vista-previa" style={{ maxHeight: 420 }} src={comida.imagen || SIN_IMAGEN}
            alt={comida.nombre} onError={(e) => { e.currentTarget.src = SIN_IMAGEN; }} />
        </Col>
        <Col md={6}>
          <h2>{comida.nombre}</h2>
          <p className="fs-3 fw-bold" style={{ color: 'var(--chile)' }}>{formatoPrecio(comida.precio)}</p>
          <div className="mb-3">
            <Badge bg="secondary" className="me-2">{comida.categoria}</Badge>
            {comida.disponible ? <Badge bg="success">Disponible</Badge> : <Badge bg="danger">Agotado</Badge>}
          </div>
          <p style={{ maxWidth: '60ch' }}>{comida.descripcion || 'Este plato aún no tiene descripción.'}</p>
          {comida.usuario && <p className="text-muted small">Registrado por {comida.usuario.nombre}</p>}
          <Button as={Link} to="/comidas" variant="outline-primary">Volver al menú</Button>
        </Col>
      </Row>
    </Container>
  );
}
