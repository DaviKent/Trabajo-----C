import { Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar.jsx';
import RutaProtegida from './components/RutaProtegida.jsx';
import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Menu from './pages/Menu.jsx';
import DetalleComida from './pages/DetalleComida.jsx';
import Comidas from './pages/Comidas.jsx';
import CrearComida from './pages/CrearComida.jsx';
import EditarComida from './pages/EditarComida.jsx';

export default function App() {
  return (
    <>
      <NavBar />
      <Routes>
        {/*pyblicas */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/comidas" element={<Menu />} />
        <Route path="/comidas/:id" element={<DetalleComida />} />

        {/* protegidas: requieren sesion */}
        <Route path="/comidas/admin" element={<RutaProtegida><Comidas /></RutaProtegida>} />
        <Route path="/comidas/nuevo" element={<RutaProtegida><CrearComida /></RutaProtegida>} />
        <Route path="/comidas/editar/:id" element={<RutaProtegida><EditarComida /></RutaProtegida>} />

        <Route path="*" element={<main className="container py-5"><h2>Página no encontrada</h2></main>} />
      </Routes>
    </>
  );
}
