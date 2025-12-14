const mongoose = require('mongoose');

const EstadoReporteSchema = new mongoose.Schema({
  reporteId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Reporte'
  },
  estado: String,
  fecha: Date,
  nota: String,
  funcionarioId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Usuario'
  }
});

module.exports = mongoose.model('EstadoReporte', EstadoReporteSchema);

