import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function NavBar() {
  const { usuario, cerrarSesion } = useAuth();
  const navigate = useNavigate();

  const salir = () => {
    cerrarSesion();
    navigate('/login');
  };

  return (
    <Navbar expand="md" className="barra" variant="dark">
      <Container>
        <Navbar.Brand as={Link} to="/">Restaurante Delicias</Navbar.Brand>
        <Navbar.Toggle aria-controls="menu-principal" />
        <Navbar.Collapse id="menu-principal">
          <Nav className="me-auto">
            <Nav.Link as={NavLink} to="/" end>Inicio</Nav.Link>
            <Nav.Link as={NavLink} to="/comidas" end>Comidas</Nav.Link>
            {usuario && <Nav.Link as={NavLink} to="/comidas/admin">Mis comidas</Nav.Link>}
          </Nav>
          <Nav className="align-items-md-center gap-2">
            {/* Ternario: con sesión / sin sesión */}
            {usuario ? (
              <>
                <span className="text-white me-2">Hola, {usuario.nombre}</span>
                <Button variant="light" size="sm" onClick={salir}>Cerrar sesión</Button>
              </>
            ) : (
              <>
                <Nav.Link as={NavLink} to="/login">Iniciar sesión</Nav.Link>
                <Button as={Link} to="/register" variant="light" size="sm">Crear cuenta</Button>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
