import { useState, useEffect } from 'react';
import { Container, Row, Col, Button, Card, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { peticion, formatoPrecio, SIN_IMAGEN } from '../api.js';

export default function Home() {
  const { usuario } = useAuth();
  const [destacados, setDestacados] = useState([]);

  // endpoint publico: no necesita sesion
  useEffect(() => {
    peticion('/comidas')
      .then((lista) => setDestacados(lista.slice(0, 6)))
      .catch(() => setDestacados([]));
  }, []);

  return (
    <main>
      <section className="portada">
        <div className="sello" aria-hidden="true" />
        <Container>
          <h1>Restaurante Delicias</h1>
          <p className="mt-4 mb-4">
            Cocina casera hecha cada día. Mira el menú completo con precios y disponibilidad.
          </p>
          <div className="d-flex flex-wrap gap-2">
            <Button as={Link} to="/comidas" size="lg" variant="light">Ver el menú</Button>

            {!usuario && <Button as={Link} to="/register" size="lg" variant="outline-light">Crear cuenta</Button>}
            {usuario && <Button as={Link} to="/comidas/admin" size="lg" variant="outline-light">Administrar mis comidas</Button>}
          </div>
        </Container>
      </section>

      {destacados.length > 0 && (
        <Container className="py-5">
          <div className="d-flex justify-content-between align-items-end mb-4">
            <h2 className="mb-0">Del menú</h2>
            <Link to="/comidas" className="fw-semibold">Ver todos los platos</Link>
          </div>
          <Row xs={1} sm={2} lg={3} className="g-4">
            {destacados.map((c) => (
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
      )}
    </main>
  );
}
