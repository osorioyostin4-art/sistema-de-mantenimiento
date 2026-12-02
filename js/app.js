let solicitudes = [];

const inputCodigo = document.getElementById("codiwcgo");
const inputNombre = document.getElementById("nombre-equipo");
const selectTipo = document.getElementById("tipo-equipo");
const inputHoras = document.getElementById("horas");
const inputNivel = document.getElementById("nivel");
const btnRegistrar = document.getElementById("registrar");

const selectFiltroPrioridad = document.getElementById("consulta-prioridad");
const inputBuscarCodigo = document.getElementById("consulta-id");
const btnBuscar = document.querySelector(".buscar");

const tablaSolicitudes = document.getElementById("tabla-solicitudes");
const divResumenEquipos = document.getElementById("resumen");
const divInforme1 = document.getElementById("informe");
const divInforme2 = document.getElementById("informe2");
const btnLimpiar = document.getElementById("limpiar");

function obtenerTarifa(tipo) {
    switch (tipo) {
        case "computador":
            return 30000;
        case "portatil":
            return 35000;
        case "impresora":
            return 25000;
        case "equipo-red":
            return 40000;
        case "servidor":
            return 60000;
        default:
            return 0;
    }
}

function determinarPrioridad(nivel) {
    if (nivel === 1 || nivel === 2) {
        return "Bajo";
    } else if (nivel === 3) {
        return "Medio";
    } else {
        return "Alto";
    }
}

function calcularCosto(horas, tarifa, prioridad) {
    let costoBase = horas * tarifa;
    if (prioridad === "Alto") {
        return costoBase * 1.15;
    }
    return costoBase;
}

function formatearMoneda(valor) {
    return "$" + valor.toLocaleString("es-CO");
}

function validarDatos(codigo, nombre, tipo, horasTexto, nivelTexto) {
    if (codigo === "" || nombre === "" || tipo === "" || horasTexto === "" || nivelTexto === "") {
        alert("Todos los campos son obligatorios.");
        return false;
    }

  
    let duplicado = solicitudes.find(function (sol) {
        return sol.codigo === codigo;
    });

    if (duplicado) {
        alert("El código '" + codigo + "' ya está registrado.");
        return false;
    }

    let horas = Number(horasTexto);
    if (isNaN(horas) || horas <= 0 || !Number.isInteger(horas)) {
        alert("Las horas estimadas deben ser un número entero mayor que cero.");
        return false;
    }

    let nivel = Number(nivelTexto);
    if (isNaN(nivel) || nivel < 1 || nivel > 5 || !Number.isInteger(nivel)) {
        alert("El nivel de afectación debe ser un número entero entre 1 y 5.");
        return false;
    }

    return true;
}

function mostrarTabla(lista) {
    tablaSolicitudes.innerHTML = "";

    if (lista.length === 0) {
        let filaVacia = document.createElement("tr");
        filaVacia.innerHTML = '<td colspan="5">No hay solicitudes para mostrar.</td>';
        tablaSolicitudes.appendChild(filaVacia);
        return;
    }

    for (let i = 0; i < lista.length; i++) {
        let sol = lista[i];
        let fila = document.createElement("tr");

        fila.innerHTML =
            "<td>" + sol.codigo + "</td>" +
            "<td>" + sol.nombre + " (" + sol.tipoTexto + ")</td>" +
            "<td>" + sol.horas + "</td>" +
            "<td><strong>" + sol.prioridad + "</strong></td>" +
            "<td>" + formatearMoneda(sol.costo) + "</td>";

        tablaSolicitudes.appendChild(fila);
    }
}

function actualizarEquiposRegistrados() {
    if (solicitudes.length === 0) {
        divResumenEquipos.textContent = "No hay equipos registrados.";
        return;
    }

    let nombres = solicitudes.map(function (sol) {
        return sol.nombre;
    });

    divResumenEquipos.textContent = nombres.join(", ");
}

function actualizarResumenGeneral() {
    let totalSolicitudes = solicitudes.length;
    let prioridadAlta = 0;
    let totalHoras = 0;
    let costoTotal = 0;

    for (let i = 0; i < solicitudes.length; i++) {
        let actual = solicitudes[i];

        if (actual.prioridad === "Alto") {
            prioridadAlta++;
        }
        totalHoras += actual.horas;
        costoTotal += actual.costo;
    }

    divInforme1.innerHTML =
        '<p>Solicitudes: <span class="morado-destacado">' + totalSolicitudes + '</span></p>' +
        '<p>Prioridad alta: <span class="morado-destacado">' + prioridadAlta + '</span></p>';

    divInforme2.innerHTML =
        '<p>Horas estimadas: <span class="morado-destacado">' + totalHoras + '</span></p>' +
        '<p><span class="morado-destacado">Total: ' + formatearMoneda(costoTotal) + '</span></p>';
}

function registrarSolicitud() {
    let codigo = inputCodigo.value.trim().toUpperCase();
    let nombre = inputNombre.value.trim();
    let tipo = selectTipo.value;
    let horasTexto = inputHoras.value.trim();
    let nivelTexto = inputNivel.value.trim();

    if (!validarDatos(codigo, nombre, tipo, horasTexto, nivelTexto)) {
        return;
    }

    let horas = Number(horasTexto);
    let nivel = Number(nivelTexto);
    let tarifa = obtenerTarifa(tipo);
    let prioridad = determinarPrioridad(nivel);
    let costo = calcularCosto(horas, tarifa, prioridad);
    let tipoTexto = selectTipo.options[selectTipo.selectedIndex].text;

    let nuevaSolicitud = {
        codigo: codigo,
        nombre: nombre,
        tipo: tipo,
        tipoTexto: tipoTexto,
        horas: horas,
        nivel: nivel,
        prioridad: prioridad,
        costo: costo
    };

    solicitudes.push(nuevaSolicitud);

    inputCodigo.value = "";
    inputNombre.value = "";
    selectTipo.value = "";
    inputHoras.value = "";
    inputNivel.value = "";
    selectFiltroPrioridad.value = "todas";

    mostrarTabla(solicitudes);
    actualizarEquiposRegistrados();
    actualizarResumenGeneral();
}

function filtrarSolicitudes() {
    let filtro = selectFiltroPrioridad.value;

    if (filtro === "" || filtro === "todas") {
        mostrarTabla(solicitudes);
        return;
    }

    let filtradas = solicitudes.filter(function (sol) {
        return sol.prioridad.toLowerCase() === filtro.toLowerCase();
    });

    mostrarTabla(filtradas);
}

function buscarSolicitud() {
    let codigoBuscado = inputBuscarCodigo.value.trim().toUpperCase();

    if (codigoBuscado === "") {
        alert("Escribe un código para buscar.");
        return;
    }

    let encontrada = solicitudes.find(function (sol) {
        return sol.codigo === codigoBuscado;
    });

    if (encontrada) {
        mostrarTabla([encontrada]);
    } else {
        alert("No se encontró ninguna solicitud con el código '" + codigoBuscado + "'.");
        mostrarTabla([]);
    }
}

function limpiarRegistros() {
    solicitudes = [];
    inputCodigo.value = "";
    inputNombre.value = "";
    selectTipo.value = "";
    inputHoras.value = "";
    inputNivel.value = "";
    inputBuscarCodigo.value = "";
    selectFiltroPrioridad.value = "";

    mostrarTabla(solicitudes);
    actualizarEquiposRegistrados();
    actualizarResumenGeneral();
}

btnRegistrar.addEventListener("click", registrarSolicitud);
selectFiltroPrioridad.addEventListener("change", filtrarSolicitudes);
btnBuscar.addEventListener("click", buscarSolicitud);
btnLimpiar.addEventListener("click", limpiarRegistros);

mostrarTabla(solicitudes);
actualizarEquiposRegistrados();

 



