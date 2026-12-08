/**
 * Componente de llamada flotante: estados, cronómetro, lista negra y no procedentes.
 * "Crear incidente" y las funciones (Remarcar, datos del llamante, asociar) viven en el pop-up
 * ANI/ALI del marcador del mapa (ajustes 7c · 1), no en esta tarjeta.
 * Con un incidente abierto la llamada cambia de variante (Figma 377:97860 / 377:97891 / 377:97923):
 *   - Opción B: sigue flotando sobre el mapa, sin "No procedente".
 *   - Opción A: se integra arriba del panel de captura (contenedor "integrado") y deja el mapa.
 * El estado, el incidente y los contadores se guardan con F7.almacen (localStorage). El cronómetro no
 * se guarda: arranca en 00:00:00 cada vez que empieza una llamada.
 */
(function (F7) {
    "use strict";

    var CLAVE_ESTADO = "f7-maqueta:llamada-estado";
    var CLAVE_CONTADORES = "f7-maqueta:contadores";
    var CLAVE_PESTANA = "f7-maqueta:llamada-pestana";
    var CLAVE_POSICION = "f7-maqueta:llamada-posicion";
    var CLAVE_INCIDENTE = "f7-maqueta:incidente";
    var PASO_TECLADO = 16;
    var ESTADOS = ["sin-llamada", "entrante", "en-progreso", "lista-negra"];
    var PESTANAS = ["transcripcion", "historial"];

    var contenedor = null;   // tarjeta flotante sobre el mapa
    var integrado = null;    // llamada integrada en la captura (Opción A)
    var marcador = null;     // marcador de la llamada en el mapa, con geocerca y pop-up ANI/ALI
    var botonCrear = null;   // botón "Crear incidente" dentro del pop-up ANI/ALI
    var destino = null;      // el de los dos donde se pintó la llamada
    var incidente = false;   // true desde que se pulsa "Crear incidente"
    var estado = "sin-llamada";
    var desplegado = false;
    var pestana = "transcripcion";
    var posicion = null;
    var segundos = 0;
    var reloj = null;
    var contadores = { procedentes: 0, noProcedentes: 0 };
    var alCambiar = function () {};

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
        nodo.appendChild(icono(iconoClase));
        if (alPulsar) nodo.addEventListener("click", alPulsar);
        return nodo;
    }

    function formatearDuracion(total) {
        var dos = function (n) { return (n < 10 ? "0" : "") + n; };
        return dos(Math.floor(total / 3600)) + ":" + dos(Math.floor(total / 60) % 60) + ":" + dos(total % 60);
    }

    function enLlamada() {
        return estado !== "sin-llamada";
    }

    // "flotante": tarjeta completa · "con-incidente": Opción B · "integrada": Opción A
    function variante() {
        if (!enLlamada() || !incidente) return "flotante";
        return document.body.dataset.opcion === "A" ? "integrada" : "con-incidente";
    }

    function leerContadores() {
        try {
            var guardado = JSON.parse(F7.almacen.leer(CLAVE_CONTADORES));
            if (guardado && typeof guardado.procedentes === "number" && typeof guardado.noProcedentes === "number") {
                return guardado;
            }
        } catch (error) {
            // Dato guardado no válido: se usan los iniciales.
        }
        return {
            procedentes: F7.datos.contadoresIniciales.procedentes,
            noProcedentes: F7.datos.contadoresIniciales.noProcedentes
        };
    }

    function guardarContadores() {
        F7.almacen.escribir(CLAVE_CONTADORES, JSON.stringify(contadores));
    }

    function iniciarReloj() {
        segundos = 0;
        reloj = setInterval(function () {
            segundos++;
            var cronometro = destino.querySelector(".llamada__cronometro");
            if (cronometro) cronometro.textContent = formatearDuracion(segundos);
        }, 1000);
    }

    function detenerReloj() {
        clearInterval(reloj);
        reloj = null;
        segundos = 0;
    }

    function avisar(texto) {
        SaimonDS.toast({ intent: "info", title: texto, duration: 4000 });
    }

    // Zona para mover la llamada: con el mouse se arrastra, con el teclado se mueve con las flechas.
    function marcarAsa(nodo) {
        nodo.classList.add("llamada__asa");
        nodo.tabIndex = 0;
        nodo.setAttribute("role", "group");
        nodo.setAttribute("aria-label", "Mover la llamada: arrastre o use las flechas del teclado");
        return nodo;
    }

    function construirSinLlamada() {
        var fila = elemento("div", "llamada__vacia");
        var asa = marcarAsa(elemento("div", "llamada__vacia-asa"));
        asa.appendChild(icono("fas fa-phone llamada__vacia-icono"));
        asa.appendChild(elemento("p", "llamada__vacia-texto", "Sin llamada entrante"));
        fila.appendChild(asa);
        return fila;
    }

    // conAsa: flotante (se arrastra). Integrada en la captura no se mueve.
    function construirCabecera(conAsa) {
        var cabecera = elemento("div", "llamada__cabecera");
        if (conAsa) marcarAsa(cabecera);

        var avatar = elemento("span", "llamada__avatar" + (estado === "entrante" ? " llamada__avatar--entrante" : ""));
        avatar.appendChild(icono("fas fa-mobile-screen-button"));

        var datos = elemento("div", "llamada__datos");
        var textoEstado = estado === "entrante" ? "Llamada entrante" : "En progreso";
        var etiqueta = elemento("p", "llamada__estado-texto", "Móvil · " + textoEstado);
        etiqueta.setAttribute("aria-live", "polite");
        datos.appendChild(etiqueta);
        datos.appendChild(elemento("p", "llamada__numero", F7.datos.llamada.numero));

        var tiempo = elemento("div", "llamada__tiempo");
        var pastilla = elemento("span", "llamada__cronometro-pill");
        pastilla.appendChild(icono("fas fa-phone"));
        pastilla.appendChild(elemento("span", "llamada__cronometro", formatearDuracion(segundos)));
        tiempo.appendChild(pastilla);
        tiempo.appendChild(elemento("span", "llamada__fecha", F7.datos.llamada.fecha));
        datos.appendChild(tiempo);

        cabecera.appendChild(avatar);
        cabecera.appendChild(datos);
        return cabecera;
    }

    function construirAlertaListaNegra() {
        var alerta = elemento("div", "alert alert--warning alert--compact");
        alerta.setAttribute("role", "status");
        alerta.appendChild(icono("fas fa-user-slash alert__icon"));
        alerta.appendChild(elemento("p", "", "En lista negra por: " + F7.datos.llamada.listaNegraPor));
        return alerta;
    }

    function registrarNoProcedente(motivo) {
        contadores.noProcedentes++;
        guardarContadores();
        SaimonDS.toast({ intent: "success", title: "Llamada registrada como no procedente: " + motivo.nombre });
        cambiarEstado("sin-llamada");
    }

    function construirMotivos() {
        var bloque = elemento("div", "llamada__bloque");
        bloque.appendChild(elemento("p", "llamada__seccion-titulo", "No procedente"));
        var lista = elemento("div", "llamada__motivos");
        F7.datos.llamada.motivos.forEach(function (motivo) {
            var envoltura = elemento("span", "llamada-motivo");
            var idTooltip = "motivo-" + motivo.id;
            var accion = boton("btn btn--primary llamada__motivo", "fas " + motivo.icono, motivo.nombre, function () {
                registrarNoProcedente(motivo);
            });
            accion.setAttribute("aria-describedby", idTooltip);
            var tooltip = elemento("span", "llamada-tooltip", motivo.nombre);
            tooltip.id = idTooltip;
            tooltip.setAttribute("role", "tooltip");
            envoltura.appendChild(accion);
            envoltura.appendChild(tooltip);
            lista.appendChild(envoltura);
        });
        bloque.appendChild(lista);
        return bloque;
    }

    function contador(clase, cifra, etiqueta) {
        var nodo = elemento("span", clase);
        nodo.appendChild(elemento("strong", "", String(cifra)));
        nodo.appendChild(document.createTextNode(" " + etiqueta));
        return nodo;
    }

    function construirContadores() {
        var fila = elemento("div", "llamada__contadores");
        fila.appendChild(contador("badge badge--success", contadores.procedentes, "Procedentes"));
        fila.appendChild(contador("badge badge--warning", contadores.noProcedentes, "No procedentes"));
        fila.appendChild(contador("badge llamada__total", contadores.procedentes + contadores.noProcedentes, "Totales"));
        return fila;
    }

    /* —— Desplegable: transcripción e historial —— */

    function construirTranscripcion() {
        var lista = elemento("div", "llamada__mensajes");
        F7.datos.llamada.transcripcion.forEach(function (mensaje) {
            var esLlamante = mensaje.de === "llamante";
            var bloque = elemento("div", "llamada__mensaje llamada__mensaje--" + mensaje.de);
            var autor = esLlamante ? F7.datos.llamada.numero : "Operador 911";
            bloque.appendChild(elemento("p", "llamada__mensaje-meta", autor + " · " + mensaje.hora));
            bloque.appendChild(elemento("p", "llamada__mensaje-texto", mensaje.texto));
            lista.appendChild(bloque);
        });
        return lista;
    }

    function construirHistorial() {
        var lista = elemento("ol", "llamada__linea");
        F7.datos.llamada.historial.forEach(function (llamada) {
            var fila = elemento("li", "llamada__registro");
            var variante = llamada.procedente ? "procedente" : "no-procedente";
            fila.appendChild(elemento("span", "llamada__punto llamada__punto--" + variante));
            var tarjeta = elemento("div", "llamada__tarjeta llamada__tarjeta--" + variante);

            var cabecera = elemento("div", "llamada__tarjeta-cabecera");
            cabecera.appendChild(elemento("span", "llamada__tarjeta-estado", llamada.procedente ? "Procedente" : "No procedente"));
            cabecera.appendChild(elemento("span", "llamada__tarjeta-fecha", llamada.fecha));
            tarjeta.appendChild(cabecera);

            if (llamada.folio) tarjeta.appendChild(elemento("p", "llamada__tarjeta-folio", llamada.folio));

            var tipo = elemento("div", "llamada__tarjeta-tipo");
            tipo.appendChild(elemento("span", "llamada__prioridad llamada__prioridad--" + (llamada.prioridad || "ninguna")));
            tipo.appendChild(elemento("span", "", llamada.tipo));
            tarjeta.appendChild(tipo);

            tarjeta.appendChild(elemento("p", "llamada__tarjeta-direccion", llamada.direccion));
            fila.appendChild(tarjeta);
            lista.appendChild(fila);
        });
        return lista;
    }

    function construirPestana(clave, texto, seleccionada) {
        var tab = elemento("button", "tabs__tab", texto);
        tab.type = "button";
        tab.setAttribute("role", "tab");
        tab.id = "llamada-tab-" + clave;
        tab.dataset.pestana = clave;
        tab.setAttribute("aria-controls", "llamada-panel-" + clave);
        tab.setAttribute("aria-selected", seleccionada ? "true" : "false");
        return tab;
    }

    function construirPanel(clave, contenido) {
        var panel = elemento("div", "tabs__panel llamada__panel");
        panel.id = "llamada-panel-" + clave;
        panel.setAttribute("role", "tabpanel");
        panel.setAttribute("aria-labelledby", "llamada-tab-" + clave);
        // El panel se desplaza: con tabindex se puede leer con el teclado.
        panel.tabIndex = 0;
        panel.appendChild(contenido);
        return panel;
    }

    function construirPestanas() {
        var tabs = elemento("div", "tabs llamada__tabs");

        var fila = elemento("div", "llamada__tabs-fila");
        var lista = elemento("div", "tabs__list");
        lista.setAttribute("role", "tablist");
        lista.setAttribute("aria-label", "Transcripción e historial de la llamada");
        lista.appendChild(construirPestana("transcripcion", "Transcripción llamada", pestana === "transcripcion"));
        lista.appendChild(construirPestana("historial", "Historial de llamadas (" + F7.datos.llamada.historial.length + ")", pestana === "historial"));
        fila.appendChild(lista);
        fila.appendChild(boton("llamada__ventana", "fas fa-up-right-from-square", "Abrir en ventana independiente", function () {
            avisar("Ventana independiente: fuera de esta maqueta");
        }));
        tabs.appendChild(fila);

        tabs.appendChild(construirPanel("transcripcion", construirTranscripcion()));
        tabs.appendChild(construirPanel("historial", construirHistorial()));

        // components.js (SaimonDS.init, que se llama en pintar) maneja clic y flechas.
        // Aquí solo se recuerda la pestaña elegida: con clic, y con el foco que mueven las flechas.
        function recordar(evento) {
            var tab = evento.target.closest('[role="tab"]');
            if (!tab) return;
            pestana = tab.dataset.pestana;
            F7.almacen.escribir(CLAVE_PESTANA, pestana);
        }
        lista.addEventListener("click", recordar);
        lista.addEventListener("focusin", recordar);
        return tabs;
    }

    function construirDesplegar() {
        var desplegar = elemento("button", "llamada__desplegar" + (desplegado ? " llamada__desplegar--abierto" : ""));
        desplegar.type = "button";
        desplegar.setAttribute("aria-expanded", desplegado ? "true" : "false");
        desplegar.setAttribute("aria-label", desplegado ? "Contraer transcripción e historial" : "Desplegar transcripción e historial");
        desplegar.appendChild(icono("fas " + (desplegado ? "fa-chevron-up" : "fa-chevron-down")));
        desplegar.addEventListener("click", alternarDesplegable);
        return desplegar;
    }

    function alternarDesplegable() {
        desplegado = !desplegado;
        pintar();
        // pintar() rehace el DOM: se devuelve el foco al botón para no perder la posición del teclado.
        var nuevo = destino.querySelector(".llamada__desplegar");
        if (nuevo) nuevo.focus();
    }

    /* —— Marcador en el mapa: geocerca, pop-up ANI/ALI completo y círculo con teléfono (Figma 377:103233) —— */

    function construirMarcador() {
        var ubicacion = F7.datos.llamada.ubicacion;

        var geocerca = elemento("span", "llamada-marcador__geocerca");
        geocerca.setAttribute("aria-hidden", "true");

        var popup = elemento("section", "llamada-marcador__popup");
        popup.setAttribute("aria-label", "Ubicación de la llamada (ANI/ALI)");

        var acciones = elemento("div", "llamada-marcador__acciones");
        [
            { id: "remarcar", icono: "fas fa-phone-volume", etiqueta: "Remarcar", alPulsar: function () { avisar("Remarcando " + F7.datos.llamada.numero); } },
            { id: "datos", icono: "fas fa-address-card", etiqueta: "Datos del llamante", alPulsar: function () { avisar("Datos del llamante: pantalla fuera de esta maqueta"); } },
            { id: "asociar", icono: "fas fa-arrow-right", etiqueta: "Asociar llamada a incidente", alPulsar: function () { avisar("Asociar llamada: selecciona un incidente"); } }
        ].forEach(function (item) {
            var envoltura = elemento("span", "llamada-marcador__accion-wrap");
            var idTooltip = "marcador-accion-" + item.id;
            var accion = boton("llamada-marcador__accion", item.icono, item.etiqueta, item.alPulsar);
            accion.setAttribute("aria-describedby", idTooltip);
            var tooltip = elemento("span", "llamada-tooltip llamada-marcador__tooltip", item.etiqueta);
            tooltip.id = idTooltip;
            tooltip.setAttribute("role", "tooltip");
            envoltura.appendChild(accion);
            envoltura.appendChild(tooltip);
            acciones.appendChild(envoltura);
        });
        popup.appendChild(acciones);

        var centro = elemento("div", "llamada-marcador__centro");
        centro.appendChild(elemento("p", "llamada-marcador__etiqueta", "ANI / ALI"));
        centro.appendChild(elemento("p", "llamada-marcador__direccion", ubicacion.direccion));
        centro.appendChild(elemento("p", "llamada-marcador__ciudad", ubicacion.ciudad));

        var coordenadas = elemento("p", "llamada-marcador__coordenadas");
        [["Longitud: ", ubicacion.longitud], ["Latitud: ", ubicacion.latitud]].forEach(function (par) {
            var dato = elemento("span", "");
            dato.appendChild(elemento("strong", "", par[0]));
            dato.appendChild(document.createTextNode(par[1]));
            coordenadas.appendChild(dato);
        });
        centro.appendChild(coordenadas);
        popup.appendChild(centro);

        botonCrear = elemento("button", "btn btn--primary llamada-marcador__crear", "Crear incidente");
        botonCrear.type = "button";
        botonCrear.addEventListener("click", abrirIncidente);
        popup.appendChild(botonCrear);

        var punto = elemento("span", "llamada-marcador__punto");
        punto.setAttribute("aria-hidden", "true");
        punto.appendChild(icono("fas fa-phone"));

        marcador.appendChild(geocerca);
        marcador.appendChild(popup);
        marcador.appendChild(punto);
    }

    // Solo con la llamada en progreso o en lista negra: sin llamada (y entrante, aún sin contestar) no hay marcador.
    function mostrarMarcador() {
        marcador.hidden = estado !== "en-progreso" && estado !== "lista-negra";
        if (botonCrear) {
            botonCrear.disabled = incidente;
            botonCrear.title = incidente ? "Ya hay un incidente abierto" : "";
        }
    }

    // Opción A (Figma 377:97891 y 377:97923): encabezado con datos de la llamada,
    // y debajo los contadores con el chevron al final de la misma fila.
    function pintarIntegrada() {
        var encabezado = elemento("div", "llamada__encabezado");
        encabezado.appendChild(construirCabecera(false));
        integrado.appendChild(encabezado);
        if (estado === "lista-negra") integrado.appendChild(construirAlertaListaNegra());

        var desglose = elemento("div", "llamada__desglose");
        desglose.appendChild(construirContadores());
        desglose.appendChild(construirDesplegar());
        integrado.appendChild(desglose);

        if (desplegado) {
            integrado.appendChild(construirPestanas());
            SaimonDS.init(integrado);
        }
    }

    function pintar() {
        var modo = variante();
        var integrada = modo === "integrada";
        destino = integrada ? integrado : contenedor;

        contenedor.replaceChildren();
        integrado.replaceChildren();
        // En la Opción A la tarjeta del mapa no se muestra: la llamada vive en la captura.
        contenedor.hidden = integrada;
        integrado.hidden = !integrada;
        contenedor.dataset.estado = estado;
        integrado.dataset.estado = estado;
        contenedor.dataset.variante = modo;
        contenedor.classList.toggle("llamada-float--vacia", !enLlamada());
        mostrarMarcador();

        if (!enLlamada()) {
            contenedor.appendChild(construirSinLlamada());
            return;
        }
        if (integrada) {
            pintarIntegrada();
            return;
        }
        contenedor.appendChild(construirCabecera(true));
        if (estado === "lista-negra") contenedor.appendChild(construirAlertaListaNegra());
        // "No procedente" solo existe antes de crear el incidente
        if (!incidente) contenedor.appendChild(construirMotivos());
        contenedor.appendChild(construirContadores());
        if (desplegado) {
            contenedor.appendChild(construirPestanas());
            // Las pestañas se crean cada vez que se pinta: components.js las conecta ya dentro del documento.
            SaimonDS.init(contenedor);
        }
        contenedor.appendChild(construirDesplegar());
    }

    function cambiarEstado(nuevo) {
        if (ESTADOS.indexOf(nuevo) === -1 || nuevo === estado) return;
        estado = nuevo;
        if (!enLlamada()) {
            detenerReloj();
            desplegado = false;
        } else if (!reloj) {
            iniciarReloj();
        }
        F7.almacen.escribir(CLAVE_ESTADO, estado);
        pintar();
        alCambiar(estado, incidente);
    }

    /* —— Incidente: "Crear incidente" abre la captura rápida —— */

    function fijarIncidente(abierto) {
        if (incidente === abierto) return;
        incidente = abierto;
        F7.almacen.escribir(CLAVE_INCIDENTE, abierto ? "1" : "0");
        pintar();
        alCambiar(estado, incidente);
    }

    function abrirIncidente() {
        fijarIncidente(true);
    }

    function cerrarIncidente() {
        fijarIncidente(false);
    }

    /* —— Arrastre: la llamada flota sobre el mapa y no sale de él —— */

    // posicion = esquina superior izquierda en px, relativa al mapa. null = posición inicial (centrada arriba).
    function limitar(valor, maximo) {
        return Math.min(Math.max(0, Math.round(valor)), Math.max(0, maximo));
    }

    function colocar(x, y, guardar) {
        var mapa = contenedor.parentElement;
        posicion = {
            x: limitar(x, mapa.clientWidth - contenedor.offsetWidth),
            y: limitar(y, mapa.clientHeight - contenedor.offsetHeight)
        };
        contenedor.classList.add("llamada-float--movida");
        contenedor.style.setProperty("--f7-llamada-x", posicion.x + "px");
        contenedor.style.setProperty("--f7-llamada-y", posicion.y + "px");
        if (guardar) F7.almacen.escribir(CLAVE_POSICION, JSON.stringify(posicion));
    }

    function posicionActual() {
        var caja = contenedor.getBoundingClientRect();
        var mapa = contenedor.parentElement.getBoundingClientRect();
        return { x: caja.left - mapa.left, y: caja.top - mapa.top };
    }

    function iniciarArrastre() {
        var mapa = contenedor.parentElement;

        contenedor.addEventListener("pointerdown", function (evento) {
            var asa = evento.target.closest(".llamada__asa");
            if (!asa || evento.button !== 0) return;
            evento.preventDefault();
            asa.setPointerCapture(evento.pointerId);
            contenedor.classList.add("is-dragging");
            // El iframe del mapa (otro origen) no debe tragarse los eventos mientras se arrastra.
            mapa.classList.add("is-arrastrando");

            var inicio = { x: evento.clientX, y: evento.clientY };
            var origen = posicionActual();

            function mover(e) {
                colocar(origen.x + e.clientX - inicio.x, origen.y + e.clientY - inicio.y, false);
            }

            function soltar() {
                asa.removeEventListener("pointermove", mover);
                asa.removeEventListener("pointerup", soltar);
                asa.removeEventListener("pointercancel", soltar);
                contenedor.classList.remove("is-dragging");
                mapa.classList.remove("is-arrastrando");
                if (posicion) colocar(posicion.x, posicion.y, true);
            }

            asa.addEventListener("pointermove", mover);
            asa.addEventListener("pointerup", soltar);
            asa.addEventListener("pointercancel", soltar);
        });

        // Alternativa de teclado: el asa enfocada se mueve 16 px con cada flecha.
        contenedor.addEventListener("keydown", function (evento) {
            if (!evento.target.classList.contains("llamada__asa")) return;
            var paso = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[evento.key];
            if (!paso) return;
            evento.preventDefault();
            var actual = posicion || posicionActual();
            colocar(actual.x + paso[0] * PASO_TECLADO, actual.y + paso[1] * PASO_TECLADO, true);
        });

        // Si cambia el tamaño del mapa (divisores, ventana) o el de la llamada (desplegable), sigue dentro.
        if (window.ResizeObserver) {
            var observador = new ResizeObserver(function () {
                // Oculta (Opción A) mide 0: se espera a que vuelva a mostrarse
                if (posicion && !contenedor.hidden) colocar(posicion.x, posicion.y, false);
            });
            observador.observe(mapa);
            observador.observe(contenedor);
        }

        try {
            var guardada = JSON.parse(F7.almacen.leer(CLAVE_POSICION));
            if (guardada && typeof guardada.x === "number" && typeof guardada.y === "number") {
                colocar(guardada.x, guardada.y, false);
            }
        } catch (error) {
            // Posición guardada no válida: se queda en la inicial.
        }
    }

    F7.llamada = {
        // alCambiarEstado(estado, incidente) se llama al arrancar y con cada cambio de estado o de incidente.
        iniciar: function (elementoContenedor, elementoIntegrado, elementoMarcador, alCambiarEstado) {
            contenedor = elementoContenedor;
            integrado = elementoIntegrado;
            marcador = elementoMarcador;
            destino = contenedor;
            construirMarcador();
            if (alCambiarEstado) alCambiar = alCambiarEstado;
            contadores = leerContadores();
            incidente = F7.almacen.leer(CLAVE_INCIDENTE) === "1";
            var guardado = F7.almacen.leer(CLAVE_ESTADO);
            estado = ESTADOS.indexOf(guardado) !== -1 ? guardado : "sin-llamada";
            var pestanaGuardada = F7.almacen.leer(CLAVE_PESTANA);
            if (PESTANAS.indexOf(pestanaGuardada) !== -1) pestana = pestanaGuardada;
            if (enLlamada()) iniciarReloj();
            pintar();
            iniciarArrastre();
            alCambiar(estado, incidente);
        },
        cambiarEstado: cambiarEstado,
        cerrarIncidente: cerrarIncidente,
        // Cambió la opción A/B de la demo: se vuelve a pintar en el lugar que corresponde
        actualizar: pintar
    };
})(window.F7);
