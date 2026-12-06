import { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Badge, Alert, Spinner, Form } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { peticion, formatoPrecio, SIN_IMAGEN } from '../api.js';

export default function Menu() {
  const [comidas, setComidas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [categoria, setCategoria] = useState('todas');

  // useEffect
  useEffect(() => {
    peticion('/comidas')
      .then(setComidas)
      .catch((err) => setError(err.message))
      .finally(() => setCargando(false));
  }, []);

  const categorias = ['todas', ...new Set(comidas.map((c) => c.categoria).filter(Boolean))];
  const visibles = categoria === 'todas' ? comidas : comidas.filter((c) => c.categoria === categoria);

  return (
    <Container as="main" className="py-5">
      <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
        <h2 className="mb-0">Nuestro menú</h2>
        <Form.Select style={{ maxWidth: 220 }} aria-label="Filtrar por categoría"
          value={categoria} onChange={(e) => setCategoria(e.target.value)}>
          {categorias.map((c) => <option key={c} value={c}>{c === 'todas' ? 'Todas las categorías' : c}</option>)}
        </Form.Select>
      </div>

      {cargando && <Spinner animation="border" role="status" />}
      {error && <Alert variant="danger">{error}</Alert>}
      {!cargando && !error && visibles.length === 0 && (
        <Alert variant="secondary">Todavía no hay comidas en esta categoría.</Alert>
      )}

      <Row xs={1} sm={2} lg={3} className="g-4">

        {visibles.map((c) => (
          <Col key={c.id}>
            <Card className="plato">
              <img src={c.imagen || SIN_IMAGEN} alt={c.nombre} onError={(e) => { e.currentTarget.src = SIN_IMAGEN; }} />
              <Card.Body className="d-flex flex-column">
                <div className="d-flex justify-content-between align-items-start gap-2">
                  <Card.Title as="h3" className="h5">{c.nombre}</Card.Title>
                  <span className="precio">{formatoPrecio(c.precio)}</span>
                </div>
                <div className="mb-3">
                  <Badge bg="secondary" className="me-2">{c.categoria}</Badge>
                  {c.disponible ? <Badge bg="success">Disponible</Badge> : <Badge bg="danger">Agotado</Badge>}
                </div>
                <Link to={`/comidas/${c.id}`} className="mt-auto fw-semibold">Ver detalle</Link>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}
