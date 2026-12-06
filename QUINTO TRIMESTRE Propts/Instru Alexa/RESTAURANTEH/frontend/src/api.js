// funcion para consumir la API con fetch
const API = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

export async function peticion(ruta, { metodo = 'GET', cuerpo, token } = {}) {
  const cabeceras = { 'Content-Type': 'application/json' };
  if (token) cabeceras['Authorization'] = `Bearer ${token}`;

  const respuesta = await fetch(`${API}${ruta}`, {
    method: metodo,
    headers: cabeceras,
    body: cuerpo ? JSON.stringify(cuerpo) : undefined,
  });

  const datos = await respuesta.json().catch(() => ({}));
  if (!respuesta.ok) {
    const error = new Error(datos.mensaje || 'Ocurrió un error inesperado');
    error.status = respuesta.status;
    throw error;
  }
  return datos;
}

// imagen gris de reemplazo cuando el plato no tiene foto o el link falla
export const SIN_IMAGEN =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="260"><rect width="100%" height="100%" fill="#ece9e4"/><circle cx="200" cy="130" r="46" fill="none" stroke="#b9b4aa" stroke-width="6"/><circle cx="200" cy="130" r="26" fill="none" stroke="#b9b4aa" stroke-width="4"/></svg>'
  );

export const formatoPrecio = (valor) =>
  new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(valor);
