Sistema de Mantenimiento

Aplicación web desarrollada en HTML, CSS y JavaScript puro para la gestión, cálculo de costos y seguimiento de solicitudes de mantenimiento de equipos tecnológicos.

Aprendices

    Yostin Mira Osorio

    Diego Perez Jimenez

    Duvan Andres Perea Lozano

Descripción del Flujo del Sistema

El sistema opera en memoria mediante una interfaz interactiva dividida en cuatro etapas principales:

1.   Captura y Validación de Datos: El usuario ingresa los detalles de la solicitud en el formulario inicial. Antes de guardar, el sistema verifica que ningún campo esté vacío, que el código del equipo no esté duplicado y que tanto las horas como el nivel de afectación sean números enteros válidos.

2.   Procesamiento y Cálculo: Al validar los datos, el sistema asigna una tarifa por hora según el tipo de equipo, determina la prioridad basándose en el nivel de afectación y calcula el costo total aplicando recargos si corresponde.

3.   Almacenamiento y Visualización: La solicitud procesada se almacena en el arreglo global solicitudes, se limpian los campos del formulario y se actualiza automáticamente la tabla principal, la lista de equipos y los indicadores del resumen general.

4.   Consulta y Gestión: El usuario puede filtrar los registros visibles por nivel de prioridad, realizar búsquedas exactas por código o reiniciar completamente el estado de la aplicación eliminando todos los registros.

Funcionalidades Principales

1. Registro de Solicitudes

    Campos requeridos: Código único (convertido automáticamente a mayúsculas), nombre del equipo, tipo de equipo, horas estimadas y nivel de afectación (escala del 1 al 5).

Validación de integridad: Impide registrar códigos repetidos y asegura valores numéricos enteros positivos.

2. Lógica de Negocio (Tarifas, Prioridad y Costos)

Tarifas por hora según el tipo de equipo:

    Computador de escritorio: $30.000

    Computador portátil: $35.000

    Impresora: $25.000

    Equipo de red: $40.000

    Servidor: $60.000

Clasificación de Prioridad:

    Niveles 1 y 2 -> Bajo

    Nivel 3 -> Medio

    Niveles 4 y 5 -> Alto

Cálculo de Costo: Multiplica las horas estimadas por la tarifa del equipo. Si la prioridad resultante es Alto, se aplica un recargo adicional del $15\%$ sobre el costo base:  Costo Final= (Horas x Tarifa) x 1.15


3. Consulta y Filtrado
    Filtro por prioridad: Permite visualizar dinámicamente en la tabla solo las solicitudes de prioridad Bajo, Medio, Alto o mostrar Todas.

    Búsqueda por código: Localiza una solicitud específica ingresando su identificador exacto y muestra el resultado de forma aislada en la tabla.

4. Reportes en Tiempo Real y Limpieza

Equipos registrados: Muestra un listado continuo con los nombres de todos los equipos ingresados hasta el momento.

Resumen general: Calcula y actualiza automáticamente el total de solicitudes, la cantidad de solicitudes de prioridad alta, la sumatoria de horas estimadas y el costo total acumulado (formateado en pesos colombianos).

Limpiar registros: Restablece el arreglo de solicitudes, limpia todos los campos de entrada/búsqueda y reinicia los contadores a cero.