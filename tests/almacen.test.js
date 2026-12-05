import test from 'node:test';
import assert from 'node:assert/strict';
import { validar } from '../js/almacen.js';
test('acepta un producto válido', () => assert.equal(validar({ nombre: ' Taza ', precio: '5', imagen: 'https://x.co/a.png' }).nombre, 'Taza'));
test('rechaza URL peligrosa y precio inválido', () => {
  assert.equal(validar({ nombre: 'x', precio: 5, imagen: 'javascript:alert(1)' }), null);
  assert.equal(validar({ nombre: 'x', precio: -1, imagen: 'https://x.co/a.png' }), null);
});
