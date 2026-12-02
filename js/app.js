let solicitudes = [];

const formulario = document.getElementById("formulario");
const inputCodigo = document.getElementById("codigo");
const inputNombreEquipo = document.getElementById("nombre-equipo");
const selectTipoEquipo = document.getElementById("tipo-equipo");
const inputHoras = document.getElementById("horas");
const selectNivel = document.getElementById("nivel");

const selectConsultaPrioridad = document.getElementById("consulta-prioridad");
const inputConsultaId = document.getElementById("consulta-id");
const btnBuscar = document.querySelector(".buscar");
const tablaSolicitudes = document.getElementById("tabla-solicitudes");

const divResumen = document.getElementById("resumen");
const divInforme = document.getElementById("informe");
const divInforme2 = document.getElementById("informe2");
const btnLimpiar = document.getElementById("limpiar");

function renderizarTabla(lista) {
  tablaSolicitudes.innerHTML = "";

  if (lista.length === 0) {
    tablaSolicitudes.innerHTML = `
      <tr>
        <td colspan="5">No hay solicitudes para mostrar.</td>
      </tr>
    `;
    return;
  }

  lista.forEach(function (solicitud) {
    tablaSolicitudes.innerHTML += `
      <tr>
        <td>${solicitud.codigo}</td>
        <td>${solicitud.nombreEquipo}</td>
        <td>${solicitud.horas}</td>
        <td>${solicitud.prioridad}</td>
        <td>$${solicitud.costoFinal.toLocaleString("es-CO")}</td>
      </tr>
    `;
  });
}

function renderizarResumen() {
  if (solicitudes.length === 0) {
    divResumen.innerHTML = `<p>No hay equipos registrados.</p>`;
    return;
  }

  const nombresSolicitudes = solicitudes.map(function (solicitud) {
    return solicitud.nombreEquipo;
  });

  divResumen.innerHTML = `<p>${nombresSolicitudes.join(", ")}</p>`;
}

function actualizarInforme() {
  let totalSolicitudes = solicitudes.length;
  let totalAlta = 0;
  let totalHoras = 0;
  let totalCosto = 0;

  for (let i = 0; i < solicitudes.length; i++) {
    if (solicitudes[i].prioridad === "alto") {
      totalAlta++;
    }
    totalHoras += solicitudes[i].horas;
    totalCosto += solicitudes[i].costoFinal;
  }

  divInforme.innerHTML = `
    <p>Solicitudes: <span class="morado-destacado">${totalSolicitudes}</span></p>
    <p>Prioridad alta: <span class="morado-destacado">${totalAlta}</span></p>
  `;

  divInforme2.innerHTML = `
    <p>Horas estimadas: <span class="morado-destacado">${totalHoras}</span></p>
    <p><span class="morado-destacado">Total: $${totalCosto.toLocaleString("es-CO")}</span></p>
  `;
}

formulario.addEventListener("submit", function (event) {
  event.preventDefault();

  let codigo = inputCodigo.value.trim();
  let nombreEquipo = inputNombreEquipo.value.trim();
  let tipoEquipo = selectTipoEquipo.value;
  let horas = Number(inputHoras.value);
  let nivel = Number(selectNivel.value);

  if (
    codigo === "" ||
    nombreEquipo === "" ||
    tipoEquipo === "" ||
    inputHoras.value === "" ||
    selectNivel.value === ""
  ) {
    alert("Todos los campos son obligatorios.");
    return;
  }

  const solicitudEncontrada = solicitudes.find(function (solicitud) {
    return solicitud.codigo.toLowerCase() === codigo.toLowerCase();
  });

  if (solicitudEncontrada) {
    alert("El código ingresado ya existe. Por favor, ingresa uno diferente.");
    return;
  }

  if (horas <= 0 || !Number.isInteger(horas)) {
    alert("Las horas estimadas deben ser un número entero mayor a 0.");
    return;
  }

  let prioridad = "";
  switch (nivel) {
    case 1:
    case 2:
      prioridad = "bajo";
      break;
    case 3:
      prioridad = "medio";
      break;
    case 4:
    case 5:
      prioridad = "alto";
      break;
    default:
      alert("Nivel no válido.");
      return;
  }

  let costoBase = 0;
  switch (tipoEquipo) {
    case "computador":
      costoBase = horas * 30000;
      break;
    case "portatil":
      costoBase = horas * 35000;
      break;
    case "impresora":
      costoBase = horas * 25000;
      break;
    case "equipo-red":
      costoBase = horas * 40000;
      break;
    case "servidor":
      costoBase = horas * 60000;
      break;
    default:
      alert("Tipo de equipo no válido.");
      return;
  }

  let costoFinal = 0;
  switch (prioridad) {
    case "bajo":
    case "medio":
      costoFinal = costoBase;
      break;
    case "alto":
      costoFinal = costoBase * 1.15;
      break;
  }

  const nuevaSolicitud = {
    codigo: codigo,
    nombreEquipo: nombreEquipo,
    tipoDeEquipo: tipoEquipo,
    horas: horas,
    nivel: nivel,
    prioridad: prioridad,
    costoFinal: costoFinal
  };

  solicitudes.push(nuevaSolicitud);

  formulario.reset();
  selectConsultaPrioridad.value = "todas";

  renderizarTabla(solicitudes);
  renderizarResumen();
  actualizarInforme();
});

btnBuscar.addEventListener("click", function () {
  const prioridadSeleccionada = selectConsultaPrioridad.value;
  const codigoBuscado = inputConsultaId.value.trim().toLowerCase();

  if (codigoBuscado !== "") {
    const encontrada = solicitudes.find(function (solicitud) {
      const coincideCodigo = solicitud.codigo.toLowerCase() === codigoBuscado;
      const coincidePrioridad =
        prioridadSeleccionada === "" ||
        prioridadSeleccionada === "todas" ||
        solicitud.prioridad === prioridadSeleccionada;

      return coincideCodigo && coincidePrioridad;
    });

    if (encontrada) {
      renderizarTabla([encontrada]);
    } else {
      alert("No se encontró ninguna solicitud con ese código.");
      renderizarTabla([]);
    }
    return;
  }

  const filtradas = solicitudes.filter(function (solicitud) {
    return (
      prioridadSeleccionada === "" ||
      prioridadSeleccionada === "todas" ||
      solicitud.prioridad === prioridadSeleccionada
    );
  });

  renderizarTabla(filtradas);
});

selectConsultaPrioridad.addEventListener("change", function () {
  const prioridadSeleccionada = selectConsultaPrioridad.value;

  const filtradas = solicitudes.filter(function (solicitud) {
    return (
      prioridadSeleccionada === "" ||
      prioridadSeleccionada === "todas" ||
      solicitud.prioridad === prioridadSeleccionada
    );
  });

  renderizarTabla(filtradas);
});

btnLimpiar.addEventListener("click", function () {
  solicitudes = [];
  formulario.reset();
  inputConsultaId.value = "";
  selectConsultaPrioridad.value = "todas";

  renderizarTabla(solicitudes);
  renderizarResumen();
  actualizarInforme();
});

renderizarTabla(solicitudes);
renderizarResumen();
actualizarInforme();

 



