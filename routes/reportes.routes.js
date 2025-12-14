const express = require('express');
const router = express.Router();
const Reporte = require('../models/Reporte');
const EstadoReporte = require('../models/EstadoReporte');
const { auth, soloFuncionario } = require('../middlewares/auth');

// Reportes del ciudadano
router.get('/mis-reportes', auth, async (req, res) => {
  const reportes = await Reporte.find({
    usuarioId: req.session.usuario._id
  }).sort({ fechaReporte: -1 });

  res.json(reportes);
});

// Historial de estados
router.get('/:id/estados', auth, async (req, res) => {
  const estados = await EstadoReporte
    .find({ reporteId: req.params.id })
    .sort({ fecha: -1 });

  res.json(estados);
});

// Todos los reportes (funcionario)
router.get('/', soloFuncionario, async (req, res) => {
  const reportes = await Reporte.find().sort({ fechaReporte: -1 });
  res.json(reportes);
});

// Cambiar estado + nota
router.put('/:id/estado', soloFuncionario, async (req, res) => {
  const { estado, nota } = req.body;

  const reporte = await Reporte.findById(req.params.id);
  if (!reporte) {
    return res.status(404).json({ mensaje: 'Reporte no encontrado' });
  }

  reporte.estadoActual = estado;
  await reporte.save();

  await EstadoReporte.create({
    reporteId: reporte._id,
    estado,
    nota,
    fecha: new Date(),
    funcionarioId: req.session.usuario._id
  });

  res.json({ mensaje: 'Estado actualizado' });
});

// Crear reporte (ciudadano)
router.post('/', auth, async (req, res) => {
  const { descripcion, gravedad, prioridad } = req.body;

  if (!descripcion || !gravedad || !prioridad) {
    return res.status(400).send('Datos incompletos');
  }

  await Reporte.create({
    usuarioId: req.session.usuario._id,
    descripcion,
    gravedad,
    prioridad,
    fechaReporte: new Date(),
    estadoActual: 'nuevo'
  });

  // Redirigir al panel ciudadano
  res.redirect('/panelCiudadano.html');
});


module.exports = router;






