import { useState } from 'react';
import { Form, Button, Row, Col, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { SIN_IMAGEN } from '../api.js';

const CATEGORIAS = ['almuerzo', 'desayuno', 'entrada', 'bebida', 'postre'];

export default function FormularioComida({ inicial, onGuardar, textoBoton }) {
  const [datos, setDatos] = useState({
    nombre: inicial?.nombre ?? '',
    descripcion: inicial?.descripcion ?? '',
    precio: inicial?.precio ?? '',
    categoria: inicial?.categoria ?? 'almuerzo',
    imagen: inicial?.imagen ?? '',
    disponible: inicial?.disponible ?? true,
  });
  const [error, setError] = useState('');
  const [guardando, setGuardando] = useState(false);

  const cambiar = (e) => {
    const { name, value, type, checked } = e.target;
    setDatos({ ...datos, [name]: type === 'checkbox' ? checked : value });
  };

  const enviar = async (e) => {
    e.preventDefault();
    setError('');
    setGuardando(true);
    try {
      await onGuardar({ ...datos, precio: Number(datos.precio) });
    } catch (err) {
      setError(err.message);
      setGuardando(false);
    }
  };

  return (
    <Form onSubmit={enviar}>
      {error && <Alert variant="danger">{error}</Alert>}
      <Row className="g-3">
        <Col md={7}>
          <Form.Group className="mb-3" controlId="nombre">
            <Form.Label>Nombre</Form.Label>
            <Form.Control name="nombre" value={datos.nombre} onChange={cambiar} maxLength={100} required />
          </Form.Group>
          <Form.Group className="mb-3" controlId="descripcion">
            <Form.Label>Descripción</Form.Label>
            <Form.Control as="textarea" rows={4} name="descripcion" value={datos.descripcion} onChange={cambiar} />
          </Form.Group>
          <Row>
            <Col sm={6}>
              <Form.Group className="mb-3" controlId="precio">
                <Form.Label>Precio (COP)</Form.Label>
                <Form.Control type="number" min="0" step="100" name="precio" value={datos.precio} onChange={cambiar} required />
              </Form.Group>
            </Col>
            <Col sm={6}>
              <Form.Group className="mb-3" controlId="categoria">
                <Form.Label>Categoría</Form.Label>
                <Form.Select name="categoria" value={datos.categoria} onChange={cambiar}>
                  {CATEGORIAS.map((c) => <option key={c} value={c}>{c}</option>)}
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>
        </Col>
        <Col md={5}>
          <Form.Group className="mb-3" controlId="imagen">
            <Form.Label>Imagen (URL)</Form.Label>
            <Form.Control type="url" name="imagen" value={datos.imagen} onChange={cambiar} placeholder="https://..." />
          </Form.Group>
          <img
            className="vista-previa mb-3"
            src={datos.imagen || SIN_IMAGEN}
            alt="Vista previa del plato"
            onError={(e) => { e.currentTarget.src = SIN_IMAGEN; }}
          />
          <Form.Check type="switch" id="disponible" name="disponible" label="Plato disponible"
            checked={datos.disponible} onChange={cambiar} />
        </Col>
      </Row>
      <div className="d-flex gap-2 justify-content-end mt-4">
        <Button as={Link} to="/comidas/admin" variant="outline-secondary">Cancelar</Button>
        <Button type="submit" disabled={guardando}>{guardando ? 'Guardando…' : textoBoton}</Button>
      </div>
    </Form>
  );
}