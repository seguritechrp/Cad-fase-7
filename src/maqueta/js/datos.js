/**
 * Datos de ejemplo de la maqueta (inventados).
 * Listado copiado del Figma "Listado de incidentes (actual)" (377:102811).
 * prioridad: color del folio (alta = rojo, media = amarillo, baja = verde en Figma).
 * llamante: null cuando el incidente no tiene número (en Figma la tabla muestra "--").
 * Los datos de la tarjeta del folio (HU07 · 02, Figma 228:101962) son inventados salvo los del folio
 * 2600001112, que son los del diseño: origen, entreCalles, latitud, longitud, sector, subcentro, hechos
 * (fecha/hora de los hechos; la de creación es "fecha") y tiempo (cronómetro del folio). El catálogo
 * real de orígenes está pendiente (contexto §0, HU07). mapa = posición del marcador del folio en el
 * mapa, en % del ancho y del alto de la zona central.
 * Vista previa del folio (fila 06 · 02, Figma 24:7595), también inventados salvo la descripción de
 * 2600001112: descripcion, asignadas (posiciones en "corporaciones") y asociados (folios). El seguimiento
 * se arma con "seguimientoEtapas" y las dos primeras corporaciones asignadas.
 */
window.F7 = {
    datos: {
        nombresPrioridad: { alta: "Prioridad alta", media: "Prioridad media", baja: "Prioridad baja" },
        incidentes: [
            {
                folio: "2600001114",
                prioridad: "media",
                tipo: "ABANDONO DE PERSONA",
                llamante: "5584446481 / MÓVIL",
                direccion: "CARRETERA ACTOPAN-PACHUCA, BENITO JUAREZ, ACTOPAN, HIDALGO, CP 42505",
                fecha: "30-11-2026 / 16:05:28 hrs",
                origen: "Llamada al 911",
                entreCalles: "CALLE HIDALGO Y CALLE MORELOS",
                latitud: "20.28163",
                longitud: "-98.99372",
                sector: "ACTOPAN",
                subcentro: "ACTOPAN",
                hechos: "30-11-2026 / 16:01:10 hrs",
                tiempo: "00:03:42",
                mapa: { x: 26, y: 46 },
                descripcion: "Se reporta a una persona adulta mayor sola sobre el acotamiento de la carretera, desorientada y sin identificación.",
                asignadas: [2, 4],
                asociados: ["2600001113"],
                icono: "fa-location-dot"
            },
            {
                folio: "2600001113",
                prioridad: "alta",
                tipo: "ACCIDENTE DE MOTOCICLETA CON FALLECIDO",
                llamante: "5584446481 / MÓVIL",
                direccion: "CARRETERA ACTOPAN-PACHUCA, BENITO JUAREZ, ACTOPAN, HIDALGO, CP 42505",
                fecha: "30-11-2026 / 14:43:36 hrs",
                origen: "Llamada al 911",
                entreCalles: "CALLE JUAREZ Y CALLE ALLENDE",
                latitud: "20.27940",
                longitud: "-98.99805",
                sector: "ACTOPAN",
                subcentro: "ACTOPAN",
                hechos: "30-11-2026 / 14:39:02 hrs",
                tiempo: "00:12:18",
                mapa: { x: 71, y: 38 },
                descripcion: "Motociclista accidentado en el kilómetro 12; un testigo indica que no responde y que hay tránsito detenido.",
                asignadas: [2, 0, 3],
                asociados: ["2600001114"],
                icono: "fa-location-dot"
            },
            {
                folio: "2600001112",
                prioridad: "baja",
                tipo: "ABUSO DE CONFIANZA",
                llamante: null,
                direccion: "55, 18 DE MARZO, PACHUCA DE SOTO, HIDALGO",
                fecha: "30-11-2026 / 14:15:04 hrs",
                origen: "Botón de pánico App móvil",
                entreCalles: "",
                latitud: "20.100911660470533",
                longitud: "-98.7479524705129",
                sector: "PACHUCA_DE_SOTO",
                subcentro: "PACHUCA DE SOTO",
                hechos: "30-11-2026 / 14:15:04 hrs",
                tiempo: "00:00:09",
                mapa: { x: 57, y: 40 },
                descripcion: "Reportante indica que una persona se está ahogando con comida en su domicilio y no puede respirar.",
                asignadas: [2, 0],
                asociados: [],
                icono: "fa-mobile-screen-button"
            },
            {
                folio: "2600001110",
                prioridad: "media",
                tipo: "ABUSO DE AUTORIDAD",
                llamante: "00-0000-00",
                direccion: "CENTRO SICT HIDALGO, VENTA PRIETA, PACHUCA DE SOTO, HIDALGO, CP 42083",
                fecha: "30-11-2026 / 10:35:50 hrs",
                origen: "Denuncia ciudadana",
                entreCalles: "AV. FELIPE ANGELES Y CALLE 5 DE MAYO",
                latitud: "20.08215",
                longitud: "-98.72936",
                sector: "VENTA PRIETA",
                subcentro: "PACHUCA DE SOTO",
                hechos: "30-11-2026 / 10:31:44 hrs",
                tiempo: "00:25:07",
                mapa: { x: 31, y: 72 },
                descripcion: "Ciudadano denuncia que un elemento de seguridad le solicitó dinero para no levantar una infracción.",
                asignadas: [2, 3],
                asociados: [],
                icono: "fa-child"
            },
            {
                folio: "2600001109",
                prioridad: "alta",
                tipo: "ROBO EN TRANSPORTE PÚBLICO INDIVIDUAL CON VIOLENCIA - TAXI",
                llamante: null,
                direccion: "VVV, CAMPO SANTO, XOCHICOATLAN, HIDALGO",
                fecha: "30-11-2026 / 07:44:41 hrs",
                origen: "Alerta de la Secretaría de Seguridad",
                entreCalles: "CALLE 16 DE ENERO Y CALLE JUAREZ",
                latitud: "20.74102",
                longitud: "-98.60117",
                sector: "XOCHICOATLAN",
                subcentro: "HUEJUTLA",
                hechos: "30-11-2026 / 07:40:15 hrs",
                tiempo: "01:02:33",
                mapa: { x: 80, y: 66 },
                descripcion: "El conductor de un taxi reporta que dos sujetos armados lo despojaron de su unidad y de sus pertenencias.",
                asignadas: [2, 0, 5],
                asociados: [],
                sigla: "SES"
            },
            {
                folio: "2600001108",
                prioridad: "baja",
                tipo: "ABUSO DE CONFIANZA",
                llamante: null,
                direccion: "F, ACAYUCA CENTRO, ZAPOTLAN DE JUAREZ, HIDALGO",
                fecha: "30-11-2026 / 07:38:27 hrs",
                origen: "Denuncia ciudadana",
                entreCalles: "CALLE ALLENDE Y CALLE REFORMA",
                latitud: "19.84127",
                longitud: "-98.07650",
                sector: "ACAYUCA",
                subcentro: "APAN",
                hechos: "30-11-2026 / 07:35:50 hrs",
                tiempo: "00:07:56",
                mapa: { x: 22, y: 38 },
                descripcion: "Una persona refiere que le entregó dinero a un conocido para una compra y este dejó de contestarle.",
                asignadas: [2, 0],
                asociados: [],
                icono: "fa-child"
            },
            {
                folio: "2600001107",
                prioridad: "media",
                tipo: "ACCIDENTE FERROVIARIO SIN LESIONADOS - OTROS",
                llamante: "6346546345654",
                direccion: "CENTRO SICT HIDALGO, ACOYOTLA, TEPEHUACAN DE GUERRERO, HIDALGO, CP 42083",
                fecha: "30-11-2026 / 07:17:05 hrs",
                origen: "Reporte en mapa",
                entreCalles: "BLVD. NUEVO HIDALGO Y CALLE SAN JUAN",
                latitud: "20.55613",
                longitud: "-98.43872",
                sector: "ACOYOTLA",
                subcentro: "TULANCINGO",
                hechos: "30-11-2026 / 07:12:29 hrs",
                tiempo: "00:44:10",
                mapa: { x: 66, y: 84 },
                descripcion: "Un tren de carga se detuvo sobre el cruce vehicular sin personas lesionadas; el paso está bloqueado.",
                asignadas: [2, 4, 3],
                asociados: [],
                icono: "fa-map"
            },
            {
                folio: "2600001106",
                prioridad: "baja",
                tipo: "ABUSO DE CONFIANZA",
                llamante: null,
                direccion: "ZAPOTLAN, ZAPOTLAN DE JUAREZ CENTRO, ZAPOTLAN DE JUAREZ, HIDALGO",
                fecha: "27-11-2026 / 20:34:35 hrs",
                origen: "Denuncia ciudadana",
                entreCalles: "CALLE MINA Y CALLE LERDO",
                latitud: "19.79264",
                longitud: "-98.18457",
                sector: "ZAPOTLAN CENTRO",
                subcentro: "APAN",
                hechos: "27-11-2026 / 20:30:02 hrs",
                tiempo: "00:18:25",
                mapa: { x: 41, y: 86 },
                descripcion: "Reportante indica que un vecino se quedó con un vehículo que le dejó en resguardo y no lo devuelve.",
                asignadas: [2, 0],
                asociados: [],
                icono: "fa-child"
            }
        ],
        // Logotipos de "Asignar corporaciones" (2 filas de 10; logotipos en img/).
        corporaciones: [
            { nombre: "Secretaría de Seguridad Pública", logo: "img/escudo.png", razonamiento: "Es la corporación con unidades más cercanas y competencia en el tipo de incidente." },
            { nombre: "Corporación sin identificar", logo: "img/group326.svg", razonamiento: "Sin razonamiento registrado." },
            { nombre: "911", logo: "img/telefonos-911.png", razonamiento: "Recibió la llamada y coordina la atención de la emergencia." },
            { nombre: "Guardia Nacional", logo: "img/guardia-nacional.png", razonamiento: "Se suma por tratarse de una vía federal o por solicitud de apoyo." },
            { nombre: "Protección Civil", logo: "img/proteccion-civil.png", razonamiento: "Se asigna para atender riesgos a las personas y apoyo de rescate." },
            { nombre: "SEDENA", logo: "img/sedena.png", razonamiento: "Se asigna por la gravedad del evento y la zona donde ocurrió." },
            { nombre: "Policía Municipal", logo: "img/escudo.png", razonamiento: "Primer respondiente en el sector urbano." },
            { nombre: "Policía Estatal", logo: "img/escudo.png", razonamiento: "Apoyo estatal en la zona del reporte." },
            { nombre: "Cruz Roja", logo: "img/proteccion-civil.png", razonamiento: "Atención médica prehospitalaria." },
            { nombre: "Bomberos", logo: "img/proteccion-civil.png", razonamiento: "Atención de incendios y rescate." },
            { nombre: "Tránsito y Vialidad", logo: "img/escudo.png", razonamiento: "Control vial y atención de accidentes." },
            { nombre: "Fiscalía General", logo: "img/group326.svg", razonamiento: "Seguimiento ministerial del hecho." },
            { nombre: "Policía Cibernética", logo: "img/telefonos-911.png", razonamiento: "Atención de incidentes digitales." },
            { nombre: "Atención a Víctimas", logo: "img/telefonos-911.png", razonamiento: "Acompañamiento psicológico y jurídico." },
            { nombre: "Unidad de Género", logo: "img/escudo.png", razonamiento: "Atención especializada en violencia de género." },
            { nombre: "Rescate Urbano", logo: "img/proteccion-civil.png", razonamiento: "Apoyo de rescate en zona urbana." },
            { nombre: "Escuadrón Aéreo", logo: "img/sedena.png", razonamiento: "Reconocimiento y apoyo aéreo." },
            { nombre: "Policía Turística", logo: "img/guardia-nacional.png", razonamiento: "Apoyo en corredores turísticos." },
            { nombre: "C5 Videovigilancia", logo: "img/group326.svg", razonamiento: "Monitoreo de cámaras en la zona." },
            { nombre: "Locatel", logo: "img/telefonos-911.png", razonamiento: "Orientación y canalización ciudadana." }
        ],
        // Seguimiento de la vista previa (Figma 24:7595), del más reciente al más antiguo. corporacion = posición
        // dentro de "asignadas" del folio; llamada = lo generó la llamada (ícono de teléfono, sin logotipo).
        seguimientoEtapas: [
            { estatus: "Unidad en camino", hace: "Hace 30 segundos", corporacion: 0 },
            { estatus: "Asignado a {corporacion}", hace: "Hace 1 minuto", corporacion: 0 },
            { estatus: "Atendido por {corporacion}", hace: "Hace 2 minutos", corporacion: 1 },
            { estatus: "Asignado a {corporacion}", hace: "Hace 2 minutos", corporacion: 1 },
            { estatus: "Incidente generado", hace: "Hace 5 minutos", llamada: true }
        ],
        // Llamada en curso (Figma 377:97503, variantes de estado). Fecha fija: es un dato de ejemplo.
        llamada: {
            numero: "55 2891 8868",
            fecha: "04-12-2026 · 11:42:08 hrs",
            listaNegraPor: "Broma de niños",
            listaBlancaPor: "Número verificado · Dependencia",
            medidaCautelarPor: "Orden de protección vigente",
            // Pop-up ANI/ALI del marcador en el mapa (texto de Figma 377:103266)
            ubicacion: {
                direccion: "Abedules 73 Villas de San Javier.",
                ciudad: "Guanajuato, Guanajuato CP 00987",
                longitud: "1.70835",
                latitud: "-75.72428"
            },
            // Ubicación por defecto cuando no hay servicio ANI (ajustes 7c · 2)
            ubicacionDefault: {
                etiqueta: "Default",
                direccion: "Sin servicio ANI · Ubicación por defecto",
                ciudad: "Pachuca de Soto, Hidalgo CP 42000",
                longitud: "-98.75913",
                latitud: "20.10106"
            },
            // Últimos 5 folios procedentes del número que llama (7g · HU16–18.4, Figma 488:113730)
            ultimosFolios: [
                {
                    folio: "2600001155",
                    estatus: "abierto",
                    tipo: "NO IDENTIFICADA",
                    origen: "Alarma vecinal",
                    ubicacion: "Centro SICT Hidalgo s/n, entre Blvd. Felipe Ángeles y Calle 5 de Mayo, Col. Venta Prieta, Pachuca de Soto, Hidalgo · Lat 20.08215, Long -98.77124",
                    fecha: "10/12/2026 - 10:28:14 hrs",
                    fechaIso: "2026-12-10T10:28:14",
                    prioridad: "baja"
                },
                {
                    folio: "2600001149",
                    estatus: "despachado",
                    tipo: "ABANDONO DE PERSONA",
                    origen: "Alarma vecinal",
                    ubicacion: "Centro SICT Hidalgo DDD, entre Blvd. Felipe Ángeles y Av. Universidad, Col. Venta Prieta, Pachuca de Soto, Hidalgo · Lat 20.08240, Long -98.77098",
                    fecha: "07/12/2026 - 14:57:32 hrs",
                    fechaIso: "2026-12-07T14:57:32",
                    prioridad: "media"
                },
                {
                    folio: "2600001126",
                    estatus: "cerrado",
                    tipo: "ACCIDENTE ACUÁTICO CON LESIONADOS",
                    origen: "Llamada en la línea de emergencia",
                    ubicacion: "Calle Prueba 14, entre Av. Revolución y Calle Morelos, Col. La Moraleja, Pachuca de Soto, Hidalgo · Lat 20.09102, Long -98.76541",
                    fecha: "01/12/2026 - 10:37:05 hrs",
                    fechaIso: "2026-12-01T10:37:05",
                    prioridad: "alta"
                },
                {
                    folio: "2600001110",
                    estatus: "cerrado",
                    tipo: "ABUSO DE AUTORIDAD",
                    origen: "Alarma vecinal",
                    ubicacion: "Centro SICT Hidalgo s/n, entre Blvd. Felipe Ángeles y Calle 5 de Mayo, Col. Venta Prieta, Pachuca de Soto, Hidalgo · Lat 20.08215, Long -98.72936",
                    fecha: "30/11/2026 - 09:35:48 hrs",
                    fechaIso: "2026-11-30T09:35:48",
                    prioridad: "media"
                },
                {
                    folio: "2600001098",
                    estatus: "abierto",
                    tipo: "ROBO A CASA HABITACIÓN",
                    origen: "Llamada en la línea de emergencia",
                    ubicacion: "Calle Hidalgo 18, entre Calle Juárez y Calle Allende, Col. Periodistas, Pachuca de Soto, Hidalgo · Lat 20.11684, Long -98.73812",
                    fecha: "28/11/2026 - 21:14:20 hrs",
                    fechaIso: "2026-11-28T21:14:20",
                    prioridad: "alta"
                }
            ],
            // Últimos 5 folios generados dentro del radio configurado (HU16 · switch "Folios cercanos")
            foliosCercanos: [
                {
                    folio: "2600001161",
                    estatus: "despachado",
                    tipo: "ACCIDENTE VIAL CON LESIONADOS",
                    origen: "Llamada en la línea de emergencia",
                    ubicacion: "Blvd. Felipe Ángeles 1420, entre Av. del Palmar y Calle Reforma, Col. Venta Prieta, Pachuca de Soto, Hidalgo · Lat 20.08310, Long -98.77190",
                    fecha: "11/12/2026 - 11:18:45 hrs",
                    fechaIso: "2026-12-11T11:18:45",
                    prioridad: "alta"
                },
                {
                    folio: "2600001158",
                    estatus: "abierto",
                    tipo: "RIÑA",
                    origen: "Botón de pánico",
                    ubicacion: "Av. Revolución 305, entre Calle 16 de Enero y Calle Guerrero, Col. Periodistas, Pachuca de Soto, Hidalgo · Lat 20.11520, Long -98.73640",
                    fecha: "10/12/2026 - 19:42:11 hrs",
                    fechaIso: "2026-12-10T19:42:11",
                    prioridad: "media"
                },
                {
                    folio: "2600001155",
                    estatus: "abierto",
                    tipo: "NO IDENTIFICADA",
                    origen: "Alarma vecinal",
                    ubicacion: "Centro SICT Hidalgo s/n, entre Blvd. Felipe Ángeles y Calle 5 de Mayo, Col. Venta Prieta, Pachuca de Soto, Hidalgo · Lat 20.08215, Long -98.77124",
                    fecha: "10/12/2026 - 10:28:14 hrs",
                    fechaIso: "2026-12-10T10:28:14",
                    prioridad: "baja"
                },
                {
                    folio: "2600001151",
                    estatus: "cerrado",
                    tipo: "VEHÍCULO ABANDONADO",
                    origen: "Llamada en la línea de emergencia",
                    ubicacion: "Calle Morelos 88, entre Calle Matamoros y Calle Allende, Col. Centro, Pachuca de Soto, Hidalgo · Lat 20.12290, Long -98.73210",
                    fecha: "08/12/2026 - 08:15:39 hrs",
                    fechaIso: "2026-12-08T08:15:39",
                    prioridad: "media"
                },
                {
                    folio: "2600001144",
                    estatus: "cerrado",
                    tipo: "INCENDIO DE CASA HABITACIÓN",
                    origen: "Llamada en la línea de emergencia",
                    ubicacion: "Calle Pino Suárez 412, entre Calle Juárez y Calle Zaragoza, Col. Santa Julia, Pachuca de Soto, Hidalgo · Lat 20.10455, Long -98.75830",
                    fecha: "05/12/2026 - 22:09:50 hrs",
                    fechaIso: "2026-12-05T22:09:50",
                    prioridad: "alta"
                }
            ],
            // Motivos de "No procedente": 20 en 2 filas de 10 (ajustes 7c · 2). Los primeros 7 son del Figma;
            // los 13 adicionales son ejemplos de operación 911 con íconos de Font Awesome 6.4.0.
            motivos: [
                { id: "broma-ninos", nombre: "Broma de niños", icono: "fa-child" },
                { id: "llamada-prueba", nombre: "Llamada de prueba", icono: "fa-vial" },
                { id: "llamada-incompleta", nombre: "Llamada incompleta", icono: "fa-circle-half-stroke" },
                { id: "llamada-muda", nombre: "Llamada muda", icono: "fa-microphone-slash" },
                { id: "transferencia-perdida", nombre: "Transferencia perdida", icono: "fa-phone-slash" },
                { id: "insultos", nombre: "Insultos", icono: "fa-face-angry" },
                { id: "broma-adolescentes", nombre: "Broma adolescentes", icono: "fa-person" },
                { id: "llamada-cortada", nombre: "Llamada cortada", icono: "fa-phone-flip" },
                { id: "error-marcacion", nombre: "Error de marcación", icono: "fa-hashtag" },
                { id: "info-general", nombre: "Información general", icono: "fa-circle-info" },
                { id: "sin-respuesta", nombre: "Sin respuesta", icono: "fa-ear-deaf" },
                { id: "buzon-voz", nombre: "Buzón de voz", icono: "fa-voicemail" },
                { id: "consulta-tramite", nombre: "Consulta de trámite", icono: "fa-file-lines" },
                { id: "duplicada", nombre: "Llamada duplicada", icono: "fa-clone" },
                { id: "falsa-alarma", nombre: "Falsa alarma", icono: "fa-bell-slash" },
                { id: "ruido-fondo", nombre: "Solo ruido de fondo", icono: "fa-volume-xmark" },
                { id: "numero-equivocado", nombre: "Número equivocado", icono: "fa-ban" },
                { id: "colgo-al-contestar", nombre: "Colgó al contestar", icono: "fa-phone-volume" },
                { id: "no-emergencia", nombre: "No es emergencia", icono: "fa-circle-question" },
                { id: "llamada-accidental", nombre: "Llamada accidental", icono: "fa-hand" }
            ],
            // Transcripción (Figma 377:97780). Las seis intervenciones son las del diseño.
            transcripcion: [
                { de: "llamante", hora: "11:38:45 hrs", texto: "911, necesito ayuda. Acaba de chocar un carro contra un poste afuera de mi casa." },
                { de: "operador", hora: "11:38:52 hrs", texto: "Recibido. ¿Me confirma la dirección exacta?" },
                { de: "llamante", hora: "11:39:03 hrs", texto: "Es en Calle Hidalgo 18, colonia Periodistas, en Pachuca." },
                { de: "operador", hora: "11:39:10 hrs", texto: "¿Hay personas lesionadas o atrapadas en el vehículo?" },
                { de: "llamante", hora: "11:39:21 hrs", texto: "Sí, el conductor está sangrando de la cabeza pero está consciente." },
                { de: "operador", hora: "11:39:30 hrs", texto: "No lo mueva. Ya va una ambulancia en camino." }
            ],
            // Historial de llamadas del mismo número (Figma 377:97671). Las cuatro primeras son del diseño;
            // la quinta es inventada para que cuadre con "(5)" y con los 4 procedentes + 1 no procedente.
            historial: [
                { procedente: true, fecha: "03-12-2026 · 22:14:05 hrs", folio: "FOLIO2600001112", tipo: "Abuso de confianza", prioridad: "baja", direccion: "16 de Enero 300, Col. Centro, Pachuca de Soto, Hgo. C.P. 42000" },
                { procedente: false, fecha: "02-12-2026 · 18:02:41 hrs", tipo: "Broma de niños", direccion: "Calle Hidalgo 18, Col. Periodistas, Pachuca de Soto, Hgo. C.P. 42060" },
                { procedente: true, fecha: "28-11-2026 · 09:41:12 hrs", folio: "FOLIO2600001098", tipo: "Accidente de vehículo con lesionados", prioridad: "alta", direccion: "Blvd. Felipe Ángeles 1205, Col. Venta Prieta, Pachuca de Soto, Hgo. C.P. 42083" },
                { procedente: true, fecha: "15-11-2026 · 21:30:55 hrs", folio: "FOLIO2600000977", tipo: "Violencia familiar", prioridad: "media", direccion: "Av. Juárez 42, Col. Centro, Tulancingo, Hgo. C.P. 43600" },
                { procedente: true, fecha: "09-11-2026 · 16:20:37 hrs", folio: "FOLIO2600000854", tipo: "Robo a casa habitación", prioridad: "media", direccion: "Calle Allende 27, Col. Morelos, Tulancingo, Hgo. C.P. 43620" }
            ]
        },
        // Totales = procedentes + no procedentes, así que solo se guardan estos dos.
        contadoresIniciales: { procedentes: 4, noProcedentes: 1 },

        // Guion de IA en la llamada (sección 7d · Figma 364:108233).
        ia: {
            categoriasMinimas: ["Tipificación", "Involucrados", "Ubicación", "Descripción", "Riesgos"],
            puntosClave: {
                clasificacion: "Emergencia real · 94%",
                ruido: "Medio (tránsito vehicular)",
                voz: "98% voz humana"
            },
            resumenFinal: "Se presenta un accidente vehicular con daño a una persona en Avenida Juárez, no hay más personas heridas.",
            tipificacionFinal: {
                tipo: "Accidente de vehículo automotor con lesionados",
                corporacion: "Médico",
                prioridad: "Alta"
            },
            palabrasClaveFinales: [
                "accidente",
                "automóvil",
                "choque",
                "personas lesionadas",
                "cuatro personas en el carro",
                "avenida Juárez",
                "frente a la Alameda"
            ],
            sugerencias: [
                {
                    id: "sug-involucrados",
                    categoria: "Involucrados",
                    prioridad: 1,
                    pregunta: "¿Se encuentra usted herido? ¿Cuántas personas están heridas?",
                    alternativas: [
                        "¿Se encuentra usted herido? ¿Hay más personas heridas?",
                        "¿Cuántas personas viajaban en el vehículo y cuál es su estado?"
                    ],
                    respuesta: {
                        texto: "Sí, hay cuatro personas en el carro. Están conscientes pero el chofer está sangrando.",
                        traduccion: "Yes, there are four people in the car. They are conscious, but the driver is bleeding.",
                        idioma: "ES",
                        palabrasClave: ["cuatro personas en el carro", "conscientes", "chofer está sangrando"],
                        cubre: ["Involucrados"],
                        resumen: "Choque vehicular con cuatro personas en el carro; el chofer está consciente pero sangrando.",
                        involucrados: [
                            { nombre: "Llamante", tipo: "Persona", descripcion: "Reportante en el lugar del incidente" },
                            { nombre: "Cuatro personas", tipo: "Persona", descripcion: "Ocupantes dentro del automóvil" },
                            { nombre: "Chofer", tipo: "Persona", descripcion: "Consciente, presenta sangrado" }
                        ]
                    }
                },
                {
                    id: "sug-ubicacion",
                    categoria: "Ubicación",
                    prioridad: 2,
                    pregunta: "¿Podría pasarme la dirección del accidente?",
                    alternativas: [
                        "¿En qué calle y entre qué referencias ocurrió el choque?",
                        "¿Me confirma la ubicación exacta del incidente?"
                    ],
                    respuesta: {
                        texto: "En avenida Juárez, frente a la Alameda.",
                        traduccion: "On Juárez Avenue, in front of La Alameda.",
                        idioma: "ES",
                        palabrasClave: ["avenida Juárez", "frente a la Alameda"],
                        cubre: ["Ubicación"],
                        resumen: "Accidente vehicular con personas lesionadas en Avenida Juárez, frente a la Alameda."
                    }
                },
                {
                    id: "sug-riesgos",
                    categoria: "Riesgos",
                    prioridad: 3,
                    pregunta: "¿Hay personas inconscientes?",
                    alternativas: [
                        "¿Existe algún riesgo adicional como incendio, humo o derrame?",
                        "¿Alguna persona está atrapada o inconsciente?"
                    ],
                    respuesta: {
                        texto: "Nadie está inconsciente, pero sale humo del cofre.",
                        traduccion: "No one is unconscious, but smoke is coming from the hood.",
                        idioma: "ES",
                        palabrasClave: ["sale humo del cofre"],
                        cubre: ["Riesgos", "Descripción"],
                        resumen: "Se presenta un accidente vehicular con daño a una persona en Avenida Juárez, no hay más personas heridas."
                    }
                }
            ],
            inicio: [
                {
                    de: "operador",
                    texto: "9-1-1, ¿cuál es su emergencia?",
                    traduccion: "9-1-1, What is your emergency?"
                },
                {
                    de: "llamante",
                    idioma: "ES",
                    texto: "Acaba de ocurrir un choque y hay personas lesionadas.",
                    traduccion: "A crash just happened and there are injured people.",
                    palabrasClave: ["choque", "personas lesionadas"],
                    estadoLlamante: "Llamante estresado",
                    cubre: ["Tipificación"],
                    resumen: "Se reporta un choque con personas lesionadas.",
                    tipificacion: {
                        tipo: "Accidente de vehículo automotor con lesionados",
                        corporacion: "Médico",
                        prioridad: "Alta"
                    }
                }
            ],
            cierre: {
                de: "operador",
                texto: "Correcto. Mantenga la calma y permanezca en la línea. No mueva a los lesionados ni se ponga en riesgo.",
                traduccion: "Understood. Stay calm and stay on the line. Do not move the injured or put yourself at risk."
            }
        },
        // Datos detallados de Vista previa del folio (7e, Figma 462-110223)
        vistaPrevia: {
            "2600001114": {
                llamante: {
                    nombre: "Rosa María Hernández López",
                    edad: "52",
                    sexo: "Femenino",
                    esVictima: "No",
                    procedentes: 4,
                    noProcedentes: 1,
                    total: 5
                },
                origenLlamada: {
                    estado: "HIDALGO",
                    municipio: "ACTOPAN",
                    colonia: "BENITO JUAREZ",
                    calle: "CARRETERA ACTOPAN-PACHUCA",
                    latitud: "20.28163",
                    longitud: "-98.99372"
                },
                ubicacionIncidente: {
                    estado: "HIDALGO",
                    municipio: "ACTOPAN",
                    colonia: "BENITO JUAREZ",
                    calle: "CARRETERA ACTOPAN-PACHUCA",
                    latitud: "20.28163",
                    longitud: "-98.99372"
                },
                llamadas: [
                    {
                        categoria: "principal",
                        etiqueta: "LLAMADA PRINCIPAL",
                        numero: "55 8444 6481",
                        fecha: "30-11-2026 / 16:05:28 hrs",
                        tipoLlamada: "Móvil"
                    },
                    {
                        categoria: "complementada",
                        etiqueta: "LLAMADA COMPLEMENTADA",
                        numero: "55 8444 6481",
                        fecha: "30-11-2026 / 16:09:51 hrs",
                        tipoLlamada: "Móvil"
                    },
                    {
                        categoria: "asociada",
                        etiqueta: "LLAMADA ASOCIADA",
                        numero: "77 1234 5678",
                        fecha: "30-11-2026 / 16:12:40 hrs",
                        tipoLlamada: "Móvil",
                        motivo: "RELACIÓN POR PROXIMIDAD GEOGRÁFICA",
                        observaciones: "Segundo reportante en el mismo punto sobre el acotamiento."
                    }
                ],
                razonamientos: [
                    {
                        corporacion: "Protección Civil",
                        motivo: "ATENDIDA",
                        observaciones: "Unidad valoró a la persona y realizó canalización con trabajo social.",
                        fecha: "30-11-2026 / 16:20:14",
                        usuario: "SUPERV01"
                    },
                    {
                        corporacion: "911",
                        motivo: "CANALIZADA",
                        observaciones: "Se recibió el reporte inicial y se despachó a Protección Civil.",
                        fecha: "30-11-2026 / 16:06:10",
                        usuario: "OPERADOR911"
                    }
                ],
                cancelacion: "",
                transcripcion: [
                    { de: "operador", quien: "Operador 911", hora: "16:05:28", texto: "911 emergencias, ¿cuál es su emergencia?" },
                    { de: "llamante", quien: "Llamante", hora: "16:05:34", texto: "Buenas tardes, hay una persona adulta mayor sola a la orilla de la carretera Actopan-Pachuca." },
                    { de: "operador", quien: "Operador 911", hora: "16:05:45", texto: "¿Se encuentra lesionada o consciente? ¿Puede darme una referencia cercana?" },
                    { de: "llamante", quien: "Llamante", hora: "16:05:56", texto: "Está consciente pero se ve muy desorientada, a la altura de la colonia Benito Juárez." },
                    { de: "operador", quien: "Operador 911", hora: "16:06:08", texto: "Gracias, ya enviamos una unidad de Protección Civil al punto." }
                ],
                involucrados: {
                    personas: [
                        {
                            datos: "Desconocido / Adulto mayor / Masculino / Sin identificación",
                            capturo: "OPERADOR911",
                            fecha: "30-11-2026 / 16:07:12"
                        }
                    ],
                    vehiculos: [
                        {
                            datos: "HGA-123-B / Nissan / Versa / 2019 / Gris",
                            capturo: "OPERADOR911",
                            fecha: "30-11-2026 / 16:11:05"
                        }
                    ]
                },
                notas: [
                    {
                        autor: "OPERADOR911",
                        fecha: "30-11-2026 / 16:14:22 hrs",
                        texto: "Se confirma arribo de unidad de Protección Civil; la persona se encuentra estable y en valoración."
                    },
                    {
                        autor: "OPERADOR911",
                        fecha: "30-11-2026 / 16:06:45 hrs",
                        texto: "Reportante indica que el adulto mayor viste chamarra azul y camina desorientado sobre el acotamiento."
                    }
                ]
            }
        },
        // Documentos involucrados de ejemplo (HU SDCW-60787 · 7f)
        visor: {
            marcaAgua: "OPERADOR911 · Operador · 10.20.4.115"
        },
        adjuntos: [
            {
                id: "adj-1",
                nombre: "Informe_de_atencion_PC.pdf",
                tipo: "pdf",
                ext: "PDF",
                icono: "fa-file-pdf",
                capturo: "OPERADOR911",
                fecha: "10-12-2026 / 16:12:04",
                paginas: [
                    "INFORME DE ATENCIÓN PREHOSPITALARIA — PROTECCIÓN CIVIL\nFolio: 2600001114 · Fecha: 10-12-2026 · Unidad: PC-04\nSe acude a Carretera Actopan-Pachuca, Col. Benito Juárez, por reporte de persona adulta mayor desorientada sobre el acotamiento. A la valoración inicial el paciente se encuentra consciente, orientado parcialmente y sin lesiones visibles.",
                    "SIGNOS VITALES Y VALORACIÓN\nFrecuencia cardiaca: 78 lpm · Presión arterial: 125/80 mmHg · Saturación O2: 97%.\nNo refiere dolor torácico ni dificultad respiratoria. Se le proporciona hidratación oral y resguardo en zona segura mientras se contacta a familiares.",
                    "CANALIZACIÓN Y CIERRE\nSe realiza enlace con Trabajo Social municipal para resguardo temporal e identificación. Firma responsable: SUPERV01 · Protección Civil Hidalgo."
                ]
            },
            {
                id: "adj-2",
                nombre: "Declaracion_testigo.docx",
                tipo: "docx",
                ext: "DOCX",
                icono: "fa-file-word",
                capturo: "OPERADOR911",
                fecha: "10-12-2026 / 16:15:30",
                paginas: [
                    "DECLARACIÓN DE TESTIGO PRESENCIAL\nNombre: Rosa María Hernández López · Folio: 2600001114\nManifiesto que al circular por la carretera Actopan-Pachuca observé a un adulto mayor caminando cerca del acotamiento con chamarra azul, motivo por el cual realicé el reporte al 911.",
                    "OBSERVACIONES ADICIONALES\nPermanecí en el sitio hasta el arribo de la unidad de Protección Civil para señalar la ubicación exacta. Sin más datos que agregar."
                ]
            },
            {
                id: "adj-3",
                nombre: "Video_camara_C5i_km12.mp4",
                tipo: "video",
                ext: "MP4",
                icono: "fa-file-video",
                capturo: "C5I.VIDEOVIG",
                fecha: "10-12-2026 / 16:18:11",
                duracion: 105,
                imagen: "img/adjunto-ejemplo.jpg"
            },
            {
                id: "adj-4",
                nombre: "Audio_llamada_911.mp3",
                tipo: "audio",
                ext: "MP3",
                icono: "fa-file-audio",
                capturo: "OPERADOR911",
                fecha: "10-12-2026 / 16:05:28",
                duracion: 105
            },
            {
                id: "adj-5",
                nombre: "Notas_paramedico.txt",
                tipo: "txt",
                ext: "TXT",
                icono: "fa-file-lines",
                capturo: "PARAMEDICO02",
                fecha: "10-12-2026 / 16:22:40",
                texto: "Paciente   masculino   de aprox.   72 años.\n\n   Sin lesiones   aparentes,   signos vitales   estables.\n   Se recomienda   valoración   social   y   contacto   con   familiares."
            },
            {
                id: "adj-6",
                nombre: "Foto_lugar_hechos.jpg",
                tipo: "imagen",
                ext: "JPG",
                icono: "fa-file-image",
                capturo: "SUPERV01",
                fecha: "10-12-2026 / 16:25:02",
                imagen: "img/adjunto-ejemplo.jpg"
            }
        ]
    }
};

/**
 * Acceso seguro al almacenamiento del navegador.
 * Algunos visores (previsualizaciones, páginas abiertas con file://, modo privado) bloquean
 * localStorage y lanzan SecurityError al tocarlo: sin esta capa se detendría todo el script.
 * Si está bloqueado la maqueta funciona igual, pero guarda los valores solo en memoria
 * (se pierden al recargar).
 */
(function (F7) {
    "use strict";

    var memoria = {};
    var disponible = true;

    try {
        localStorage.setItem("f7-maqueta:prueba", "1");
        localStorage.removeItem("f7-maqueta:prueba");
    } catch (error) {
        disponible = false;
    }

    F7.almacen = {
        disponible: disponible,

        leer: function (clave) {
            if (disponible) {
                try {
                    return localStorage.getItem(clave);
                } catch (error) {
                    // Se usa la memoria.
                }
            }
            return Object.prototype.hasOwnProperty.call(memoria, clave) ? memoria[clave] : null;
        },

        escribir: function (clave, valor) {
            memoria[clave] = String(valor);
            if (disponible) {
                try {
                    localStorage.setItem(clave, String(valor));
                } catch (error) {
                    // Se queda solo en memoria.
                }
            }
        },

        // Borra todas las claves que empiezan con el prefijo.
        borrarPrefijo: function (prefijo) {
            Object.keys(memoria).forEach(function (clave) {
                if (clave.indexOf(prefijo) === 0) delete memoria[clave];
            });
            if (!disponible) return;
            try {
                Object.keys(localStorage)
                    .filter(function (clave) { return clave.indexOf(prefijo) === 0; })
                    .forEach(function (clave) { localStorage.removeItem(clave); });
            } catch (error) {
                // Nada que borrar.
            }
        }
    };
})(window.F7);
