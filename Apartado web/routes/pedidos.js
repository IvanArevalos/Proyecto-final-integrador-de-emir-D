const express = require('express');
const router = express.Router();
const path = require('path');
const connection = require('../config/database');

router.get('/seguimiento/:id', (req, res) => {
  if (!req.session.usuario) {
    return res.send('<h2>Debes iniciar sesión</h2><a href="/login">Iniciar sesión</a>');
  }

  const { id } = req.params;

  const query = `
    SELECT p.id, p.estado, p.fecha_pedido, m.nombre AS moto_nombre
    FROM pedidos p
    JOIN motos m ON p.id_moto = m.id
    WHERE p.id = ?
  `;

  connection.query(query, [id], (err, results) => {
    if (err) {
      console.error('Error al obtener pedido:', err);
      return res.status(500).send('Error al cargar seguimiento');
    }

    if (results.length > 0) {
      res.render('seguimiento', { pedido: results[0] });
    } else {
      res.render('seguimiento', { pedido: null });
    }
  });
});
router.get('/seguimiento', (req, res) => {
  if (!req.session.usuario) {
    return res.redirect('/login');
  }

  const usuarioId = req.session.usuario.id;
  const query = `
    SELECT p.id
    FROM pedidos p
    WHERE p.id_usuario = ?
  `;

  connection.query(query, [usuarioId], (err, results) => {
    if (err) {
      console.error('Error al verificar pedidos:', err);
      return res.status(500).send('Error al verificar pedidos');
    }

    if (results.length === 0) {
  return res.render('seguimiento', {
    pedido: null,
    mensaje: 'No tenés pedidos en seguimiento por el momento.'
  });
}

    const ultimoPedido = results[results.length - 1];
    res.redirect(`/seguimiento/${ultimoPedido.id}`);
  });
});
router.get('/pedidos', (req, res) => {
  if (!req.session.usuario) {
    return res.redirect('/login');
  }

  const usuarioId = req.session.usuario.id;
  const query = `
    SELECT p.id, p.tipo, p.estado, p.fecha_pedido, m.nombre AS moto_nombre, m.precio
    FROM pedidos p
    JOIN motos m ON p.id_moto = m.id
    WHERE p.id_usuario = ?
    ORDER BY p.fecha_pedido DESC
  `;

  connection.query(query, [usuarioId], (err, results) => {
    if (err) {
      console.error('Error al obtener pedidos:', err);
      return res.status(500).send('Error al cargar pedidos');
    }

    res.render('pedidos', { pedidos: results });
  });
});

router.get('/api/pedidos', (req, res) => {
  if (!req.session.usuario) {
    return res.status(401).json({ error: 'No autorizado' });
  }

  const usuarioId = req.session.usuario.id;
  const query = `
    SELECT p.id, p.tipo, p.estado, p.fecha_pedido, m.nombre as moto_nombre, m.modelo, m.precio
    FROM pedidos p
    JOIN motos m ON p.id_moto = m.id
    WHERE p.id_usuario = ?
    ORDER BY p.fecha_pedido DESC
  `;

  connection.query(query, [usuarioId], (err, results) => {
    if (err) {
      console.error('Error al obtener pedidos:', err);
      return res.status(500).json({ error: 'Error al obtener pedidos' });
    }
    res.json(results);
  });
});

router.get('/api/pedidos-custom', (req, res) => {
  if (!req.session.usuario) {
    return res.status(401).json({ error: 'No autorizado' });
  }

  const usuarioId = req.session.usuario.id;
  const query = `
    SELECT id, descripcion, presupuesto, estado, fecha_solicitud
    FROM custom
    WHERE id_usuario = ?
    ORDER BY fecha_solicitud DESC
  `;

  connection.query(query, [usuarioId], (err, results) => {
    if (err) {
      console.error('Error al obtener pedidos custom:', err);
      return res.status(500).json({ error: 'Error al obtener pedidos custom' });
    }
    res.json(results);
  });
});

router.post('/comprar/:id', (req, res) => {
  if (!req.session.usuario) {
    return res.send('<h2>Debes iniciar sesión</h2><a href="/login">Iniciar sesión</a>');
  }

  const motoId = req.params.id;
  const usuarioId = req.session.usuario.id;

  const query = 'INSERT INTO pedidos (id_usuario, id_moto, tipo, estado) VALUES (?, ?, ?, ?)';
  connection.query(query, [usuarioId, motoId, 'normal', 'pendiente'], (err, result) => {
    if (err) {
      console.error('Error al crear pedido:', err);
      return res.send('<h2>Error al crear pedido</h2><a href="/catalogo">Volver</a>');
    }
    res.send('<h2>Pedido realizado correctamente</h2><a href="/pedidos">Ver mis pedidos</a>');
  });
});

router.get('/api/admin/pedidos', (req, res) => {
  if (!req.session.usuario || req.session.usuario.rol !== 'admin') {
    return res.status(403).json({ error: 'Acceso denegado' });
  }

  const query = `
    SELECT p.id, p.tipo, p.estado, p.fecha_pedido,
           u.nombre as usuario_nombre, u.email,
           m.nombre as moto_nombre, m.modelo
    FROM pedidos p
    JOIN usuarios u ON p.id_usuario = u.id
    JOIN motos m ON p.id_moto = m.id
    ORDER BY p.fecha_pedido DESC
  `;

  connection.query(query, (err, results) => {
    if (err) {
      console.error('Error al obtener pedidos:', err);
      return res.status(500).json({ error: 'Error al obtener pedidos' });
    }
    res.json(results);
  });
});

router.put('/api/pedidos/:id/estado', (req, res) => {
  if (!req.session.usuario || req.session.usuario.rol !== 'admin') {
    return res.status(403).json({ error: 'Acceso denegado' });
  }

  const { id } = req.params;
  const { estado } = req.body;

  const query = 'UPDATE pedidos SET estado = ? WHERE id = ?';
  connection.query(query, [estado, id], (err, result) => {
    if (err) {
      console.error('Error al actualizar estado:', err);
      return res.status(500).json({ error: 'Error al actualizar estado' });
    }
    res.json({ mensaje: 'Estado actualizado correctamente' });
  });
});

module.exports = router;
