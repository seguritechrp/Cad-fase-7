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
    var CLAVE_TAMANO = "f7-maqueta:llamada-tamano";
    var CLAVE_INCIDENTE = "f7-maqueta:incidente";
    var PASO_TECLADO = 16;
    var ANCHO_MIN = 360;
    var ANCHO_MAX = 760;
    var SCROLL_MIN = 120;
    var ESTADOS = ["sin-llamada", "entrante", "en-progreso", "lista-blanca", "lista-negra", "medida-cautelar"];
    var PESTANAS = ["transcripcion", "procedentes", "no-procedentes", "ultimos-folios"];

    var contenedor = null;   // tarjeta flotante sobre el mapa
    var integrado = null;    // llamada integrada en la captura (Opción A)
    var marcador = null;     // marcador de la llamada en el mapa, con geocerca y pop-up ANI/ALI
    var botonCrear = null;   // botón "Crear incidente" dentro del pop-up ANI/ALI
    var destino = null;      // el de los dos donde se pintó la llamada
    var incidente = false;   // true desde que se pulsa "Crear incidente"
    var estado = "sin-llamada";
    var desplegado = false;
    var pestana = "transcripcion";
    var foliosCercanosActivos = false;
    var ordenFechaDesc = true;
    var usandoDefault = false;
    var posicion = null;
    var tamano = null;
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

    function claseCronometro(seg) {
        if (seg >= 180) return "llamada__cronometro-pill--rojo";
        if (seg >= 60) return "llamada__cronometro-pill--amarillo";
        return "llamada__cronometro-pill--verde";
    }

    function iniciarReloj() {
        segundos = 0;
        reloj = setInterval(function () {
            segundos++;
            var cronometro = destino.querySelector(".llamada__cronometro");
            if (cronometro) cronometro.textContent = formatearDuracion(segundos);
            var pill = destino.querySelector(".llamada__cronometro-pill");
            if (pill) pill.className = "llamada__cronometro-pill " + claseCronometro(segundos);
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

    // Indicador del escenario activo con salto de línea tras los dos puntos:
    // renglón 1 en light (etiqueta) y renglón 2 en bold (motivo).
    function construirIndicadores() {
        var mapa = {
            "lista-blanca": { clase: "llamada__ojo--blanca", icono: "fas fa-eye", etiqueta: "En lista blanca por:", motivo: F7.datos.llamada.listaBlancaPor },
            "lista-negra": { clase: "llamada__ojo--negra", icono: "fas fa-eye", etiqueta: "En lista negra por:", motivo: F7.datos.llamada.listaNegraPor },
            "medida-cautelar": { clase: "llamada__ojo--cautelar", icono: "fas fa-star", etiqueta: "Medida cautelar:", motivo: F7.datos.llamada.medidaCautelarPor }
        };
        var item = mapa[estado];
        if (!item) return null;

        var barra = elemento("div", "llamada__indicadores");
        var btn = elemento("button", "llamada__ojo " + item.clase);
        btn.type = "button";
        btn.setAttribute("aria-label", item.etiqueta + " " + item.motivo);
        btn.appendChild(icono(item.icono));
        var texto = elemento("span", "llamada__ojo-texto");
        texto.appendChild(elemento("span", "llamada__ojo-etiqueta", item.etiqueta));
        texto.appendChild(elemento("span", "llamada__ojo-motivo", item.motivo));
        btn.appendChild(texto);
        btn.addEventListener("click", function (evento) {
            evento.stopPropagation();
            avisar(item.etiqueta + " " + item.motivo);
        });
        barra.appendChild(btn);
        return barra;
    }

    // conAsa: flotante (se arrastra). Integrada en la captura no se mueve.
    function construirCabecera(conAsa) {
        var cabecera = elemento("div", "llamada__cabecera");
        if (conAsa) marcarAsa(cabecera);

        var avatar = elemento("span", "llamada__avatar" + (estado === "entrante" ? " llamada__avatar--entrante" : ""));
        avatar.appendChild(icono("fas fa-mobile-screen-button"));

        var datos = elemento("div", "llamada__datos");
        var filaSuperior = elemento("div", "llamada__fila-superior");
        var textoEstado = estado === "entrante" ? "Llamada entrante" : "En progreso";
        var etiqueta = elemento("p", "llamada__estado-texto", "Móvil · " + textoEstado);
        etiqueta.setAttribute("aria-live", "polite");
        filaSuperior.appendChild(etiqueta);
        var indicador = construirIndicadores();
        if (indicador) filaSuperior.appendChild(indicador);
        datos.appendChild(filaSuperior);
        datos.appendChild(elemento("p", "llamada__numero", F7.datos.llamada.numero));

        var tiempo = elemento("div", "llamada__tiempo");
        var pastilla = elemento("span", "llamada__cronometro-pill " + claseCronometro(segundos));
        pastilla.appendChild(icono("fas fa-phone"));
        pastilla.appendChild(elemento("span", "llamada__cronometro", formatearDuracion(segundos)));
        tiempo.appendChild(pastilla);
        tiempo.appendChild(elemento("span", "llamada__fecha", F7.datos.llamada.fecha));
        datos.appendChild(tiempo);

        cabecera.appendChild(avatar);
        cabecera.appendChild(datos);
        return cabecera;
    }

    function registrarNoProcedente(motivo) {
        contadores.noProcedentes++;
        guardarContadores();
        SaimonDS.toast({ intent: "success", title: "Llamada registrada como no procedente: " + motivo.nombre });
        cambiarEstado("sin-llamada");
    }

    function construirMotivos() {
        var bloque = elemento("div", "llamada__bloque");
        bloque.appendChild(elemento("p", "llamada__seccion-titulo", "No procedentes"));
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

    /* —— Desplegable: transcripción (con IA 7d), procedentes y no procedentes —— */

    function resaltarPalabrasClave(texto, palabras) {
        var frag = document.createDocumentFragment();
        if (!palabras || !palabras.length) {
            frag.appendChild(document.createTextNode(texto));
            return frag;
        }
        var escapadas = palabras.map(function (p) {
            return p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        });
        var regex = new RegExp("(" + escapadas.join("|") + ")", "gi");
        var partes = texto.split(regex);
        partes.forEach(function (parte) {
            if (!parte) return;
            var coincide = palabras.some(function (p) { return p.toLowerCase() === parte.toLowerCase(); });
            if (coincide) {
                var mark = document.createElement("mark");
                mark.className = "ia-clave";
                mark.textContent = parte;
                frag.appendChild(mark);
            } else {
                frag.appendChild(document.createTextNode(parte));
            }
        });
        return frag;
    }

    function construirTranscripcion() {
        var contenedorTx = elemento("div", "ia-transcripcion");
        var estIA = F7.ia ? F7.ia.obtenerEstado() : null;
        var categorias = (F7.datos.ia && F7.datos.ia.categoriasMinimas) ? F7.datos.ia.categoriasMinimas : [];

        // Cabecera fija: estado del llamante + Información mínima n/5
        var cab = elemento("div", "ia-cabecera");
        if (estIA && estIA.estadoLlamante) {
            var alerta = elemento("div", "ia-estado-llamante");
            alerta.setAttribute("role", "status");
            alerta.appendChild(icono("fas fa-triangle-exclamation"));
            alerta.appendChild(elemento("span", "", estIA.estadoLlamante));
            cab.appendChild(alerta);
        }

        if (categorias.length) {
            var minima = elemento("div", "ia-minima");
            var minHead = elemento("div", "ia-minima__head");
            var minTitulo = elemento("span", "ia-minima__titulo");
            minTitulo.appendChild(icono("fas fa-wand-magic-sparkles"));
            minTitulo.appendChild(document.createTextNode(" Información mínima"));
            var cubiertas = estIA ? estIA.cubiertas : [];
            var cuenta = elemento("span", "ia-minima__cuenta", cubiertas.length + "/" + categorias.length);
            minHead.appendChild(minTitulo);
            minHead.appendChild(cuenta);
            minima.appendChild(minHead);

            var chips = elemento("div", "ia-minima__chips");
            categorias.forEach(function (cat) {
                var cubierta = cubiertas.indexOf(cat) !== -1;
                var chip = elemento("span", "ia-chip" + (cubierta ? " is-cubierto" : ""));
                if (cubierta) chip.appendChild(icono("fas fa-check"));
                chip.appendChild(document.createTextNode(cat));
                chips.appendChild(chip);
            });
            minima.appendChild(chips);
            cab.appendChild(minima);
        }
        contenedorTx.appendChild(cab);

        // Mensajes de la conversación
        var lista = elemento("div", "llamada__mensajes");
        var mensajes = estIA ? estIA.mensajes : F7.datos.llamada.transcripcion;
        if (!mensajes.length) {
            lista.appendChild(elemento("p", "llamada__vacio", "Esperando audio de la llamada…"));
        } else {
            mensajes.forEach(function (mensaje) {
                var esLlamante = mensaje.de === "llamante";
                var bloque = elemento("div", "llamada__mensaje llamada__mensaje--" + mensaje.de);
                var autor = esLlamante ? F7.datos.llamada.numero : "Operador 911";
                var meta = elemento("p", "llamada__mensaje-meta");
                if (esLlamante) {
                    var av = elemento("span", "ia-avatar-llamante");
                    av.setAttribute("aria-hidden", "true");
                    av.appendChild(icono("fas fa-user"));
                    meta.appendChild(av);
                }
                if (esLlamante && mensaje.idioma) {
                    meta.appendChild(elemento("span", "ia-idioma", mensaje.idioma));
                }
                if (mensaje.origenIA) {
                    var badgeIA = elemento("span", "ia-etiqueta");
                    badgeIA.appendChild(icono("fas fa-wand-magic-sparkles"));
                    badgeIA.appendChild(document.createTextNode(" IA"));
                    meta.appendChild(badgeIA);
                }
                meta.appendChild(document.createTextNode(autor + " · " + mensaje.hora));
                bloque.appendChild(meta);

                var cuerpo = elemento("p", "llamada__mensaje-texto");
                cuerpo.appendChild(resaltarPalabrasClave(mensaje.texto, mensaje.palabrasClave));
                bloque.appendChild(cuerpo);

                if (mensaje.traduccion) {
                    bloque.appendChild(elemento("p", "ia-traduccion", "Traducción: " + mensaje.traduccion));
                }
                lista.appendChild(bloque);
            });
        }

        if (estIA && estIA.hablando === "llamante") {
            var hablando = elemento("div", "ia-hablando");
            hablando.setAttribute("role", "status");
            hablando.appendChild(icono("fa-microphone-lines"));
            hablando.appendChild(elemento("span", "", "Hablando…"));
            lista.appendChild(hablando);
        }

        if (estIA && estIA.sugerenciaActual && !estIA.hablando) {
            var sug = estIA.sugerenciaActual;
            var card = elemento("div", "ia-sugerencia");
            card.setAttribute("role", "region");
            card.setAttribute("aria-label", "IA: Se sugiere preguntar");

            var cardHead = elemento("div", "ia-sugerencia__head");
            var cardTit = elemento("span", "ia-sugerencia__titulo");
            cardTit.appendChild(icono("fa-wand-magic-sparkles"));
            cardTit.appendChild(document.createTextNode(" IA · Se sugiere preguntar"));
            cardHead.appendChild(cardTit);
            cardHead.appendChild(elemento("span", "badge badge--info", sug.categoria));
            card.appendChild(cardHead);

            card.appendChild(elemento("p", "ia-sugerencia__texto", sug.texto));

            var acciones = elemento("div", "ia-sugerencia__acciones");

            var btnUsar = document.createElement("button");
            btnUsar.type = "button";
            btnUsar.className = "icon-btn icon-btn--ghost ia-sugerencia__btn";
            btnUsar.setAttribute("aria-label", "Usar pregunta sugerida");
            btnUsar.title = "Usar pregunta";
            btnUsar.innerHTML = '<i class="fas fa-play" aria-hidden="true"></i>';
            btnUsar.addEventListener("click", function () { F7.ia.usarSugerencia(sug.id); });

            var btnOtra = document.createElement("button");
            btnOtra.type = "button";
            btnOtra.className = "icon-btn icon-btn--ghost ia-sugerencia__btn";
            btnOtra.setAttribute("aria-label", "Otra sugerencia de redacción");
            btnOtra.title = "Otra sugerencia";
            btnOtra.innerHTML = '<i class="fas fa-rotate" aria-hidden="true"></i>';
            btnOtra.addEventListener("click", function () { F7.ia.otraSugerencia(); });

            var btnUtil = document.createElement("button");
            btnUtil.type = "button";
            btnUtil.className = "icon-btn icon-btn--ghost ia-sugerencia__btn";
            btnUtil.setAttribute("aria-label", "Marcar como útil (atajo Y)");
            btnUtil.title = "Útil (Y)";
            btnUtil.innerHTML = '<i class="fas fa-thumbs-up" aria-hidden="true"></i><kbd class="ia-kbd">Y</kbd>';
            btnUtil.addEventListener("click", function () { F7.ia.calificarSugerencia(true); });

            var btnNoUtil = document.createElement("button");
            btnNoUtil.type = "button";
            btnNoUtil.className = "icon-btn icon-btn--ghost ia-sugerencia__btn";
            btnNoUtil.setAttribute("aria-label", "Marcar como no útil y descartar (atajo N)");
            btnNoUtil.title = "No útil (N)";
            btnNoUtil.innerHTML = '<i class="fas fa-thumbs-down" aria-hidden="true"></i><kbd class="ia-kbd">N</kbd>';
            btnNoUtil.addEventListener("click", function () { F7.ia.calificarSugerencia(false); });

            acciones.appendChild(btnUsar);
            acciones.appendChild(btnOtra);
            acciones.appendChild(btnUtil);
            acciones.appendChild(btnNoUtil);
            card.appendChild(acciones);

            if (estIA.cola && estIA.cola.length) {
                var colaBox = elemento("div", "ia-cola");
                colaBox.appendChild(elemento("p", "ia-cola__titulo", "Cola de sugerencias · por prioridad"));
                var colaLista = elemento("ul", "ia-cola__lista");
                estIA.cola.forEach(function (item) {
                    var li = elemento("li", "ia-cola__item");
                    var info = elemento("div", "ia-cola__info");
                    info.appendChild(elemento("span", "ia-cola__cat", item.categoria));
                    info.appendChild(elemento("span", "ia-cola__texto", item.texto));
                    var btnColaUsar = document.createElement("button");
                    btnColaUsar.type = "button";
                    btnColaUsar.className = "icon-btn icon-btn--ghost";
                    btnColaUsar.setAttribute("aria-label", "Usar pregunta de " + item.categoria);
                    btnColaUsar.title = "Usar pregunta";
                    btnColaUsar.innerHTML = '<i class="fas fa-play" aria-hidden="true"></i>';
                    btnColaUsar.addEventListener("click", function () { F7.ia.usarSugerencia(item.id); });
                    li.appendChild(info);
                    li.appendChild(btnColaUsar);
                    colaLista.appendChild(li);
                });
                colaBox.appendChild(colaLista);
                card.appendChild(colaBox);
            }

            lista.appendChild(card);
        }

        contenedorTx.appendChild(lista);

        // Pie fijo: traducción automática + check "Llenar información incidente"
        var pie = elemento("div", "ia-pie");
        var pieIzq = elemento("span", "ia-pie__izq");
        pieIzq.appendChild(icono("fa-language"));
        pieIzq.appendChild(elemento("span", "", "IA · Activada: Traducción automática"));
        pie.appendChild(pieIzq);

        var chkLbl = document.createElement("label");
        chkLbl.className = "check ia-pie__check";
        var chkInp = document.createElement("input");
        chkInp.type = "checkbox";
        chkInp.className = "check__input";
        chkInp.checked = true;
        var chkTxt = document.createElement("span");
        chkTxt.className = "check__label";
        chkTxt.textContent = "Llenar información incidente";
        chkLbl.appendChild(chkInp);
        chkLbl.appendChild(chkTxt);
        pie.appendChild(chkLbl);

        contenedorTx.appendChild(pie);

        return contenedorTx;
    }

    function construirHistorial(registros) {
        if (!registros.length) {
            return elemento("p", "llamada__vacio", "Sin registros.");
        }
        var lista = elemento("ol", "llamada__linea");
        registros.forEach(function (llamada) {
            var fila = elemento("li", "llamada__registro");
            var variante = llamada.procedente ? "procedente" : "no-procedente";
            fila.appendChild(elemento("span", "llamada__punto llamada__punto--" + variante));
            var tarjeta = elemento("div", "llamada__tarjeta llamada__tarjeta--" + variante);

            var cabecera = elemento("div", "llamada__tarjeta-cabecera");
            cabecera.appendChild(elemento("span", "llamada__tarjeta-estado", llamada.procedente ? "Procedente" : "No procedente"));
            cabecera.appendChild(elemento("span", "llamada__tarjeta-fecha", llamada.fecha));
            tarjeta.appendChild(cabecera);

            // Folio y tipo en un mismo renglón para hacer la card más compacta y mostrar más registros
            var lineaPrincipal = elemento("div", "llamada__tarjeta-tipo");
            if (llamada.folio) lineaPrincipal.appendChild(elemento("span", "llamada__tarjeta-folio", llamada.folio));
            lineaPrincipal.appendChild(elemento("span", "llamada__prioridad llamada__prioridad--" + (llamada.prioridad || "ninguna")));
            lineaPrincipal.appendChild(elemento("span", "llamada__tarjeta-tipo-texto", llamada.tipo));
            tarjeta.appendChild(lineaPrincipal);

            tarjeta.appendChild(elemento("p", "llamada__tarjeta-direccion", llamada.direccion));
            fila.appendChild(tarjeta);
            lista.appendChild(fila);
        });
        return lista;
    }

    function abrirVistaPreviaFolio(numeroFolio) {
        var fila = document.querySelector('#listado [data-folio="' + numeroFolio + '"]') ||
            document.querySelector("#listado [data-folio]");
        if (!fila) {
            avisar("Vista previa del folio " + numeroFolio);
            return;
        }
        fila.dispatchEvent(new MouseEvent("click", { bubbles: true }));
        fila.dispatchEvent(new MouseEvent("dblclick", { bubbles: true }));
    }

    function obtenerListaUltimosFolios() {
        var fuente = foliosCercanosActivos ? F7.datos.llamada.foliosCercanos : F7.datos.llamada.ultimosFolios;
        var copia = (fuente || []).slice(0, 5);
        copia.sort(function (a, b) {
            var fa = a.fechaIso || "";
            var fb = b.fechaIso || "";
            if (fa === fb) return 0;
            return ordenFechaDesc ? (fa < fb ? 1 : -1) : (fa > fb ? 1 : -1);
        });
        return copia;
    }

    function construirUltimosFolios() {
        var folios = obtenerListaUltimosFolios();
        if (!folios.length) {
            var vacio = elemento("div", "llamada__ultimos-vacio");
            vacio.appendChild(elemento("p", "llamada__ultimos-vacio-texto", "No se encontraron registros para visualizar"));
            return vacio;
        }

        var nombresPrioridad = F7.datos.nombresPrioridad || { alta: "Prioridad alta", media: "Prioridad media", baja: "Prioridad baja" };
        var lista = elemento("ol", "llamada__ultimos-lista");

        folios.forEach(function (item) {
            var prio = item.prioridad || "baja";
            var estatus = item.estatus || "abierto";
            var esCerrado = estatus === "cerrado";
            var etiquetaPrio = nombresPrioridad[prio] || ("Prioridad " + prio);
            var etiquetaEstatus = estatus.toUpperCase();
            var claseTarjeta = "llamada__folio-card llamada__folio-card--" + prio + (esCerrado ? " llamada__folio-card--cerrado" : "");
            var tarjeta = elemento("li", claseTarjeta);
            tarjeta.setAttribute("aria-label", "Folio " + item.folio + ", " + etiquetaEstatus + ", " + etiquetaPrio + ", " + item.tipo);

            var cabecera = elemento("div", "llamada__folio-cabecera");
            var folioGrupo = elemento("div", "llamada__folio-grupo");
            var btnFolio = elemento("button", "llamada__folio-link", item.folio);
            btnFolio.type = "button";
            btnFolio.setAttribute("aria-label", "Ver vista previa del folio " + item.folio);
            btnFolio.addEventListener("click", function () { abrirVistaPreviaFolio(item.folio); });
            folioGrupo.appendChild(btnFolio);
            folioGrupo.appendChild(elemento("span", "llamada__folio-estatus llamada__folio-estatus--" + estatus, etiquetaEstatus));
            cabecera.appendChild(folioGrupo);
            cabecera.appendChild(elemento("span", "llamada__folio-fecha", item.fecha));
            tarjeta.appendChild(cabecera);

            tarjeta.appendChild(elemento("p", "llamada__folio-tipo", item.tipo));
            tarjeta.appendChild(elemento("p", "llamada__folio-origen", "Origen: " + item.origen));
            tarjeta.appendChild(elemento("p", "llamada__folio-ubicacion", item.ubicacion));

            var acciones = elemento("div", "llamada__folio-acciones");
            [
                {
                    id: "complementar",
                    icono: "fas fa-eye",
                    etiqueta: "Complementar información",
                    deshabilitado: esCerrado,
                    tooltip: esCerrado ? "Complementar información: el folio está cerrado" : "Complementar información",
                    alPulsar: function () {
                        desplegado = false;
                        pintar();
                        avisar("Complementar información del folio " + item.folio + ": pantalla fuera de esta maqueta");
                    }
                },
                {
                    id: "reactivar",
                    icono: "fas fa-folder-open",
                    etiqueta: "Reactivar incidente",
                    deshabilitado: !esCerrado,
                    tooltip: !esCerrado ? "Reactivar incidente: solo para folios cerrados" : "Reactivar incidente",
                    alPulsar: function () { avisar("Reactivar incidente: pantalla fuera de esta maqueta"); }
                },
                {
                    id: "asociar",
                    icono: "fas fa-arrow-right",
                    etiqueta: "Asociar llamada",
                    deshabilitado: false,
                    tooltip: "Asociar llamada",
                    alPulsar: function () { avisar("Asociar llamada: pantalla fuera de esta maqueta"); }
                }
            ].forEach(function (op) {
                var wrap = elemento("span", "llamada__folio-accion-wrap");
                var idTip = "ultimo-folio-" + item.folio + "-" + op.id;
                var btn = boton("llamada__folio-btn", op.icono, op.tooltip, op.alPulsar);
                btn.disabled = op.deshabilitado;
                btn.setAttribute("aria-describedby", idTip);
                var tip = elemento("span", "llamada-tooltip llamada__folio-tooltip", op.tooltip);
                tip.id = idTip;
                tip.setAttribute("role", "tooltip");
                wrap.appendChild(btn);
                wrap.appendChild(tip);
                acciones.appendChild(wrap);
            });
            tarjeta.appendChild(acciones);

            lista.appendChild(tarjeta);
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
        panel.dataset.panel = clave;
        panel.setAttribute("role", "tabpanel");
        panel.setAttribute("aria-labelledby", "llamada-tab-" + clave);
        panel.hidden = clave !== pestana;
        // El panel se desplaza: con tabindex se puede leer con el teclado.
        panel.tabIndex = 0;
        panel.appendChild(contenido);
        return panel;
    }

    function tituloPanel(clave) {
        if (clave === "transcripcion") return "Transcripción de la llamada";
        if (clave === "procedentes") return "Llamadas procedentes (" + contadores.procedentes + ")";
        if (clave === "no-procedentes") return "Llamadas no procedentes (" + contadores.noProcedentes + ")";
        return foliosCercanosActivos
            ? "Últimos 5 folios generados dentro del radio configurado"
            : "Últimos 5 folios del " + F7.datos.llamada.numero;
    }

    function construirCabeceraPanel(clave) {
        var btnVentana = boton(
            "icon-btn icon-btn--ghost llamada__ventana",
            "fas fa-arrow-up-right-from-square",
            "Abrir en ventana independiente",
            function () { avisar("Abrir en ventana independiente: fuera de esta maqueta"); }
        );
        btnVentana.title = "Abrir en ventana independiente";

        if (clave !== "ultimos-folios") {
            var barra = elemento("div", "llamada__panel-cabecera");
            barra.appendChild(elemento("p", "llamada__panel-titulo", tituloPanel(clave)));
            barra.appendChild(btnVentana);
            return barra;
        }

        var bloque = elemento("div", "llamada__ultimos-cabecera");
        var controles = elemento("div", "llamada__ultimos-controles");

        var btnSwitch = elemento("button", "llamada__switch");
        btnSwitch.type = "button";
        btnSwitch.setAttribute("role", "switch");
        btnSwitch.setAttribute("aria-checked", foliosCercanosActivos ? "true" : "false");
        btnSwitch.dataset.control = "folios-cercanos";
        var riel = elemento("span", "llamada__switch-riel");
        riel.setAttribute("aria-hidden", "true");
        riel.appendChild(elemento("span", "llamada__switch-perilla"));
        btnSwitch.appendChild(riel);
        btnSwitch.appendChild(elemento("span", "llamada__switch-texto", "Folios cercanos"));
        btnSwitch.addEventListener("click", function () {
            foliosCercanosActivos = !foliosCercanosActivos;
            pintar();
            var enfocado = destino.querySelector('[data-control="folios-cercanos"]');
            if (enfocado) enfocado.focus();
        });
        controles.appendChild(btnSwitch);

        var derecha = elemento("div", "llamada__ultimos-derecha");
        var btnFecha = elemento("button", "llamada__orden-fecha");
        btnFecha.type = "button";
        btnFecha.dataset.control = "orden-fecha";
        btnFecha.setAttribute("aria-label", ordenFechaDesc
            ? "Ordenar por fecha, más reciente primero"
            : "Ordenar por fecha, más antiguo primero");
        btnFecha.title = ordenFechaDesc ? "Más reciente primero" : "Más antiguo primero";
        btnFecha.appendChild(elemento("span", "", "Fecha"));
        btnFecha.appendChild(icono("fas " + (ordenFechaDesc ? "fa-chevron-down" : "fa-chevron-up")));
        btnFecha.addEventListener("click", function () {
            ordenFechaDesc = !ordenFechaDesc;
            pintar();
            var enfocado = destino.querySelector('[data-control="orden-fecha"]');
            if (enfocado) enfocado.focus();
        });
        derecha.appendChild(btnFecha);
        derecha.appendChild(btnVentana);
        controles.appendChild(derecha);

        bloque.appendChild(controles);
        bloque.appendChild(elemento("p", "llamada__panel-titulo", tituloPanel(clave)));
        return bloque;
    }

    function construirPestanas() {
        var tabs = elemento("div", "tabs llamada__tabs");
        var historial = F7.datos.llamada.historial;
        var listaProcedentes = historial.filter(function (item) { return item.procedente; });
        var listaNoProcedentes = historial.filter(function (item) { return !item.procedente; });

        var fila = elemento("div", "llamada__tabs-fila");
        var lista = elemento("div", "tabs__list");
        lista.setAttribute("role", "tablist");
        lista.setAttribute("aria-label", "Transcripción, procedentes, no procedentes y últimos 5 folios");
        lista.appendChild(construirPestana("transcripcion", "Transcripción", desplegado && pestana === "transcripcion"));
        lista.appendChild(construirPestana("procedentes", "Procedentes", desplegado && pestana === "procedentes"));
        lista.appendChild(construirPestana("no-procedentes", "No procedentes", desplegado && pestana === "no-procedentes"));
        lista.appendChild(construirPestana("ultimos-folios", "Últimos 5 folios", desplegado && pestana === "ultimos-folios"));
        fila.appendChild(lista);
        tabs.appendChild(fila);

        if (desplegado) {
            tabs.appendChild(construirCabeceraPanel(pestana));
            tabs.appendChild(construirPanel("transcripcion", construirTranscripcion()));
            tabs.appendChild(construirPanel("procedentes", construirHistorial(listaProcedentes)));
            tabs.appendChild(construirPanel("no-procedentes", construirHistorial(listaNoProcedentes)));
            tabs.appendChild(construirPanel("ultimos-folios", construirUltimosFolios()));
        }

        // Al hacer clic en un tab cuando está contraído, despliega ese tab;
        // si ya está abierto y se pulsa otro tab, cambia de panel; si se pulsa el mismo, contrae.
        lista.addEventListener("click", function (evento) {
            var tab = evento.target.closest('[role="tab"]');
            if (!tab) return;
            var clave = tab.dataset.pestana;
            if (!desplegado) {
                pestana = clave;
                desplegado = true;
            } else if (pestana === clave) {
                desplegado = false;
            } else {
                pestana = clave;
            }
            F7.almacen.escribir(CLAVE_PESTANA, pestana);
            pintar();
            var nuevo = destino.querySelector('[data-pestana="' + clave + '"]');
            if (nuevo) nuevo.focus();
        });

        lista.addEventListener("keydown", function (evento) {
            var botones = Array.prototype.slice.call(lista.querySelectorAll('[role="tab"]'));
            var i = botones.indexOf(document.activeElement);
            if (i === -1) return;
            var siguiente = null;
            if (evento.key === "ArrowRight") siguiente = botones[(i + 1) % botones.length];
            else if (evento.key === "ArrowLeft") siguiente = botones[(i - 1 + botones.length) % botones.length];
            else if (evento.key === "Home") siguiente = botones[0];
            else if (evento.key === "End") siguiente = botones[botones.length - 1];
            if (!siguiente) return;
            evento.preventDefault();
            pestana = siguiente.dataset.pestana;
            desplegado = true;
            F7.almacen.escribir(CLAVE_PESTANA, pestana);
            pintar();
            var enfocado = destino.querySelector('[data-pestana="' + pestana + '"]');
            if (enfocado) enfocado.focus();
        });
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

    function actualizarUbicacionMarcador() {
        if (!marcador) return;
        var fuente = usandoDefault ? F7.datos.llamada.ubicacionDefault : F7.datos.llamada.ubicacion;
        var etiqueta = marcador.querySelector(".llamada-marcador__etiqueta");
        var direccion = marcador.querySelector(".llamada-marcador__direccion");
        var ciudad = marcador.querySelector(".llamada-marcador__ciudad");
        var coords = marcador.querySelector(".llamada-marcador__coordenadas");
        if (etiqueta) etiqueta.textContent = usandoDefault ? fuente.etiqueta : "ANI / ALI";
        if (direccion) direccion.textContent = fuente.direccion;
        if (ciudad) ciudad.textContent = fuente.ciudad;
        if (coords) {
            coords.replaceChildren();
            [["Longitud: ", fuente.longitud], ["Latitud: ", fuente.latitud]].forEach(function (par) {
                var dato = elemento("span", "");
                dato.appendChild(elemento("strong", "", par[0]));
                dato.appendChild(document.createTextNode(par[1]));
                coords.appendChild(dato);
            });
        }
    }

    // Solo con llamada en curso (en progreso, lista blanca, lista negra o medida cautelar).
    function mostrarMarcador() {
        marcador.hidden = estado === "sin-llamada" || estado === "entrante";
        if (botonCrear) {
            botonCrear.disabled = incidente;
            botonCrear.title = incidente ? "Ya hay un incidente abierto" : "";
        }
    }

    // Opción A (Figma 377:97891 y 377:97923): encabezado con datos de la llamada y debajo las pestañas siempre visibles.
    function pintarIntegrada() {
        var encabezado = elemento("div", "llamada__encabezado");
        encabezado.appendChild(construirCabecera(false));
        integrado.appendChild(encabezado);

        integrado.appendChild(construirPestanas());
        integrado.appendChild(construirDesplegar());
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
        // "No procedente" solo existe antes de crear el incidente
        if (!incidente) contenedor.appendChild(construirMotivos());
        contenedor.appendChild(construirPestanas());
        contenedor.appendChild(construirDesplegar());
        contenedor.appendChild(construirRedimensionar());
    }

    function construirRedimensionar() {
        var asa = elemento("div", "llamada__redimensionar");
        asa.tabIndex = 0;
        asa.setAttribute("role", "separator");
        asa.setAttribute("aria-orientation", "horizontal");
        asa.setAttribute("aria-label", "Cambiar tamaño de la llamada: arrastre la esquina o use las flechas");
        asa.title = "Cambiar tamaño";
        asa.appendChild(icono("fas fa-up-right-and-down-left-from-center"));
        return asa;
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
            if (!asa || evento.button !== 0 || evento.target.closest("button")) return;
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

    /* —— Redimensionado dinámico de la llamada flotante (mouse, táctil y teclado) —— */

    function aplicarTamano(ancho, altoScroll, guardar) {
        var mapa = contenedor.parentElement;
        var maxAncho = Math.min(ANCHO_MAX, Math.max(ANCHO_MIN, mapa.clientWidth - 32));
        var nuevoAncho = Math.min(Math.max(ANCHO_MIN, Math.round(ancho)), maxAncho);
        // Sin tope fijo vertical: deja estirar el desplegable hasta el borde inferior del mapa.
        var cajaMapa = mapa.getBoundingClientRect();
        var cajaCard = contenedor.getBoundingClientRect();
        var panel = contenedor.querySelector(".llamada__panel:not([hidden])");
        var altoFijo = panel ? (contenedor.offsetHeight - panel.offsetHeight) : contenedor.offsetHeight;
        var topRelativo = Math.max(0, cajaCard.top - cajaMapa.top);
        var maxScroll = Math.max(SCROLL_MIN, Math.floor(mapa.clientHeight - topRelativo - altoFijo - 8));
        var nuevoScroll = typeof altoScroll === "number"
            ? Math.min(Math.max(SCROLL_MIN, Math.round(altoScroll)), maxScroll)
            : (tamano ? tamano.altoScroll : null);

        tamano = { ancho: nuevoAncho, altoScroll: nuevoScroll };
        contenedor.style.setProperty("--f7-llamada-width", nuevoAncho + "px");
        if (nuevoScroll !== null) {
            contenedor.style.setProperty("--f7-llamada-scroll-alto", nuevoScroll + "px");
        }
        if (posicion) colocar(posicion.x, posicion.y, false);
        if (guardar) F7.almacen.escribir(CLAVE_TAMANO, JSON.stringify(tamano));
    }

    function iniciarRedimensionado() {
        var mapa = contenedor.parentElement;

        contenedor.addEventListener("pointerdown", function (evento) {
            var asa = evento.target.closest(".llamada__redimensionar");
            if (!asa || evento.button !== 0) return;
            evento.preventDefault();
            try { asa.setPointerCapture(evento.pointerId); } catch (error) { /* sin captura */ }
            contenedor.classList.add("is-resizing");
            mapa.classList.add("is-arrastrando");

            var inicioX = evento.clientX;
            var inicioY = evento.clientY;
            var anchoInicial = contenedor.offsetWidth;
            var panel = contenedor.querySelector(".llamada__panel:not([hidden])");
            var scrollInicial = panel ? panel.offsetHeight : (tamano && tamano.altoScroll ? tamano.altoScroll : 250);

            function mover(e) {
                var dx = e.clientX - inicioX;
                var dy = e.clientY - inicioY;
                aplicarTamano(anchoInicial + dx, desplegado ? scrollInicial + dy : (tamano ? tamano.altoScroll : null), false);
            }

            function soltar() {
                asa.removeEventListener("pointermove", mover);
                asa.removeEventListener("pointerup", soltar);
                asa.removeEventListener("pointercancel", soltar);
                contenedor.classList.remove("is-resizing");
                mapa.classList.remove("is-arrastrando");
                if (tamano) aplicarTamano(tamano.ancho, tamano.altoScroll, true);
            }

            asa.addEventListener("pointermove", mover);
            asa.addEventListener("pointerup", soltar);
            asa.addEventListener("pointercancel", soltar);
        });

        contenedor.addEventListener("keydown", function (evento) {
            if (!evento.target.classList.contains("llamada__redimensionar")) return;
            var dx = evento.key === "ArrowRight" ? PASO_TECLADO : (evento.key === "ArrowLeft" ? -PASO_TECLADO : 0);
            var dy = evento.key === "ArrowDown" ? PASO_TECLADO : (evento.key === "ArrowUp" ? -PASO_TECLADO : 0);
            if (!dx && !dy) return;
            evento.preventDefault();
            var anchoActual = contenedor.offsetWidth;
            var panel = contenedor.querySelector(".llamada__panel:not([hidden])");
            var scrollActual = panel ? panel.offsetHeight : (tamano && tamano.altoScroll ? tamano.altoScroll : 250);
            aplicarTamano(anchoActual + dx, desplegado && dy ? scrollActual + dy : (tamano ? tamano.altoScroll : null), true);
        });

        try {
            var guardado = JSON.parse(F7.almacen.leer(CLAVE_TAMANO));
            if (guardado && typeof guardado.ancho === "number") {
                aplicarTamano(guardado.ancho, guardado.altoScroll, false);
            }
        } catch (error) {
            // Tamaño guardado no válido: se queda el inicial.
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
            iniciarRedimensionado();
            var botonDefault = document.getElementById("mapa-default");
            if (botonDefault) {
                botonDefault.addEventListener("click", function () {
                    usandoDefault = !usandoDefault;
                    botonDefault.classList.toggle("is-activo", usandoDefault);
                    botonDefault.setAttribute("aria-pressed", usandoDefault ? "true" : "false");
                    actualizarUbicacionMarcador();
                    avisar(usandoDefault
                        ? "Mostrando ubicación Default: " + F7.datos.llamada.ubicacionDefault.ciudad
                        : "Mostrando ubicación ANI / ALI");
                });
            }
            if (F7.ia) {
                F7.ia.suscribir(function () {
                    if (!desplegado || pestana !== "transcripcion") return;
                    var panelTx = document.querySelector(".llamada__panel[data-panel='transcripcion']") ||
                        contenedor.querySelector(".llamada__panel:not([hidden])") ||
                        contenedorIntegrado.querySelector(".llamada__panel:not([hidden])");
                    if (panelTx) {
                        var estabaAbajo = (panelTx.scrollHeight - panelTx.scrollTop - panelTx.clientHeight) < 36;
                        panelTx.replaceChildren(construirTranscripcion());
                        if (estabaAbajo) panelTx.scrollTop = panelTx.scrollHeight;
                    }
                });
                document.addEventListener("keydown", function (evento) {
                    if (!desplegado || pestana !== "transcripcion") return;
                    var tag = evento.target && evento.target.tagName ? evento.target.tagName.toLowerCase() : "";
                    if (tag === "input" || tag === "textarea" || tag === "select" || evento.ctrlKey || evento.metaKey || evento.altKey) return;
                    var k = evento.key ? evento.key.toLowerCase() : "";
                    if (k === "y") {
                        evento.preventDefault();
                        F7.ia.calificarSugerencia(true);
                    } else if (k === "n") {
                        evento.preventDefault();
                        F7.ia.calificarSugerencia(false);
                    }
                });
            }
            alCambiar(estado, incidente);
        },
        cambiarEstado: cambiarEstado,
        cerrarIncidente: cerrarIncidente,
        // Cambió la opción A/B de la demo: se vuelve a pintar en el lugar que corresponde
        actualizar: pintar
    };
})(window.F7);
