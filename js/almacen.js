// Persistencia en el navegador: funciona en GitHub Pages sin servidor.
const CLAVE = 'alurageek-productos';
const INICIAL = [{ id: 'b312', nombre: 'LEGO Star Wars Millennium Falcon', precio: 200, imagen: 'https://shop-california.legoland.com/cdn/shop/files/1_0371607f-1d20-424c-8b9d-e9f2e4781443_1024x1024@2x.png?v=1709950593' }];

export function validar({ nombre, precio, imagen }) {
  const n = String(nombre ?? '').trim();
  const p = Number(precio);
  let url;
  try { url = new URL(imagen); } catch { return null; }
  if (!n || n.length > 60 || !Number.isFinite(p) || p <= 0 || url.protocol !== 'https:') return null;
  return { nombre: n, precio: p, imagen: url.href };
}
export function listar() {
  try { return JSON.parse(localStorage.getItem(CLAVE)) ?? [...INICIAL]; } catch { return [...INICIAL]; }
}
export function guardar(productos) {
  try { localStorage.setItem(CLAVE, JSON.stringify(productos)); return true; } catch { return false; }
}
