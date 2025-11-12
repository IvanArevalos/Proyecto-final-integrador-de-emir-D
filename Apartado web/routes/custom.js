const express = require('express');
const router = express.Router();
const path = require('path');
const connection = require('../config/database');

router.get('/custom', (req, res) => {
  if (!req.session.usuario) {
    return res.send('<h2>Debes iniciar sesión</h2><a href="/login">Iniciar sesión</a>');
  }
  res.render('custom');
});

router.post('/custom', (req, res) => {
  if (!req.session.usuario) {
    return res.send('<h2>Debes iniciar sesión</h2><a href="/login">Iniciar sesión</a>');
  }

  const { descripcion, presupuesto } = req.body;
  const usuarioId = req.session.usuario.id;

  const query = 'INSERT INTO custom (id_usuario, descripcion, presupuesto, estado) VALUES (?, ?, ?, ?)';
  connection.query(query, [usuarioId, descripcion, presupuesto || null, 'pendiente'], (err, result) => {
    if (err) {
      console.error('Error al crear solicitud custom:', err);
      return res.send('<h2>Error al crear solicitud</h2><a href="/custom">Volver</a>');
    }
    res.send('<h2>Solicitud enviada correctamente</h2><p>Te contactaremos pronto con un presupuesto.</p><a href="/seguimiento">Ver seguimiento</a>');
  });
});

module.exports = router;
