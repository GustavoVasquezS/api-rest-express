const tabla = document.getElementById('tabla-productos');
const btnDetalle = document.getElementById('btn-detalle');
const btnVolver = document.getElementById('btn-volver');
const panelDetalle = document.getElementById('panel-detalle');

const formatoPrecio = new Intl.NumberFormat('es-CL');

let idSeleccionado = null;

function renderTabla(lista) {
  tabla.innerHTML = '';
  lista.forEach(p => {
    const tr = document.createElement('tr');
    tr.dataset.id = p.id;
    tr.innerHTML = `<td>${p.id}</td><td>${p.nombre}</td><td>${formatoPrecio.format(p.precio)}</td>`;
    tr.addEventListener('click', () => seleccionarFila(tr, p.id));
    tabla.appendChild(tr);
  });
}

function seleccionarFila(tr, id) {
  document.querySelectorAll('#tabla-productos tr').forEach(row => row.classList.remove('selected'));
  tr.classList.add('selected');
  idSeleccionado = id;
  btnDetalle.disabled = false;
  panelDetalle.classList.remove('visible');
}

async function cargarProductos() {
  const res = await fetch('/api/v1/productos');
  const body = await res.json();
  renderTabla(body.data || []);
}

btnDetalle.addEventListener('click', async () => {
  if (idSeleccionado == null) return;
  const res = await fetch(`/api/v1/productos/${idSeleccionado}`);
  const body = await res.json();
  panelDetalle.textContent = `HTTP ${res.status}\n${JSON.stringify(body, null, 2)}`;
  panelDetalle.classList.toggle('error', !body.ok);
  panelDetalle.classList.add('visible');
});

btnVolver.addEventListener('click', () => {
  window.location.href = 'index.html';
});

cargarProductos();
