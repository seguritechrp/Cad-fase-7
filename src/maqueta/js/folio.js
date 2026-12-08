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
    var tarjeta = null;     // tarjeta resumen del folio, sobre el mapa
    var marcador = null;    // marcador del folio en el mapa
    var vista = null;       // panel "Resumen de incidente" (vista previa), columna junto al listado
    var seleccionado = null; // folio (texto) del incidente seleccionado
    var vistaAbierta = false;
    var llamadaActiva = false;
    var botonAsociarLlamada = null;
    var botonVistaPrevia = null;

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

    /* —— Tarjeta resumen del folio (Figma 208:91094) —— */

    function linea(texto) {
        return elemento("p", "folio-resumen__linea", texto);
    }

    function construirEncabezado(incidente) {
        var encabezado = elemento("div", "folio-resumen__encabezado");

        var origen = crearIcono(incidente);
        origen.classList.add("folio-resumen__icono");
        encabezado.appendChild(origen);

        var datos = elemento("div", "folio-resumen__datos");
        datos.appendChild(elemento("p", "folio-resumen__folio", incidente.folio));
        datos.appendChild(elemento("p", "folio-resumen__tipo", incidente.tipo));
        var llamante = elemento("p", "folio-resumen__llamante", "No. llamante: ");
        llamante.appendChild(elemento("strong", "", incidente.llamante || "--"));
        datos.appendChild(llamante);
        encabezado.appendChild(datos);

        var acciones = elemento("div", "folio-resumen__acciones");
        var iconos = elemento("div", "folio-resumen__iconos");
        iconos.appendChild(boton("folio-resumen__icono-btn", "fas fa-eye", "Captura de datos del folio", function () {
            avisar("Captura de datos: pantalla fuera de esta maqueta");
        }));
        botonVistaPrevia = boton("folio-resumen__icono-btn", "fas fa-up-right-from-square", "Vista previa del folio", function () {
            abrirVista(true);
        });
        iconos.appendChild(botonVistaPrevia);
        iconos.appendChild(boton("folio-resumen__icono-btn", "fas fa-xmark", "Cerrar la tarjeta del folio", function () {
            cerrar(true);
        }));
        acciones.appendChild(iconos);

        var cronometro = elemento("span", "folio-resumen__cronometro");
        cronometro.title = "Tiempo del folio";
        cronometro.appendChild(icono("fas fa-clock"));
        cronometro.appendChild(elemento("span", "", incidente.tiempo));
        acciones.appendChild(cronometro);
        encabezado.appendChild(acciones);
        return encabezado;
    }

    function construirDetalle(incidente) {
        var detalle = elemento("div", "folio-resumen__detalle");
        detalle.appendChild(linea(incidente.direccion));
        detalle.appendChild(linea("ENTRE CALLES: " + (incidente.entreCalles || "--")));

        var coordenadas = elemento("p", "folio-resumen__linea folio-resumen__coordenadas");
        coordenadas.appendChild(elemento("span", "", "Latitud: " + incidente.latitud));
        coordenadas.appendChild(elemento("span", "", "Longitud: " + incidente.longitud));
        detalle.appendChild(coordenadas);

        detalle.appendChild(linea("Sector: " + incidente.sector));
        detalle.appendChild(linea("Subcentro: " + incidente.subcentro));
        detalle.appendChild(linea("Fecha/Hora de creación: " + incidente.fecha));
        detalle.appendChild(linea("Fecha/Hora de los hechos: " + incidente.hechos));
        return detalle;
    }

    // Barra de la derecha. Folio abierto: Reactivar deshabilitado; Asociar llamada solo con llamada activa.
    function construirBarra() {
        var barra = elemento("div", "folio-resumen__barra");

        var reactivar = boton("folio-resumen__barra-btn", "fas fa-folder-open", "Reactivar folio");
        reactivar.disabled = true;
        reactivar.title = "Reactivar folio: el folio está abierto";
        barra.appendChild(reactivar);

        barra.appendChild(boton("folio-resumen__barra-btn", "fas fa-arrow-right-arrow-left", "Asociar incidentes", function () {
            avisar("Asociar incidentes: pantalla fuera de esta maqueta");
        }));

        botonAsociarLlamada = boton("folio-resumen__barra-btn", "fas fa-arrow-right", "Asociar llamada", function () {
            avisar("Asociar llamada: pantalla fuera de esta maqueta");
        });
        barra.appendChild(botonAsociarLlamada);
        actualizarAsociarLlamada();
        return barra;
    }

    function actualizarAsociarLlamada() {
        if (!botonAsociarLlamada) return;
        botonAsociarLlamada.disabled = !llamadaActiva;
        botonAsociarLlamada.title = llamadaActiva ? "Asociar llamada" : "Asociar llamada: no hay una llamada activa";
    }

    function pintarTarjeta(incidente) {
        tarjeta.className = "folio-resumen folio-resumen--" + incidente.prioridad;
        tarjeta.setAttribute("aria-label", "Resumen del folio " + incidente.folio);

        var contenido = elemento("div", "folio-resumen__contenido");
        contenido.appendChild(construirEncabezado(incidente));
        contenido.appendChild(elemento("p", "folio-resumen__origen", "Origen de la emergencia: " + incidente.origen));
        contenido.appendChild(elemento("hr", "folio-resumen__separador"));
        contenido.appendChild(construirDetalle(incidente));

        tarjeta.replaceChildren(contenido, construirBarra());
        tarjeta.hidden = false;
    }

    /* —— Vista previa: panel "Resumen de incidente" (Figma 24:7595, "Section/Incidente/Resumen") —— */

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
        var titulo = elemento("h2", "vista-previa__titulo", "Resumen de incidente");
        titulo.id = "titulo-vista-previa";
        // Recibe el foco por código cuando se abre desde la tarjeta (el botón que se pulsó desaparece)
        titulo.tabIndex = -1;
        cabecera.appendChild(titulo);

        var acciones = elemento("div", "vista-previa__acciones");
        acciones.appendChild(boton("folio-resumen__icono-btn", "fas fa-up-right-from-square", "Abrir en ventana independiente", function () {
            avisar("Ventana independiente: fuera de esta maqueta");
        }));
        acciones.appendChild(boton("folio-resumen__icono-btn", "fas fa-xmark", "Cerrar la vista previa", function () {
            cerrarVista(true);
        }));
        cabecera.appendChild(acciones);
        return cabecera;
    }

    // Encabezado del folio: mismo bloque azul de la captura (.folio-card) con la franja de la prioridad
    function construirFolioVista(incidente) {
        var folio = elemento("div", "folio-card vista-previa__folio");

        var arriba = elemento("div", "folio-card__top");
        arriba.appendChild(elemento("span", "folio-card__meta", incidente.fecha));
        var etiquetas = elemento("div", "vista-previa__etiquetas");
        etiquetas.appendChild(elemento("span", "status status--info", "Abierto"));
        var cronometro = elemento("span", "status status--warning vista-previa__cronometro");
        cronometro.title = "Tiempo del folio";
        cronometro.appendChild(icono("fas fa-clock"));
        cronometro.appendChild(elemento("span", "", incidente.tiempo));
        etiquetas.appendChild(cronometro);
        arriba.appendChild(etiquetas);
        folio.appendChild(arriba);

        folio.appendChild(elemento("p", "folio-card__folio", incidente.folio));
        folio.appendChild(elemento("p", "vista-previa__tipo", incidente.tipo));
        folio.appendChild(elemento("p", "vista-previa__direccion", incidente.direccion));
        var coordenadas = elemento("p", "folio-card__coords");
        coordenadas.appendChild(elemento("span", "", "Longitud: " + incidente.longitud));
        coordenadas.appendChild(elemento("span", "", "Latitud: " + incidente.latitud));
        folio.appendChild(coordenadas);
        return folio;
    }

    function construirHechos(incidente) {
        var fila = elemento("p", "vista-previa__hechos");
        fila.appendChild(elemento("span", "", "Fecha/ hora de los hechos:"));
        fila.appendChild(elemento("span", "", incidente.hechos));
        return fila;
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

    function pintarVista(incidente) {
        vista.className = "vista-previa vista-previa--" + incidente.prioridad;

        var cuerpo = elemento("div", "vista-previa__cuerpo");
        cuerpo.appendChild(construirFolioVista(incidente));
        cuerpo.appendChild(construirHechos(incidente));
        cuerpo.appendChild(crearSeccion("Descripción:", true, elemento("p", "vista-previa__texto", incidente.descripcion)));
        cuerpo.appendChild(crearSeccion("Asignado a:", true, construirAsignadas(incidente)));
        cuerpo.appendChild(crearSeccion("Seguimiento:", true, construirSeguimiento(incidente)));
        cuerpo.appendChild(crearSeccion("Razonamiento por corporación:", false, construirRazonamiento(incidente)));
        cuerpo.appendChild(crearSeccion("Incidentes asociados:", false, construirAsociados(incidente)));

        vista.replaceChildren(construirCabeceraVista(), cuerpo);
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
        marcador.style.setProperty("--f7-folio-x", incidente.mapa.x + "%");
        marcador.style.setProperty("--f7-folio-y", incidente.mapa.y + "%");
        marcador.hidden = false;
    }

    /* —— Abrir y cerrar —— */

    function seleccionar(folio) {
        var incidente = buscarIncidente(folio);
        if (!incidente || folio === seleccionado) return;
        if (seleccionado) marcarFilas(seleccionado, false);
        seleccionado = folio;
        marcarFilas(folio, true);
        // Con la vista previa abierta, el otro folio se ve ahí y la tarjeta no aparece
        if (vistaAbierta) pintarVista(incidente);
        else pintarTarjeta(incidente);
        pintarMarcador(incidente);
    }

    // moverFoco: se abrió con el ícono de la tarjeta, que desaparece; el foco pasa al título del panel.
    function abrirVista(moverFoco) {
        if (!seleccionado || vistaAbierta) return;
        vistaAbierta = true;
        tarjeta.hidden = true;
        tarjeta.replaceChildren();
        botonAsociarLlamada = null;
        botonVistaPrevia = null;
        pintarVista(buscarIncidente(seleccionado));
        layout.classList.add("layout--vista");
        if (moverFoco) document.getElementById("titulo-vista-previa").focus();
    }

    // Vuelve la tarjeta del mismo folio; devolverFoco deja el foco en su ícono "Vista previa".
    function cerrarVista(devolverFoco) {
        if (!vistaAbierta) return;
        vistaAbierta = false;
        vista.hidden = true;
        vista.replaceChildren();
        layout.classList.remove("layout--vista");
        pintarTarjeta(buscarIncidente(seleccionado));
        if (devolverFoco) botonVistaPrevia.focus();
    }

    // devolverFoco: se cerró con ✕ o Escape; el botón que tenía el foco desaparece con la tarjeta.
    function cerrar(devolverFoco) {
        if (!seleccionado || vistaAbierta) return;
        var folio = seleccionado;
        seleccionado = null;
        marcarFilas(folio, false);
        tarjeta.hidden = true;
        tarjeta.replaceChildren();
        botonAsociarLlamada = null;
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
                // Escape cierra primero la vista previa y, con otro Escape, la tarjeta que vuelve
                if (vista.contains(evento.target) || listado.contains(evento.target)) cerrarVista(true);
            } else if (tarjeta.contains(evento.target) || listado.contains(evento.target)) {
                cerrar(true);
            }
        });

        // Clic en el mapa fuera de la tarjeta y de la llamada (el iframe de Google no se trata aquí: ver abajo).
        // La vista previa es un panel de trabajo: un clic en el mapa no la cierra.
        mapa.addEventListener("pointerdown", function (evento) {
            if (!evento.target.closest(".folio-resumen, .llamada-float, .llamada-marcador")) cerrar(false);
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
            tarjeta = elementos.tarjeta;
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
