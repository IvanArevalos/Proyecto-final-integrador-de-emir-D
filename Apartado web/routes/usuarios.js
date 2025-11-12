const express = require('express');
const router = express.Router();
const path = require('path');
const connection = require('../config/database');

router.get('/registro', (req, res) => {
  res.render('registro');
});

router.post('/registro', (req, res) => {
  const { nombre, email, password } = req.body;

  const query = 'INSERT INTO usuarios (nombre, email, contraseña, rol) VALUES (?, ?, ?, ?)';
  connection.query(query, [nombre, email, password, 'cliente'], (err, result) => {
    if (err) {
      console.error('Error al registrar usuario:', err);
      return res.send('<h2>Error al registrar. El email ya existe.</h2><a href="/registro">Volver</a>');
    }
    res.send('<h2>Usuario registrado correctamente</h2><a href="/login">Iniciar sesión</a>');
  });
});

router.get('/login', (req, res) => {
  res.render('login');
});

router.post('/login', (req, res) => {
  const { email, password } = req.body;

  const query = 'SELECT * FROM usuarios WHERE email = ? AND contraseña = ?';
  connection.query(query, [email, password], (err, results) => {
    if (err) {
      console.error('Error al iniciar sesión:', err);
      return res.send('<h2>Error al iniciar sesión</h2><a href="/login">Volver</a>');
    }

    if (results.length > 0) {
      req.session.usuario = results[0];

      if (results[0].rol === 'admin') {
        res.redirect('/admin');
      } else {
        res.redirect('/catalogo');
      }
    } else {
      res.send('<h2>Email o contraseña incorrectos</h2><a href="/login">Volver</a>');
    }
  });
});

router.get('/admin', (req, res) => {
  if (!req.session.usuario || req.session.usuario.rol !== 'admin') {
    return res.send('<h2>Acceso denegado</h2><a href="/login">Iniciar sesión</a>');
  }
  res.render('admin');
});

module.exports = router;
