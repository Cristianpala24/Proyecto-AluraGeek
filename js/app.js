import { listar, guardar, validar } from './almacen.js';
const $ = (s) => document.querySelector(s);
const form = $('#formulario');
let productos = listar();
let editando = null;
const el = (t, p = {}) => Object.assign(document.createElement(t), p);

function persistir(mensaje) { $('#estado').textContent = guardar(productos) ? mensaje : 'No se pudo guardar en este navegador.'; pintar(); }
function pintar() {
  const q = $('#buscar').value.trim().toLowerCase();
  const visibles = productos.filter((p) => p.nombre.toLowerCase().includes(q));
  $('#total').textContent = `(${visibles.length})`; $('#vacio').hidden = visibles.length > 0;
  $('#lista').replaceChildren(...visibles.map((p) => {
    const li = el('li', { className: 'card' });
    const editar = el('button', { type: 'button', textContent: 'Editar' });
    const borrar = el('button', { type: 'button', textContent: 'Borrar' });
    editar.onclick = () => { editando = p.id; for (const k of ['nombre', 'precio', 'imagen']) form.elements[k].value = p[k]; $('#titulo-form').textContent = 'Editar producto'; form.elements.nombre.focus(); };
    borrar.onclick = () => { if (!confirm(`¿Eliminar "${p.nombre}"?`)) return; productos = productos.filter((x) => x.id !== p.id); if (editando === p.id) form.reset(); persistir('Producto eliminado.'); };
    const acciones = el('div'); acciones.append(editar, borrar);
    li.append(el('img', { src: p.imagen, alt: p.nombre, loading: 'lazy' }), el('h3', { textContent: p.nombre }), el('p', { textContent: `US$ ${Number(p.precio).toFixed(2)}` }), acciones);
    return li;
  }));
}
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const datos = validar(Object.fromEntries(new FormData(form)));
  if (!datos) { $('#estado').textContent = 'Revisa los datos: nombre, precio mayor que 0 e imagen https.'; return; }
  productos = editando ? productos.map((p) => (p.id === editando ? { ...p, ...datos } : p)) : [...productos, { id: crypto.randomUUID(), ...datos }];
  form.reset(); persistir('Producto guardado.');
});
form.addEventListener('reset', () => { editando = null; $('#titulo-form').textContent = 'Agregar producto'; });
$('#buscar').addEventListener('input', pintar);
$('#exportar').addEventListener('click', () => {
  const a = el('a', { href: URL.createObjectURL(new Blob([JSON.stringify({ products: productos }, null, 2)], { type: 'application/json' })), download: 'productos.json' });
  a.click(); URL.revokeObjectURL(a.href);
});
pintar();
