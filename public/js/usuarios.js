const tabla = document.getElementById('tabla-usuarios');
const filtroInput = document.getElementById('filtro-nombre');
const btnFiltrar = document.getElementById('btn-filtrar');
const btnDetalle = document.getElementById('btn-detalle');
const btnVolver = document.getElementById('btn-volver');
const panelDetalle = document.getElementById('panel-detalle');

let usuarios = [];
let idSeleccionado = null;

function renderTabla(lista) {
  tabla.innerHTML = '';
  lista.forEach(u => {
    const tr = document.createElement('tr');
    tr.dataset.id = u.id;
    tr.innerHTML = `<td>${u.id}</td><td>${u.nombre}</td>`;
    tr.addEventListener('click', () => seleccionarFila(tr, u.id));
    tabla.appendChild(tr);
  });
}

function seleccionarFila(tr, id) {
  document.querySelectorAll('#tabla-usuarios tr').forEach(row => row.classList.remove('selected'));
  tr.classList.add('selected');
  idSeleccionado = id;
  btnDetalle.disabled = false;
  panelDetalle.classList.remove('visible');
}

async function cargarUsuarios() {
  const res = await fetch('/api/v1/usuarios');
  const body = await res.json();
  usuarios = body.data || [];
  renderTabla(usuarios);
}

btnFiltrar.addEventListener('click', () => {
  const texto = filtroInput.value.trim().toLowerCase();
  const filtrados = usuarios.filter(u => u.nombre.toLowerCase().includes(texto));
  renderTabla(filtrados);
  btnDetalle.disabled = true;
  panelDetalle.classList.remove('visible');
});

filtroInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') btnFiltrar.click();
});

btnDetalle.addEventListener('click', async () => {
  if (idSeleccionado == null) return;
  const res = await fetch(`/api/v1/usuarios/${idSeleccionado}`);
  const body = await res.json();
  panelDetalle.textContent = `HTTP ${res.status}\n${JSON.stringify(body, null, 2)}`;
  panelDetalle.classList.toggle('error', !body.ok);
  panelDetalle.classList.add('visible');
});

btnVolver.addEventListener('click', () => {
  window.location.href = 'index.html';
});

cargarUsuarios();
