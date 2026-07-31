// CommonJS para evitar líos con módulos
const path = require('path');
const express = require('express');
const usuarios = require('./usuarios.json');
const productos = require('./productos.json');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// USUARIOS
app.get('/api/v1/usuarios', (req, res) => {
  res.status(200).json({ ok: true, data: usuarios });
});

app.get('/api/v1/usuarios/:id', (req, res) => {
  const id = Number(req.params.id);
  const item = usuarios.find(u => u.id === id);
  if (!item) return res.status(404).json({ ok: false, mensaje: 'Usuario no encontrado' });
  res.json({ ok: true, data: item });
});

// PRODUCTOS
app.get('/api/v1/productos', (req, res) => {
  res.status(200).json({ ok: true, data: productos });
});

app.get('/api/v1/productos/:id', (req, res) => {
  const id = Number(req.params.id);
  const item = productos.find(p => p.id === id);
  if (!item) return res.status(404).json({ ok: false, mensaje: 'Producto no encontrado' });
  res.json({ ok: true, data: item });
});

app.listen(PORT, () => {
  console.log(`API escuchando en http://localhost:${PORT}`);
});
