const express = require('express');
const session = require('express-session');
const path = require('path');
const connectDB = require('./config/db');

const app = express();

//Conectar DB
connectDB();

// Parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// SESIÓN (Antes de las rutas)
app.use(session({
  secret: 'reportacr_secret',
  resave: false,
  saveUninitialized: false
}));

// Archivos estáticos
app.use(express.static(path.join(__dirname, 'public')));

// Rutas
app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/reportes', require('./routes/reportes.routes'));

// Login
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views/login.html'));
});

// Redirección por rol
const Rol = require('./models/Rol');

app.get('/redirect', async (req, res) => {
  if (!req.session.usuario) {
    return res.redirect('/');
  }

  const rol = await Rol.findById(req.session.usuario.rolId);

  if (rol.nombre === 'ciudadano') {
    return res.redirect('/panelCiudadano.html');
  } else {
    return res.redirect('/panelFuncionario.html');
  }
});

// Servidor
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`);
});
