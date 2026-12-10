/**
 * Arranque de la maqueta: pinta el listado y la captura, conecta los divisores,
 * el componente de llamada y la barra de la demo.
 */
(function (F7) {
    "use strict";

    var PREFIJO_CLAVE = "f7-maqueta:";
    var CLAVE_TEMA = PREFIJO_CLAVE + "tema";
    var CLAVE_OPCION = PREFIJO_CLAVE + "opcion";

    function crearElemento(etiqueta, clase, texto) {
        var elemento = document.createElement(etiqueta);
        if (clase) elemento.className = clase;
        if (texto !== undefined) elemento.textContent = texto;
        return elemento;
    }

    function crearTarjeta(incidente) {
        var tarjeta = crearElemento("li", "incident-card");
        tarjeta.dataset.folio = incidente.folio;

        var encabezado = crearElemento("div", "incident-card__head");
        var titulo = crearElemento("div", "incident-card__title");
        // El folio es el botón que recibe el teclado; el clic en cualquier parte de la fila lo atiende folio.js
        var folio = crearElemento("button", "incident-card__folio incident-card__folio--" + incidente.prioridad, incidente.folio);
        folio.type = "button";
        folio.title = F7.datos.nombresPrioridad[incidente.prioridad];
        titulo.appendChild(folio);
        titulo.appendChild(crearElemento("span", "incident-card__type", incidente.tipo));
        encabezado.appendChild(F7.folio.crearIcono(incidente));
        encabezado.appendChild(titulo);

        var llamante = crearElemento("p", "incident-card__caller", "No. llamante: ");
        llamante.appendChild(crearElemento("strong", "", incidente.llamante || "--"));

        tarjeta.appendChild(encabezado);
        tarjeta.appendChild(llamante);
        tarjeta.appendChild(crearElemento("p", "incident-card__address", incidente.direccion));
        tarjeta.appendChild(crearElemento("p", "incident-card__date", incidente.fecha));
        return tarjeta;
    }

    function pintarListado(lista) {
        var fragmento = document.createDocumentFragment();
        F7.datos.incidentes.forEach(function (incidente) {
            fragmento.appendChild(crearTarjeta(incidente));
        });
        lista.appendChild(fragmento);
    }

    // Celda de la tabla: el texto completo queda en title porque la celda lo trunca (Figma 377:98205)
    function crearCelda(clase, texto, claseTexto) {
        var celda = crearElemento("td", clase);
        var contenido = crearElemento("span", claseTexto, texto);
        contenido.title = texto;
        celda.appendChild(contenido);
        return celda;
    }

    function crearFila(incidente) {
        var fila = crearElemento("tr");
        fila.dataset.folio = incidente.folio;

        // Mismo botón que en las tarjetas: la fila entera es clicable con el mouse, el teclado entra por aquí
        var folio = crearElemento("td");
        var botonFolio = crearElemento("button", "incident-table__folio incident-table__folio--" + incidente.prioridad, incidente.folio);
        botonFolio.type = "button";
        botonFolio.title = incidente.folio + " · " + F7.datos.nombresPrioridad[incidente.prioridad];
        folio.appendChild(botonFolio);
        fila.appendChild(folio);

        fila.appendChild(crearCelda("", incidente.tipo, "incident-table__tipo incident-table__dos-lineas"));
        fila.appendChild(crearCelda("", incidente.llamante || "—", "incident-table__llamante incident-table__una-linea"));
        fila.appendChild(crearCelda("", incidente.direccion, "incident-table__dos-lineas"));

        // "30-11-2026 / 16:05:28 hrs" → día y hora en dos líneas, sin "hrs" (como en Figma)
        var partes = incidente.fecha.replace(/\s*hrs$/, "").split(" / ");
        var fecha = crearElemento("td");
        fecha.title = incidente.fecha;
        fecha.appendChild(crearElemento("span", "incident-table__fecha", partes[0]));
        if (partes[1]) fecha.appendChild(crearElemento("span", "incident-table__fecha", partes[1]));
        fila.appendChild(fecha);
        return fila;
    }

    function pintarTabla(cuerpo) {
        var fragmento = document.createDocumentFragment();
        F7.datos.incidentes.forEach(function (incidente) {
            fragmento.appendChild(crearFila(incidente));
        });
        cuerpo.appendChild(fragmento);
    }

    function pintarCorporaciones(lista) {
        F7.datos.corporaciones.forEach(function (corporacion) {
            var elemento = crearElemento("li");
            var boton = crearElemento("button", "corporation");
            boton.type = "button";
            boton.setAttribute("aria-pressed", "false");
            boton.setAttribute("aria-label", corporacion.nombre);
            var logo = crearElemento("img", "corporation__logo");
            logo.src = corporacion.logo;
            logo.alt = "";
            boton.appendChild(logo);
            boton.addEventListener("click", function () {
                boton.setAttribute("aria-pressed", boton.getAttribute("aria-pressed") === "true" ? "false" : "true");
            });
            elemento.appendChild(boton);
            lista.appendChild(elemento);
        });
    }

    function iniciarContadores(raiz) {
        raiz.querySelectorAll(".input-with-counter").forEach(function (envoltura) {
            var campo = envoltura.querySelector(".input");
            var cuenta = envoltura.querySelector(".input-with-counter__count");
            var actualizar = function () {
                cuenta.textContent = campo.value.length + "/" + campo.maxLength;
            };
            campo.addEventListener("input", actualizar);
            actualizar();
        });
    }

    /* —— Barra de la demo —— */

    var estadoActual = "sin-llamada";
    var incidenteAbierto = false;
    var llamadaIniciada = false;

    // La captura rápida (divisor y panel) solo existe mientras hay un incidente abierto.
    function mostrarCaptura(abierta) {
        document.getElementById("layout").classList.toggle("layout--captura", abierta);
        document.getElementById("panel-captura").hidden = !abierta;
        document.querySelector(".divider--capture").hidden = !abierta;
        document.getElementById("demo-cerrar-captura").disabled = !abierta;
    }

    function aplicarTema(claro) {
        if (claro) document.documentElement.setAttribute("data-theme", "light");
        else document.documentElement.removeAttribute("data-theme");
        F7.almacen.escribir(CLAVE_TEMA, claro ? "claro" : "oscuro");
    }

    function aplicarOpcion(opcion) {
        document.body.dataset.opcion = opcion;
        F7.almacen.escribir(CLAVE_OPCION, opcion);
    }

    // Se llama al cambiar el estado de la llamada, el incidente o la opción.
    function sincronizarBarra(estado, incidente) {
        if (estado !== undefined) estadoActual = estado;
        if (incidente !== undefined && incidente !== incidenteAbierto) {
            incidenteAbierto = incidente;
            mostrarCaptura(incidente);
            // "Crear incidente" desaparece al pulsarlo: el foco pasa al panel de captura que se abrió
            if (incidente && llamadaIniciada) {
                var panelCaptura = document.getElementById("panel-captura");
                panelCaptura.tabIndex = -1;
                panelCaptura.focus();
            }
        }
        document.querySelectorAll("[data-demo-estado]").forEach(function (chip) {
            chip.setAttribute("aria-pressed", chip.dataset.demoEstado === estadoActual ? "true" : "false");
        });
        document.querySelectorAll("[data-demo-opcion]").forEach(function (chip) {
            chip.setAttribute("aria-pressed", chip.dataset.demoOpcion === document.body.dataset.opcion ? "true" : "false");
        });
        // "Asociar llamada" de la tarjeta del folio solo se habilita con una llamada en curso
        F7.folio.fijarLlamada(estadoActual !== "sin-llamada" && estadoActual !== "entrante");
        if (F7.ia) F7.ia.alCambiarEstadoLlamada(estadoActual);
    }

    // Borra solo lo que guardó la maqueta, restablece el estado en vivo y recarga.
    function restablecer() {
        try { F7.almacen.borrarPrefijo(PREFIJO_CLAVE); } catch (e) {}
        var interruptorTema = document.getElementById("demo-tema");
        if (interruptorTema) interruptorTema.checked = false;
        aplicarTema(false);
        aplicarOpcion("B");
        if (F7.llamada && F7.llamada.cerrarIncidente) F7.llamada.cerrarIncidente();
        if (F7.llamada && F7.llamada.cambiarEstado) F7.llamada.cambiarEstado("en-progreso");
        sincronizarBarra();
        SaimonDS.toast({ intent: "info", title: "Maqueta restablecida", duration: 2000 });
        try { window.location.reload(); } catch (e) {}
    }

    function iniciarBarra() {
        var temaClaro = F7.almacen.leer(CLAVE_TEMA) === "claro";
        var interruptorTema = document.getElementById("demo-tema");
        interruptorTema.checked = temaClaro;
        aplicarTema(temaClaro);
        aplicarOpcion(F7.almacen.leer(CLAVE_OPCION) === "A" ? "A" : "B");

        document.querySelectorAll("[data-demo-estado]").forEach(function (chip) {
            chip.addEventListener("click", function () {
                F7.llamada.cambiarEstado(chip.dataset.demoEstado);
            });
        });
        document.querySelectorAll("[data-demo-opcion]").forEach(function (chip) {
            chip.addEventListener("click", function () {
                aplicarOpcion(chip.dataset.demoOpcion);
                F7.llamada.actualizar();
                sincronizarBarra();
            });
        });
        document.getElementById("demo-cerrar-captura").addEventListener("click", function () {
            F7.llamada.cerrarIncidente();
        });
        var btnIaPausa = document.getElementById("demo-ia-pausa");
        var btnIaReiniciar = document.getElementById("demo-ia-reiniciar");
        if (btnIaPausa && F7.ia) {
            btnIaPausa.addEventListener("click", function () { F7.ia.alternarPausa(); });
            F7.ia.suscribir(function (est) {
                btnIaPausa.textContent = est.pausada ? "Reanudar" : "Pausar";
                btnIaPausa.disabled = !est.enCurso || est.terminada;
            });
        }
        if (btnIaReiniciar && F7.ia) {
            btnIaReiniciar.addEventListener("click", function () { F7.ia.reiniciar(); });
        }
        interruptorTema.addEventListener("change", function () {
            aplicarTema(interruptorTema.checked);
        });
        document.getElementById("demo-restablecer").addEventListener("click", restablecer);
    }

    function iniciarControlesMapa() {
        var avisos = {
            "mapa-zoom-in": "Acercar mapa",
            "mapa-zoom-out": "Alejar mapa",
            "mapa-galeria": "Galería de mapas",
            "mapa-ventana": "Mapa abierto en otra ventana",
            "mapa-config": "Configuración del mapa",
            "mapa-notas": "Notas del mapa",
            "mapa-historial": "Historial del mapa",
            "mapa-geoit": "GeoIT",
            "mapa-videollamada": "Iniciando videollamada sin número (Cíclope)"
        };
        Object.keys(avisos).forEach(function (id) {
            var boton = document.getElementById(id);
            if (!boton) return;
            boton.addEventListener("click", function () {
                if (window.SaimonDS && window.SaimonDS.toast) {
                    window.SaimonDS.toast(avisos[id], "info");
                }
            });
        });
    }

    // Cada parte arranca por separado: si una falla, se avisa en consola y las demás siguen funcionando.
    function arrancar(nombre, tarea) {
        try {
            tarea();
        } catch (error) {
            console.error("Maqueta: falló el arranque de «" + nombre + "»", error);
        }
    }

    arrancar("listado", function () { pintarListado(document.getElementById("listado-incidentes")); });
    arrancar("tabla del listado", function () { pintarTabla(document.getElementById("tabla-incidentes")); });
    arrancar("folio", function () {
        F7.folio.iniciar({
            layout: document.getElementById("layout"),
            listado: document.getElementById("panel-listado"),
            mapa: document.getElementById("mapa"),
            marcador: document.getElementById("folio-marcador"),
            vista: document.getElementById("vista-previa")
        });
    });
    arrancar("corporaciones", function () { pintarCorporaciones(document.getElementById("lista-corporaciones")); });
    arrancar("contadores de caracteres", function () { iniciarContadores(document.getElementById("panel-captura")); });
    arrancar("orden de las secciones de la captura", F7.captura.iniciar);
    arrancar("IA en la llamada", function () {
        if (F7.ia) F7.ia.iniciar(F7.llamada ? F7.llamada.obtenerEstado() : "en-progreso");
    });
    arrancar("paneles", function () { F7.paneles.iniciar(document.getElementById("layout")); });
    arrancar("barra de la demo", iniciarBarra);
    arrancar("controles del mapa", iniciarControlesMapa);
    arrancar("llamada", function () {
        F7.llamada.iniciar(
            document.getElementById("llamada"),
            document.getElementById("llamada-integrada"),
            document.getElementById("llamada-marcador"),
            sincronizarBarra
        );
        llamadaIniciada = true;
    });
})(window.F7);
