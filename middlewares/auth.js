function auth(req, res, next) {
  if (!req.session || !req.session.usuario) {
    return res.redirect('/');
  }
  next();
}

function soloFuncionario(req, res, next) {
  if (!req.session || !req.session.usuario) {
    return res.redirect('/');
  }

  if (req.session.usuario.rol !== 'ciudadano') {
    return next();
  }

  return res.send('Acceso denegado');
}

module.exports = { auth, soloFuncionario };

