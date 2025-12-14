const mongoose = require('mongoose');

const RolSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true
  }
}, {
  collection: 'roles' // coleccion roles
});

module.exports = mongoose.model('Rol', RolSchema);
