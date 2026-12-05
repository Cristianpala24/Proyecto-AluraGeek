# Alura Geek

Catálogo de productos con gestión completa en el navegador.

**[Ver demo](https://cristianpala24.github.io/Proyecto-AluraGeek/)**

## Características

- Crear, editar, borrar y buscar productos
- Exportación a JSON
- Validación de datos y renderizado seguro (sin inyección HTML)
- Funciona en GitHub Pages sin servidor

## Tecnologías

HTML, CSS y módulos de JavaScript

## Ejecutar en local

```bash
git clone https://github.com/Cristianpala24/Proyecto-AluraGeek.git
cd Proyecto-AluraGeek
python3 -m http.server 8000
```

Abre http://localhost:8000

## Pruebas

Requiere Node.js 20 o superior.

```bash
npm test
```

## Notas

Los datos se guardan en `localStorage`: son propios de cada navegador.

## Autor

[Cristian Palacio](https://github.com/Cristianpala24)
