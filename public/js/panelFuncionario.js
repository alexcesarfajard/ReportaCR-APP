let reporteActual = null;

// Mostrar usuario
fetch('/api/auth/me')
  .then(res => res.json())
  .then(u => {
    document.getElementById('usuarioNombre')
      .innerText = `Funcionario: ${u.nombre}`;
  });

// Cargar reportes
fetch('/api/reportes')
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
          <td>${r.prioridad}</td>
          <td>
            <button onclick="abrirModal('${r._id}', '${r.estadoActual}')">
              Cambiar estado
            </button>
          </td>
        </tr>
      `;
    });
  });

function abrirModal(id, estado) {
  reporteActual = id;
  document.getElementById('nuevoEstado').value = estado;
  document.getElementById('nota').value = '';
  document.getElementById('modal').style.display = 'flex';
}

function cerrarModal() {
  document.getElementById('modal').style.display = 'none';
}

function guardarEstado() {
  const estado = document.getElementById('nuevoEstado').value;
  const nota = document.getElementById('nota').value;

  fetch(`/api/reportes/${reporteActual}/estado`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ estado, nota })
  })
  .then(() => location.reload());
}

function logout() {
  window.location.href = '/api/auth/logout';
}


