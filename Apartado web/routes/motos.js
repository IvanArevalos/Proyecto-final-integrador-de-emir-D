const express = require('express');
const router = express.Router();
const connection = require('../config/database');
router.get('/catalogo', (req, res) => {
  const query = 'SELECT * FROM motos';
  connection.query(query, (err, results) => {
    if (err) {
      console.error('Error al cargar las motos:', err);
      return res.status(500).send('Error al cargar el catálogo.');
    }

    res.render('catalogo', { motos: results });
  });
});

router.get('/api/motos', (req, res) => {
  const query = 'SELECT * FROM motos';
  connection.query(query, (err, results) => {
    if (err) {
      console.error('Error al obtener motos:', err);
      return res.status(500).json({ error: 'Error al obtener motos' });
    }
    res.json(results);
  });
});

router.get('/api/motos/:id', (req, res) => {
  const { id } = req.params;
  const query = 'SELECT * FROM motos WHERE id = ?';
  connection.query(query, [id], (err, results) => {
    if (err) {
      console.error('Error al obtener moto:', err);
      return res.status(500).json({ error: 'Error al obtener moto' });
    }
    if (results.length > 0) {
      res.json(results[0]);
    } else {
      res.status(404).json({ error: 'Moto no encontrada' });
    }
  });
});

router.put('/motos/:id', (req, res) => {
  if (!req.session.usuario || req.session.usuario.rol !== 'admin') {
    return res.status(403).json({ error: 'Acceso denegado' });
  }

  const { id } = req.params;
  const { nombre, modelo, precio, descripcion } = req.body;

  const query = 'UPDATE motos SET nombre = ?, modelo = ?, precio = ?, descripcion = ? WHERE id = ?';
  connection.query(query, [nombre, modelo, precio, descripcion, id], (err) => {
    if (err) {
      console.error('Error al actualizar moto:', err);
      return res.status(500).json({ error: 'Error al actualizar moto' });
    }
    res.json({ mensaje: 'Moto actualizada correctamente' });
  });
});


router.delete('/motos/:id', (req, res) => {
  if (!req.session.usuario || req.session.usuario.rol !== 'admin') {
    return res.status(403).json({ error: 'Acceso denegado' });
  }

  const { id } = req.params;
  const query = 'DELETE FROM motos WHERE id = ?';
  connection.query(query, [id], (err) => {
    if (err) {
      console.error('Error al eliminar moto:', err);
      return res.status(500).json({ error: 'Error al eliminar moto' });
    }
    res.json({ mensaje: 'Moto eliminada correctamente' });
  });
});

module.exports = router;