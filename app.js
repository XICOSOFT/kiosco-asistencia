// Variable global para sincronizar el dropdown de empleados con las geocercas
let sucursalesCatalogo = [];

/**
 * Llena el dropdown #new-emp-sucursal con las sucursales registradas en Geocercas.
 * Si se está editando un empleado con una sucursal anterior no listada, la preserva como opción.
 */
function poblarSelectSucursales(valorSeleccionado = "") {
  const select = document.getElementById("new-emp-sucursal");
  if (!select) return;

  const nombres = [];
  (sucursalesCatalogo || []).forEach(s => {
    const nombre = String(s.nombre || s.sucursal || "").trim();
    if (nombre && !nombres.includes(nombre)) nombres.push(nombre);
  });

  if (nombres.length === 0) nombres.push("Matriz");

  const actual = String(valorSeleccionado || "").trim();
  if (actual && !nombres.includes(actual)) {
    nombres.unshift(actual);
  }

  select.innerHTML = nombres
    .map(n => `<option value="${n.replace(/"/g, '&quot;')}">${n}</option>`)
    .join("");

  if (actual) {
    select.value = actual;
  }
}

/**
 * Renderiza la tabla #table-sucursales en Turnos, Geocercas y Ley CON botón Editar.
 * Llama a esta función cada vez que cargues la configuración de la empresa.
 */
function renderTablaSucursales(sucursales) {
  sucursalesCatalogo = Array.isArray(sucursales) ? sucursales : [];
  poblarSelectSucursales();

  const tbody = document.getElementById("table-sucursales");
  if (!tbody) return;

  if (sucursalesCatalogo.length === 0) {
    tbody.innerHTML = `<tr><td colspan="4" class="p-3 text-center text-gray-400">Sin sucursales registradas aún.</td></tr>`;
    return;
  }

  tbody.innerHTML = sucursalesCatalogo.map((s, idx) => {
    const nombre = String(s.nombre || s.sucursal || "");
    const lat = s.lat ?? s.latitud ?? "";
    const lng = s.lng ?? s.longitud ?? "";
    const radio = s.radio ?? s.radioMetros ?? 150;
    return `
      <tr class="border-b hover:bg-gray-50">
        <td class="p-2 font-bold text-gray-800">${nombre}</td>
        <td class="p-2 font-mono text-[11px] text-gray-600">${lat}, ${lng}</td>
        <td class="p-2 text-gray-700">${radio} m</td>
        <td class="p-2 text-right">
          <button onclick="editarSucursalPorIndice(${idx})"
                  class="bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 px-2.5 py-1 rounded font-bold text-[11px] transition">
            ✏️ Editar
          </button>
        </td>
      </tr>
    `;
  }).join("");
}

/**
 * Carga los datos de la sucursal seleccionada en el formulario para editarla en el dashboard.
 */
function editarSucursalPorIndice(idx) {
  const s = sucursalesCatalogo[idx];
  if (!s) return;

  const nombre = String(s.nombre || s.sucursal || "").trim();
  document.getElementById("cfg-suc-original").value = nombre;
  document.getElementById("cfg-suc-nombre").value = nombre;
  document.getElementById("cfg-suc-lat").value = s.lat ?? s.latitud ?? "";
  document.getElementById("cfg-suc-lng").value = s.lng ?? s.longitud ?? "";
  document.getElementById("cfg-suc-radio").value = s.radio ?? s.radioMetros ?? 150;

  document.getElementById("cfg-suc-edit-badge").classList.remove("hidden");
  document.getElementById("btn-cancelar-suc").classList.remove("hidden");
  document.getElementById("btn-guardar-suc").textContent = "Actualizar Geocerca";

  document.getElementById("cfg-suc-nombre").focus();
}

/**
 * Sale del modo edición y limpia el formulario de geocercas.
 */
function cancelarEdicionSucursal() {
  document.getElementById("cfg-suc-original").value = "";
  document.getElementById("cfg-suc-nombre").value = "";
  document.getElementById("cfg-suc-lat").value = "";
  document.getElementById("cfg-suc-lng").value = "";
  document.getElementById("cfg-suc-radio").value = 150;

  document.getElementById("cfg-suc-edit-badge").classList.add("hidden");
  document.getElementById("btn-cancelar-suc").classList.add("hidden");
  document.getElementById("btn-guardar-suc").textContent = "Guardar Geocerca";
}
