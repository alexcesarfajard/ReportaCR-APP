const mongoose = require('mongoose');

const UsuarioSchema = new mongoose.Schema({
  email: String,
  nombre: String,
  cedula: String,
  rolId: mongoose.Schema.Types.ObjectId,
  password: String
}, { collection: 'usuarios' });

module.exports = mongoose.model('Usuario', UsuarioSchema);
