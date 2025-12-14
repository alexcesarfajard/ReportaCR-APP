const mongoose = require('mongoose');

const ReporteSchema = new mongoose.Schema({
  usuarioId: mongoose.Schema.Types.ObjectId,
  descripcion: String,
  fechaReporte: Date,
  ubicacionId: mongoose.Schema.Types.ObjectId,
  autoridadId: mongoose.Schema.Types.ObjectId,
  gravedad: String,
  prioridad: Number,
  estadoActual: String,
  etiquetas: [String]
}, { collection: 'reportes' });

module.exports = mongoose.model('Reporte', ReporteSchema);
