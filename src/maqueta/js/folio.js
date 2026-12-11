/**
 * Selección de folio: clic en una fila del listado (tarjeta o tabla) → la fila se resalta, aparece la
 * tarjeta resumen del folio sobre el mapa (HU07 · 02, Figma 228:101962 y 208:91094) y su marcador con
 * la etiqueta de folio (Figma "Etiqueta folio en mapa", 228:102102).
 *
 * Clic en otro folio cambia la tarjeta y el marcador. Se cierra con ✕, con Escape (si el foco está en
 * la tarjeta o en el listado) y con un clic en el mapa. El mapa es un iframe de otro origen: no deja
 * pasar sus clics al documento, así que se detecta con el blur de la ventana (el foco entra al iframe).
 * Tocar la llamada, la captura o la barra de la demo no cierra la tarjeta: se puede seguir capturando
 * con el folio a la vista.
 *
 * Doble clic en un folio (o el ícono "Vista previa" de la tarjeta): abre el panel "Resumen de incidente"
 * (fila 06 · 02, Figma 24:7595) como columna junto al listado, y reemplaza a la tarjeta. Mientras está
 * abierto, un clic en otro folio lo cambia de folio y un clic en el mapa no lo cierra: se cierra con su
 * ✕ (o Escape con el foco dentro) y vuelve la tarjeta del mismo folio.
 */
(function (F7) {
    "use strict";

    var layout = null;
    var listado = null;     // panel del listado: aquí se atienden los clics de las filas
    var mapa = null;
    var marcador = null;    // marcador del folio en el mapa
    var vista = null;       // panel "Resumen de incidente" (vista previa), columna junto al listado
    var seleccionado = null; // folio (texto) del incidente seleccionado
    var vistaAbierta = false;
    var pestanaActiva = "resumen";
    var tipoInvolucradoActivo = "personas";
    var llamadaActiva = false;
    var botonAsociarLlamada = null;

    var PESTANAS_VISTA = [
        { id: "resumen", titulo: "Resumen de incidente", etiqueta: "Resumen", icono: "fas fa-file-circle-plus", grupo: "principales" },
        { id: "llamadas", titulo: "Historial de llamadas", etiqueta: "Historial de llamadas", icono: "fas fa-phone", grupo: "principales" },
        { id: "transcripcion", titulo: "Transcripción", etiqueta: "Transcripción", icono: "fas fa-microphone", grupo: "principales" },
        { id: "involucrados", titulo: "Involucrados", etiqueta: "Involucrados", icono: "fas fa-users", grupo: "involucrados" },
        { id: "notas", titulo: "Notas", etiqueta: "Notas", icono: "fas fa-clipboard", grupo: "notas" },
        { id: "analisis", titulo: "IA · Análisis de llamada", etiqueta: "IA · Análisis de llamada", icono: "fas fa-wand-magic-sparkles", grupo: "ia" }
    ];

    function obtenerPestana(id) {
        return PESTANAS_VISTA.filter(function (p) { return p.id === id; })[0] || PESTANAS_VISTA[0];
    }

    function elemento(etiqueta, clase, texto) {
        var nodo = document.createElement(etiqueta);
        if (clase) nodo.className = clase;
        if (texto !== undefined) nodo.textContent = texto;
        return nodo;
    }

    function icono(clases) {
        var nodo = elemento("i", clases);
        nodo.setAttribute("aria-hidden", "true");
        return nodo;
    }

    function boton(clase, iconoClase, etiqueta, alPulsar) {
        var nodo = elemento("button", clase);
        nodo.type = "button";
        nodo.setAttribute("aria-label", etiqueta);
        nodo.title = etiqueta;
        nodo.appendChild(icono(iconoClase));
        if (alPulsar) nodo.addEventListener("click", alPulsar);
        return nodo;
    }

    function avisar(texto) {
        SaimonDS.toast({ intent: "info", title: texto, duration: 4000 });
    }

    function buscarIncidente(folio) {
        return F7.datos.incidentes.filter(function (incidente) { return incidente.folio === folio; })[0];
    }

    // Ícono de la categoría del incidente (círculo con ícono o con la sigla). Lo usan el listado y la tarjeta.
    function crearIcono(incidente) {
        var nodo = elemento("span", "incident-card__icon");
        nodo.setAttribute("aria-hidden", "true");
        if (incidente.sigla) {
            nodo.classList.add("incident-card__icon--acronym");
            nodo.textContent = incidente.sigla;
        } else {
            nodo.appendChild(icono("fas " + incidente.icono));
        }
        return nodo;
    }

    /* —— Resaltado en el listado: tarjetas y tabla comparten el folio, se marcan las dos —— */

    function marcarFilas(folio, marcada) {
        listado.querySelectorAll('[data-folio="' + folio + '"]').forEach(function (fila) {
            fila.classList.toggle("is-selected", marcada);
            var folioBoton = fila.querySelector("button");
            if (marcada) folioBoton.setAttribute("aria-current", "true");
            else folioBoton.removeAttribute("aria-current");
        });
    }

    // El botón del folio que se ve ahora (la vista de tarjetas o la de tabla, según el ancho del panel)
    function botonVisible(folio) {
        var botones = listado.querySelectorAll('[data-folio="' + folio + '"] button');
        for (var i = 0; i < botones.length; i++) {
            if (botones[i].offsetParent !== null) return botones[i];
        }
        return null;
    }

    /* —— Acciones de la barra lateral de la vista previa (antes en la tarjeta del folio) —— */

    function actualizarAsociarLlamada() {
        if (!botonAsociarLlamada) return;
        botonAsociarLlamada.disabled = !llamadaActiva;
        botonAsociarLlamada.title = llamadaActiva ? "Asociar llamada" : "Asociar llamada: no hay una llamada activa";
    }

    function contarInvolucrados() {
        return (F7.captura && F7.captura.totalInvolucrados) ? F7.captura.totalInvolucrados() : 0;
    }

    function construirRailVista(incidente) {
        var rail = elemento("nav", "vista-previa__rail");
        rail.setAttribute("aria-label", "Pestañas y acciones del folio");
        var totalInv = incidente ? contarInvolucrados(incidente) : 0;

        var grupos = {
            principales: elemento("div", "vista-previa__rail-grupo"),
            involucrados: elemento("div", "vista-previa__rail-grupo"),
            notas: elemento("div", "vista-previa__rail-grupo"),
            ia: elemento("div", "vista-previa__rail-grupo")
        };

        PESTANAS_VISTA.forEach(function (pestana) {
            var btn = boton("vista-previa__rail-btn", pestana.icono, pestana.etiqueta, function () {
                cambiarPestana(pestana.id);
            });
            btn.dataset.pestana = pestana.id;
            if (pestana.id === pestanaActiva) btn.setAttribute("aria-current", "true");
            if (pestana.id === "involucrados" && totalInv > 0) {
                btn.appendChild(elemento("span", "capture__rail-badge", String(totalInv)));
                btn.title = pestana.etiqueta + " (" + totalInv + ")";
                btn.setAttribute("aria-label", pestana.etiqueta + " (" + totalInv + ")");
            }
            grupos[pestana.grupo].appendChild(btn);
        });

        var acciones = elemento("div", "vista-previa__rail-grupo vista-previa__rail-grupo--acciones");
        acciones.appendChild(boton("vista-previa__rail-btn", "fas fa-eye", "Captura de datos del folio", function () {
            avisar("Captura de datos: pantalla fuera de esta maqueta");
        }));

        var reactivar = boton("vista-previa__rail-btn", "fas fa-folder-open", "Reactivar folio");
        reactivar.disabled = true;
        reactivar.title = "Reactivar folio: el folio está abierto";
        acciones.appendChild(reactivar);

        acciones.appendChild(boton("vista-previa__rail-btn", "fas fa-arrow-right-arrow-left", "Asociar incidentes", function () {
            avisar("Asociar incidentes: pantalla fuera de esta maqueta");
        }));

        botonAsociarLlamada = boton("vista-previa__rail-btn", "fas fa-arrow-right", "Asociar llamada", function () {
            avisar("Asociar llamada: pantalla fuera de esta maqueta");
        });
        acciones.appendChild(botonAsociarLlamada);
        actualizarAsociarLlamada();

        rail.appendChild(grupos.principales);
        rail.appendChild(grupos.involucrados);
        rail.appendChild(grupos.notas);
        rail.appendChild(grupos.ia);
        rail.appendChild(acciones);
        return rail;
    }

    /* —— Vista previa: panel "Resumen de incidente" (combinado con la tarjeta, 7c) —— */

    function crearLogo(corporacion) {
        var logo = elemento("span", "vista-previa__logo");
        var imagen = elemento("img", "corporation__logo");
        imagen.src = corporacion.logo;
        imagen.alt = corporacion.nombre;
        imagen.title = corporacion.nombre;
        logo.appendChild(imagen);
        return logo;
    }

    // "30-11-2026 / 14:15:04 hrs" → "30/11/2026 14:15:04 hrs", como en el seguimiento del Figma
    function fechaSeguimiento(fecha) {
        return fecha.replace(/-/g, "/").replace(" / ", " ");
    }

    // Sección plegable: <details> nativo, así el teclado y el lector de pantalla ya la manejan
    function crearSeccion(titulo, abierta, contenido) {
        var seccion = elemento("details", "vista-previa__seccion");
        seccion.open = abierta;
        var encabezado = elemento("summary", "vista-previa__seccion-titulo", titulo);
        encabezado.appendChild(icono("fas fa-chevron-down vista-previa__chevron"));
        seccion.appendChild(encabezado);
        seccion.appendChild(contenido);
        return seccion;
    }

    function construirCabeceraVista() {
        var cabecera = elemento("header", "vista-previa__cabecera");
        var titulo = elemento("h2", "vista-previa__titulo", obtenerPestana(pestanaActiva).titulo);
        titulo.id = "titulo-vista-previa";
        // Recibe el foco por código cuando se abre desde la tarjeta (el botón que se pulsó desaparece)
        titulo.tabIndex = -1;
        cabecera.appendChild(titulo);

        var acciones = elemento("div", "vista-previa__acciones");
        acciones.appendChild(boton("folio-resumen__icono-btn", "fas fa-up-right-from-square", "Abrir en otra ventana", function () {
            avisar("Ventana independiente: fuera de esta maqueta");
        }));
        acciones.appendChild(boton("folio-resumen__icono-btn", "fas fa-xmark", "Cerrar la vista previa", function () {
            cerrarVista(true);
        }));
        cabecera.appendChild(acciones);
        return cabecera;
    }

    function obtenerDetalleVista(incidente) {
        var mapa = F7.datos.vistaPrevia || {};
        if (mapa[incidente.folio]) return mapa[incidente.folio];
        return {
            llamante: {
                nombre: "Sin registro",
                edad: "--",
                sexo: "--",
                esVictima: "No",
                procedentes: 1,
                noProcedentes: 0,
                total: 1
            },
            origenLlamada: {
                estado: "HIDALGO",
                municipio: incidente.subcentro || "--",
                colonia: incidente.sector || "--",
                calle: incidente.direccion || "--",
                latitud: incidente.latitud || "--",
                longitud: incidente.longitud || "--"
            },
            ubicacionIncidente: {
                estado: "HIDALGO",
                municipio: incidente.subcentro || "--",
                colonia: incidente.sector || "--",
                calle: incidente.direccion || "--",
                latitud: incidente.latitud || "--",
                longitud: incidente.longitud || "--"
            },
            llamadas: [
                {
                    categoria: "principal",
                    etiqueta: "LLAMADA PRINCIPAL",
                    numero: (incidente.llamante || "--").split(" / ")[0],
                    fecha: incidente.fecha,
                    tipoLlamada: "Móvil"
                }
            ],
            razonamientos: (incidente.asignadas || []).map(function (pos) {
                var corp = F7.datos.corporaciones[pos];
                return {
                    corporacion: corp ? corp.nombre : "Corporación",
                    motivo: "ASIGNADA",
                    observaciones: corp ? corp.razonamiento : "Sin observaciones.",
                    fecha: incidente.fecha,
                    usuario: "OPERADOR911"
                };
            }),
            cancelacion: "",
            transcripcion: [],
            involucrados: {},
            notas: []
        };
    }

    function crearFilaDato(etiqueta, valor) {
        var fila = elemento("div", "vp-dato");
        fila.appendChild(elemento("span", "vp-dato__etiqueta", etiqueta));
        fila.appendChild(elemento("span", "vp-dato__valor", valor || "--"));
        return fila;
    }

    function capitalizarOracion(texto) {
        if (!texto) return "";
        var limpio = texto.toLowerCase();
        return limpio.charAt(0).toUpperCase() + limpio.slice(1);
    }

    function capitalizarPalabras(texto) {
        if (!texto) return "";
        return texto.toLowerCase().replace(/(^|\s)\S/g, function (c) { return c.toUpperCase(); });
    }

    // Encabezado del folio homologado con .folio-card de la captura rápida
    function construirFolioVista(incidente) {
        var detalle = obtenerDetalleVista(incidente);
        var folio = elemento("div", "folio-card vista-previa__folio");

        var arriba = elemento("div", "folio-card__top");
        var titulo = elemento("div", "folio-card__title");
        titulo.appendChild(elemento("span", "folio-card__folio", incidente.folio));
        titulo.appendChild(elemento("span", "status status--info", "Abierto"));
        arriba.appendChild(titulo);

        var cronometro = elemento("span", "status status--warning vista-previa__cronometro");
        cronometro.title = "Tiempo del folio";
        cronometro.appendChild(icono("fas fa-clock"));
        cronometro.appendChild(elemento("span", "", incidente.tiempo));
        arriba.appendChild(cronometro);
        folio.appendChild(arriba);

        var incRow = elemento("div", "folio-card__incidente");
        var mapPrio = {
            alta: { clase: "status--danger", texto: "Alta" },
            media: { clase: "status--warning", texto: "Media" },
            baja: { clase: "status--success", texto: "Baja" }
        };
        var p = mapPrio[incidente.prioridad] || mapPrio.media;
        var codigosTipo = {
            "ABANDONO DE PERSONA": "10201",
            "ACCIDENTE DE MOTOCICLETA CON FALLECIDO": "10105",
            "ABUSO DE CONFIANZA": "30201",
            "ABUSO DE AUTORIDAD": "30301",
            "ROBO EN TRANSPORTE PÚBLICO INDIVIDUAL CON VIOLENCIA - TAXI": "30108"
        };
        var codigo = incidente.codigo || codigosTipo[incidente.tipo] || "10101";
        incRow.appendChild(elemento("span", "status " + p.clase, p.texto));
        incRow.appendChild(elemento("span", "folio-card__tipo", codigo + " - " + capitalizarOracion(incidente.tipo)));
        folio.appendChild(incRow);

        var coords = elemento("p", "folio-card__coords");
        coords.appendChild(elemento("span", "", "Longitud: " + (incidente.longitud || "--")));
        coords.appendChild(elemento("span", "", "Latitud: " + (incidente.latitud || "--")));
        folio.appendChild(coords);

        var ub = detalle.ubicacionIncidente || {};
        var municipio = capitalizarPalabras(ub.municipio || incidente.subcentro || "");
        var estado = capitalizarPalabras(ub.estado || "Hidalgo");
        if (municipio || estado) {
            folio.appendChild(elemento("p", "folio-card__meta", [municipio, estado].filter(Boolean).join(", ")));
        }

        var origenP = elemento("p", "folio-card__meta");
        var icoOrigen = /app|móvil|movil/i.test(incidente.origen || "") ? "fas fa-mobile-screen-button" : "fas fa-phone";
        origenP.appendChild(icono(icoOrigen));
        origenP.appendChild(document.createTextNode(" Origen de la emergencia: " + incidente.origen));
        folio.appendChild(origenP);
        return folio;
    }

    // VP/Fechas del folio: dos filas debajo de la tarjeta (creación y hechos)
    function construirFechasVista(incidente) {
        var caja = elemento("div", "vp-fechas");
        [
            { ico: "fas fa-clock", etiqueta: "Fecha / hora de creación", valor: incidente.fecha },
            { ico: "fas fa-calendar", etiqueta: "Fecha / hora de los hechos", valor: incidente.hechos }
        ].forEach(function (item) {
            var fila = elemento("div", "vp-fechas__fila");
            var izq = elemento("span", "vp-fechas__etiqueta");
            izq.appendChild(icono(item.ico));
            izq.appendChild(elemento("span", "", item.etiqueta));
            fila.appendChild(izq);
            fila.appendChild(elemento("span", "vp-fechas__valor", item.valor || "--"));
            caja.appendChild(fila);
        });
        return caja;
    }

    function construirTarjetaLlamada(llamada) {
        var card = elemento("article", "vp-llamada vp-llamada--" + (llamada.categoria || "principal"));
        var badge = elemento("span", "vp-llamada__badge vp-llamada__badge--" + (llamada.categoria || "principal"), llamada.etiqueta || "LLAMADA");
        card.appendChild(badge);

        var filaTop = elemento("div", "vp-llamada__fila");
        var num = elemento("span", "vp-llamada__numero");
        num.appendChild(icono("fas fa-phone"));
        num.appendChild(elemento("span", "", llamada.numero || "--"));
        filaTop.appendChild(num);
        filaTop.appendChild(elemento("span", "vp-llamada__fecha", llamada.fecha || "--"));
        card.appendChild(filaTop);

        card.appendChild(crearFilaDato("Tipo de llamada", llamada.tipoLlamada || "Móvil"));
        if (llamada.motivo) card.appendChild(crearFilaDato("Motivo", llamada.motivo));
        if (llamada.observaciones) card.appendChild(crearFilaDato("Observaciones", llamada.observaciones));
        return card;
    }

    function construirDatosLlamante(detalle) {
        var cont = elemento("div", "vp-bloque");
        var ll = detalle.llamante;
        cont.appendChild(crearFilaDato("Nombre", ll.nombre));
        cont.appendChild(crearFilaDato("Edad", ll.edad));
        cont.appendChild(crearFilaDato("Sexo", ll.sexo));
        cont.appendChild(crearFilaDato("¿Es víctima?", ll.esVictima));

        var contadores = elemento("div", "vp-contadores");
        [
            { clase: "procedentes", num: ll.procedentes, texto: "Procedentes" },
            { clase: "noprocedentes", num: ll.noProcedentes, texto: "No procedentes" },
            { clase: "total", num: ll.total, texto: "Total" }
        ].forEach(function (c) {
            var box = elemento("div", "vp-contador vp-contador--" + c.clase);
            box.appendChild(elemento("span", "vp-contador__num", String(c.num)));
            box.appendChild(elemento("span", "vp-contador__texto", c.texto));
            contadores.appendChild(box);
        });
        cont.appendChild(contadores);

        if (detalle.llamadas && detalle.llamadas.length) {
            cont.appendChild(elemento("p", "vp-subtitulo", "Llamadas involucradas"));
            cont.appendChild(construirTarjetaLlamada(detalle.llamadas[0]));
        }
        return cont;
    }

    function construirDesgloseUbicacion(ub) {
        var cont = elemento("div", "vp-bloque");
        cont.appendChild(crearFilaDato("Estado", ub.estado));
        cont.appendChild(crearFilaDato("Municipio", ub.municipio));
        cont.appendChild(crearFilaDato("Colonia / localidad", ub.colonia));
        cont.appendChild(crearFilaDato("Calle", ub.calle));
        cont.appendChild(crearFilaDato("Latitud", ub.latitud));
        cont.appendChild(crearFilaDato("Longitud", ub.longitud));
        return cont;
    }

    function construirRazonamientoCorp(detalle) {
        var lista = detalle.razonamientos || [];
        if (!lista.length) return elemento("p", "vista-previa__vacio", "Sin razonamiento registrado.");

        var cont = elemento("div", "vp-bloque");
        var sel = elemento("select", "input vp-select");
        sel.setAttribute("aria-label", "Seleccionar corporación");
        lista.forEach(function (r, idx) {
            var opt = document.createElement("option");
            opt.value = String(idx);
            opt.textContent = r.corporacion;
            sel.appendChild(opt);
        });
        cont.appendChild(sel);

        var cajaDatos = elemento("div", "vp-bloque");
        function pintar(idx) {
            var r = lista[idx] || lista[0];
            cajaDatos.replaceChildren(
                crearFilaDato("Motivo", r.motivo),
                crearFilaDato("Observaciones", r.observaciones),
                crearFilaDato("Fecha y hora", r.fecha),
                crearFilaDato("Usuario", r.usuario)
            );
        }
        sel.addEventListener("change", function () { pintar(Number(sel.value)); });
        pintar(0);
        cont.appendChild(cajaDatos);
        return cont;
    }

    function construirAsignadas(incidente) {
        var lista = elemento("ul", "vista-previa__logos");
        incidente.asignadas.forEach(function (posicion) {
            var elementoLista = elemento("li");
            elementoLista.appendChild(crearLogo(F7.datos.corporaciones[posicion]));
            lista.appendChild(elementoLista);
        });
        return lista;
    }

    function construirEtapa(etapa, incidente) {
        var fila = elemento("li", "vista-previa__etapa");
        var corporacion = etapa.llamada ? null : F7.datos.corporaciones[incidente.asignadas[etapa.corporacion]];

        if (corporacion) {
            fila.appendChild(crearLogo(corporacion));
        } else {
            var llamada = elemento("span", "vista-previa__logo vista-previa__logo--llamada");
            llamada.appendChild(icono("fas fa-phone"));
            fila.appendChild(llamada);
        }

        var texto = elemento("div", "vista-previa__etapa-texto");
        texto.appendChild(elemento("p", "vista-previa__etapa-meta", fechaSeguimiento(incidente.fecha)));
        texto.appendChild(elemento("p", "vista-previa__etapa-estatus", etapa.estatus.replace("{corporacion}", corporacion ? corporacion.nombre : "")));
        texto.appendChild(elemento("p", "vista-previa__etapa-meta", etapa.hace));
        fila.appendChild(texto);
        return fila;
    }

    // La lista tiene su propio scroll (Figma 24:8180), así que recibe el foco para poder leerla con el teclado
    function construirSeguimiento(incidente) {
        var region = elemento("div", "vista-previa__desplazable");
        region.tabIndex = 0;
        region.setAttribute("role", "region");
        region.setAttribute("aria-label", "Seguimiento del folio");
        var lista = elemento("ol", "vista-previa__seguimiento");
        F7.datos.seguimientoEtapas.forEach(function (etapa) {
            lista.appendChild(construirEtapa(etapa, incidente));
        });
        region.appendChild(lista);
        return region;
    }

    function construirRazonamiento(incidente) {
        var lista = elemento("ul", "vista-previa__lista");
        incidente.asignadas.forEach(function (posicion) {
            var corporacion = F7.datos.corporaciones[posicion];
            var elementoLista = elemento("li", "vista-previa__razon");
            elementoLista.appendChild(crearLogo(corporacion));
            var texto = elemento("div");
            texto.appendChild(elemento("p", "vista-previa__etapa-estatus", corporacion.nombre));
            texto.appendChild(elemento("p", "vista-previa__etapa-meta", corporacion.razonamiento));
            elementoLista.appendChild(texto);
            lista.appendChild(elementoLista);
        });
        return lista;
    }

    // Cada folio asociado se abre como el folio seleccionado (la vista previa cambia de folio)
    function construirAsociados(incidente) {
        if (!incidente.asociados.length) return elemento("p", "vista-previa__vacio", "Sin incidentes asociados.");
        var lista = elemento("ul", "vista-previa__lista");
        incidente.asociados.forEach(function (folio) {
            var asociado = buscarIncidente(folio);
            var elementoLista = elemento("li");
            var enlace = elemento("button", "vista-previa__asociado");
            enlace.type = "button";
            enlace.appendChild(elemento("span", "vista-previa__asociado-folio vista-previa__asociado-folio--" + asociado.prioridad, asociado.folio));
            enlace.appendChild(elemento("span", "", asociado.tipo));
            enlace.addEventListener("click", function () { seleccionar(asociado.folio); });
            elementoLista.appendChild(enlace);
            lista.appendChild(elementoLista);
        });
        return lista;
    }

    function construirHistorialLlamadas(detalle) {
        var lista = detalle.llamadas || [];
        if (!lista.length) return elemento("p", "vista-previa__vacio", "Sin llamadas registradas.");
        var cont = elemento("div", "vp-bloque");
        lista.forEach(function (ll) {
            cont.appendChild(construirTarjetaLlamada(ll));
        });
        return cont;
    }

    function construirTranscripcionVista(detalle) {
        var msgs = detalle.transcripcion || [];
        if (!msgs.length) return elemento("p", "vista-previa__vacio", "Sin transcripción registrada.");
        var caja = elemento("div", "ia-transcripcion");
        var lista = elemento("div", "llamada__mensajes");
        lista.setAttribute("role", "log");
        lista.setAttribute("aria-label", "Transcripción de la llamada");

        var numeroLlamante = (detalle.llamadas && detalle.llamadas[0] && detalle.llamadas[0].numero) ? detalle.llamadas[0].numero : "Llamante";

        msgs.forEach(function (m) {
            var esLlamante = m.de === "llamante";
            var bloque = elemento("div", "llamada__mensaje llamada__mensaje--" + (esLlamante ? "llamante" : "operador"));
            var meta = elemento("p", "llamada__mensaje-meta");
            if (esLlamante) {
                var av = elemento("span", "ia-avatar-llamante");
                av.setAttribute("aria-hidden", "true");
                av.appendChild(icono("fas fa-user"));
                meta.appendChild(av);
                meta.appendChild(elemento("span", "ia-idioma", m.idioma || "ES"));
            }
            var autor = esLlamante ? numeroLlamante : (m.quien || "Operador 911");
            var hora = m.hora ? (m.hora.indexOf("hrs") === -1 ? m.hora + " hrs" : m.hora) : "";
            meta.appendChild(document.createTextNode(autor + (hora ? " · " + hora : "")));
            bloque.appendChild(meta);

            bloque.appendChild(elemento("p", "llamada__mensaje-texto", m.texto || ""));
            if (m.traduccion) {
                bloque.appendChild(elemento("p", "ia-traduccion", "Traducción: " + m.traduccion));
            }
            lista.appendChild(bloque);
        });
        caja.appendChild(lista);
        return caja;
    }

    function construirInvolucradosVista() {
        var cont = elemento("section", "involucrados");
        cont.setAttribute("aria-label", "Involucrados");
        if (F7.captura && F7.captura.pintarInvolucrados) F7.captura.pintarInvolucrados(cont);
        return cont;
    }

    function construirNotasVista() {
        var cont = elemento("section", "notas");
        cont.setAttribute("aria-label", "Notas");
        if (F7.captura && F7.captura.pintarNotas) F7.captura.pintarNotas(cont);
        return cont;
    }

    function construirAnalisisVista() {
        var cont = elemento("section", "analisis-panel vp-analisis-host");
        cont.setAttribute("aria-label", "IA · Análisis de llamada");
        if (F7.captura && F7.captura.pintarAnalisis) F7.captura.pintarAnalisis(cont);
        return cont;
    }

    function construirContenidoPestana(incidente, idPestana) {
        var detalle = obtenerDetalleVista(incidente);
        var fragmento = document.createDocumentFragment();
        fragmento.appendChild(construirFechasVista(incidente));

        if (idPestana === "resumen") {
            fragmento.appendChild(crearSeccion("Descripción", true, elemento("p", "vista-previa__texto", incidente.descripcion)));
            fragmento.appendChild(crearSeccion("Datos del llamante", true, construirDatosLlamante(detalle)));
            fragmento.appendChild(crearSeccion("Origen de la llamada", true, construirDesgloseUbicacion(detalle.origenLlamada)));
            fragmento.appendChild(crearSeccion("Ubicación del incidente", true, construirDesgloseUbicacion(detalle.ubicacionIncidente)));
            fragmento.appendChild(crearSeccion("Asignado a", true, construirAsignadas(incidente)));
            fragmento.appendChild(crearSeccion("Seguimiento", true, construirSeguimiento(incidente)));
            fragmento.appendChild(crearSeccion("Razonamiento por corporación", true, construirRazonamientoCorp(detalle)));
            fragmento.appendChild(crearSeccion("Razonamiento por cancelación", true, elemento("p", "vista-previa__vacio", detalle.cancelacion || "Sin razonamiento")));
            fragmento.appendChild(crearSeccion("Incidentes asociados", false, elemento("p", "vista-previa__vacio", "Sección no incluida en esta maqueta.")));
        } else if (idPestana === "llamadas") {
            fragmento.appendChild(construirHistorialLlamadas(detalle));
        } else if (idPestana === "transcripcion") {
            fragmento.appendChild(construirTranscripcionVista(detalle));
        } else if (idPestana === "involucrados") {
            fragmento.appendChild(construirInvolucradosVista());
        } else if (idPestana === "notas") {
            fragmento.appendChild(construirNotasVista());
        } else if (idPestana === "analisis") {
            fragmento.appendChild(construirAnalisisVista());
        }
        return fragmento;
    }

    function cambiarPestana(idPestana) {
        if (!vistaAbierta || !seleccionado || idPestana === pestanaActiva) return;
        pestanaActiva = idPestana;

        var titulo = vista.querySelector("#titulo-vista-previa");
        if (titulo) titulo.textContent = obtenerPestana(pestanaActiva).titulo;

        vista.querySelectorAll(".vista-previa__rail-btn[data-pestana]").forEach(function (btn) {
            if (btn.dataset.pestana === pestanaActiva) btn.setAttribute("aria-current", "true");
            else btn.removeAttribute("aria-current");
        });

        var cuerpo = vista.querySelector(".vista-previa__cuerpo");
        if (cuerpo) {
            cuerpo.replaceChildren(construirContenidoPestana(buscarIncidente(seleccionado), pestanaActiva));
            cuerpo.scrollTop = 0;
        }
    }

    function remAPixeles(valor) {
        var raiz = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
        return Math.round(parseFloat(valor) * raiz);
    }

    function construirDivisorVista() {
        var CLAVE_ANCHO = "f7-maqueta:vista-previa-ancho";
        var PASO_TECLADO = 16;
        var estilos = getComputedStyle(document.documentElement);
        var minimo = remAPixeles(estilos.getPropertyValue("--f7-vista-previa-width")) || 445;
        var maximo = remAPixeles(estilos.getPropertyValue("--f7-vista-previa-max")) || 672;
        var ancho = minimo;

        var divisor = elemento("div", "vista-previa__divisor");
        divisor.setAttribute("role", "separator");
        divisor.tabIndex = 0;
        divisor.setAttribute("aria-orientation", "vertical");
        divisor.setAttribute("aria-label", "Cambiar el ancho de la vista previa del folio");
        divisor.setAttribute("aria-valuemin", minimo);
        divisor.setAttribute("aria-valuemax", maximo);
        divisor.title = "Arrastra para cambiar el ancho (doble clic para restablecer)";

        function aplicarAncho(valor, guardar) {
            ancho = Math.min(maximo, Math.max(minimo, Math.round(valor)));
            layout.style.setProperty("--f7-vista-previa-width", ancho + "px");
            divisor.setAttribute("aria-valuenow", ancho);
            divisor.setAttribute("aria-valuetext", ancho + " píxeles");
            if (guardar && F7.almacen) F7.almacen.escribir(CLAVE_ANCHO, ancho);
        }

        var guardado = F7.almacen ? Number(F7.almacen.leer(CLAVE_ANCHO)) : 0;
        aplicarAncho(guardado || minimo, false);

        divisor.addEventListener("pointerdown", function (evento) {
            if (evento.button !== 0) return;
            evento.preventDefault();
            divisor.focus();
            divisor.setPointerCapture(evento.pointerId);
            divisor.classList.add("is-dragging");
            layout.classList.add("is-resizing");
            var inicioX = evento.clientX;
            var anchoInicial = ancho;

            function mover(e) {
                aplicarAncho(anchoInicial + (e.clientX - inicioX), false);
            }

            function soltar() {
                divisor.removeEventListener("pointermove", mover);
                divisor.removeEventListener("pointerup", soltar);
                divisor.removeEventListener("pointercancel", soltar);
                divisor.classList.remove("is-dragging");
                layout.classList.remove("is-resizing");
                aplicarAncho(ancho, true);
            }

            divisor.addEventListener("pointermove", mover);
            divisor.addEventListener("pointerup", soltar);
            divisor.addEventListener("pointercancel", soltar);
        });

        divisor.addEventListener("dblclick", function () {
            aplicarAncho(minimo, true);
        });

        divisor.addEventListener("keydown", function (evento) {
            var nuevo = null;
            if (evento.key === "ArrowRight") nuevo = ancho + PASO_TECLADO;
            else if (evento.key === "ArrowLeft") nuevo = ancho - PASO_TECLADO;
            else if (evento.key === "Home") nuevo = minimo;
            else if (evento.key === "End") nuevo = maximo;
            if (nuevo === null) return;
            evento.preventDefault();
            aplicarAncho(nuevo, true);
        });

        return divisor;
    }

    function pintarVista(incidente) {
        vista.className = "vista-previa vista-previa--" + incidente.prioridad;

        var principal = elemento("div", "vista-previa__principal");
        var cuerpo = elemento("div", "vista-previa__cuerpo");
        cuerpo.appendChild(construirContenidoPestana(incidente, pestanaActiva));

        principal.appendChild(construirCabeceraVista());
        var fijo = elemento("div", "vista-previa__fijo");
        fijo.appendChild(construirFolioVista(incidente));
        principal.appendChild(fijo);
        principal.appendChild(cuerpo);
        vista.replaceChildren(principal, construirRailVista(incidente), construirDivisorVista());
        vista.hidden = false;
    }

    /* —— Marcador del folio en el mapa (Figma 24:7595 y 228:102102) —— */

    function construirMarcador() {
        marcador.appendChild(elemento("span", "folio-marcador__etiqueta"));
        var punto = elemento("span", "folio-marcador__punto");
        punto.appendChild(icono("fas fa-triangle-exclamation"));
        marcador.appendChild(punto);
    }

    function pintarMarcador(incidente) {
        marcador.className = "folio-marcador folio-marcador--" + incidente.prioridad;
        marcador.firstChild.textContent = incidente.folio;
        marcador.style.setProperty("--f7-folio-x", "50%");
        marcador.style.setProperty("--f7-folio-y", "50%");
        marcador.hidden = false;
    }

    /* —— Abrir y cerrar —— */

    function seleccionar(folio) {
        var incidente = buscarIncidente(folio);
        if (!incidente || folio === seleccionado) return;
        if (seleccionado) marcarFilas(seleccionado, false);
        seleccionado = folio;
        marcarFilas(folio, true);
        if (vistaAbierta) pintarVista(incidente);
        pintarMarcador(incidente);
    }

    function abrirVista(moverFoco) {
        if (!seleccionado || vistaAbierta) return;
        vistaAbierta = true;
        pestanaActiva = "resumen";
        pintarVista(buscarIncidente(seleccionado));
        layout.classList.add("layout--vista");
        if (moverFoco) document.getElementById("titulo-vista-previa").focus();
    }

    function cerrarVista(devolverFoco) {
        if (!vistaAbierta) return;
        vistaAbierta = false;
        vista.hidden = true;
        vista.replaceChildren();
        botonAsociarLlamada = null;
        layout.classList.remove("layout--vista");
        if (devolverFoco && seleccionado) {
            var origen = botonVisible(seleccionado);
            if (origen) origen.focus();
        }
    }

    function cerrar(devolverFoco) {
        if (!seleccionado || vistaAbierta) return;
        var folio = seleccionado;
        seleccionado = null;
        marcarFilas(folio, false);
        marcador.hidden = true;
        if (devolverFoco) {
            var origen = botonVisible(folio);
            if (origen) origen.focus();
        }
    }

    function iniciarCierres() {
        document.addEventListener("keydown", function (evento) {
            if (evento.key !== "Escape" || !seleccionado) return;
            if (vistaAbierta) {
                if (vista.contains(evento.target) || listado.contains(evento.target)) cerrarVista(true);
            } else if (listado.contains(evento.target)) {
                cerrar(true);
            }
        });

        // Clic en el mapa fuera de los paneles flotantes: quita la selección del folio.
        mapa.addEventListener("pointerdown", function (evento) {
            if (!evento.target.closest(".vista-previa, .capture, .llamada-float, .llamada-marcador, .map__controles, .map__acciones")) cerrar(false);
        });

        // Un clic dentro del iframe del mapa no llega al documento; sí lo hace el blur de la ventana
        window.addEventListener("blur", function () {
            setTimeout(function () {
                if (document.activeElement && document.activeElement.classList.contains("map__frame")) cerrar(false);
            }, 0);
        });
    }

    F7.folio = {
        crearIcono: crearIcono,

        iniciar: function (elementos) {
            layout = elementos.layout;
            listado = elementos.listado;
            mapa = elementos.mapa;
            marcador = elementos.marcador;
            vista = elementos.vista;
            construirMarcador();
            // Un solo oyente para las dos vistas del listado: el clic en cualquier parte de la fila selecciona
            listado.addEventListener("click", function (evento) {
                var fila = evento.target.closest("[data-folio]");
                if (fila) seleccionar(fila.dataset.folio);
            });
            // El doble clic llega después de dos clics: el folio ya está seleccionado y solo falta abrir la vista
            listado.addEventListener("dblclick", function (evento) {
                var fila = evento.target.closest("[data-folio]");
                if (!fila) return;
                seleccionar(fila.dataset.folio);
                abrirVista(false);
            });
            iniciarCierres();
        },

        // Con llamada en progreso o en lista negra se habilita "Asociar llamada" en la tarjeta
        fijarLlamada: function (activa) {
            llamadaActiva = activa;
            actualizarAsociarLlamada();
        }
    };
})(window.F7);
