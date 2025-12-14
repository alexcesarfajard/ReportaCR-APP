const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Usuario = require('../models/Usuario');

router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  const usuario = await Usuario.findOne({ email, password });

if (!usuario) {
  return res.redirect('/?error=credenciales');
}

  req.session.usuario = {
    _id: usuario._id,
    nombre: usuario.nombre,
    rolId: usuario.rolId
  };

  res.redirect('/redirect');
});

router.get('/me', (req, res) => {
  if (!req.session.usuario) {
    return res.status(401).json({ mensaje: 'No autenticado' });
  }

  res.json(req.session.usuario);
});

router.get('/logout', (req, res) => {
  req.session.destroy(() => {
    res.redirect('/');
  });
});

router.post('/register', async (req, res) => {
  const { nombre, email, password, rolId, cedula } = req.body;

  const existe = await Usuario.findOne({ email });
  if (existe) {
    return res.send('El usuario ya existe');
  }

  await Usuario.create({
    nombre,
    email,
    password,
    cedula,
    rolId: new mongoose.Types.ObjectId(rolId)
  });

  res.redirect('/');
});

module.exports = router;


