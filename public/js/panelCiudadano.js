// Mostrar usuario logueado
fetch('/api/auth/me')
  .then(res => res.json())
  .then(usuario => {
    document.getElementById('usuarioNombre').innerText =
      `Bienvenido, ${usuario.nombre}`;
  });

// Cargar mis reportes 
fetch('/api/reportes/mis-reportes')
  .then(res => res.json())
  .then(reportes => {
    const tbody = document.getElementById('tablaReportes');
    tbody.innerHTML = '';

    reportes.forEach(r => {
      tbody.innerHTML += `
        <tr>
          <td>${r.descripcion}</td>
          <td class="estado-${r.estadoActual}">
            ${r.estadoActual}
          </td>
          <td>${new Date(r.fechaReporte).toLocaleDateString()}</td>
          <td>
            <button onclick="verEstados('${r._id}')">
              Seguimiento
            </button>
          </td>
        </tr>
      `;
    });
  });

// Logout
function logout() {
  window.location.href = '/api/auth/logout';
}

// Ver historial
function verEstados(reporteId) {
  fetch(`/api/reportes/${reporteId}/estados`)
    .then(res => res.json())
    .then(estados => {
      let html = '';
      estados.forEach(e => {
        html += `
          <p>
            <strong>${e.estado}</strong><br>
            ${new Date(e.fecha).toLocaleString()}<br>
            ${e.nota || ''}
          </p>
          <hr>
        `;
      });

      document.getElementById('modalEstados').innerHTML = html;
      document.getElementById('modal').style.display = 'block';
    });
}

function cerrarModal() {
  document.getElementById('modal').style.display = 'none';
}


