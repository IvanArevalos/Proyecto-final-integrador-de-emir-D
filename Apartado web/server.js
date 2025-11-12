const express = require('express');
const session = require('express-session');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use(session({
  secret: 'clave-secreta'
}));

app.use((req, res, next) => {
  res.locals.usuario = req.session.usuario || null;
  next();
});

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));


const indexRoutes = require('./routes/index');
const usuariosRoutes = require('./routes/usuarios');
const motosRoutes = require('./routes/motos');
const pedidosRoutes = require('./routes/pedidos');
const customRoutes = require('./routes/custom');

app.use('/', indexRoutes);
app.use('/', usuariosRoutes);
app.use('/', motosRoutes);
app.use('/', pedidosRoutes);
app.use('/', customRoutes);

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});