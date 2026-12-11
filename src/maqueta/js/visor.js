/**
 * Visor de documentos involucrados (HU SDCW-60787 · 7f).
 * Modal centrado de 1000×740 sobre fondo oscurecido, cabecera con ícono + nombre.extensión + cerrar,
 * foco atrapado y devuelto al disparador, y marca de agua en mosaico diagonal (−25°).
 */
(function (F7) {
    "use strict";

    var fondo = null;
    var dialogo = null;
    var disparador = null;
    var abierto = false;
    var manejadorTeclado = null;
    var limpiarMedia = null;
    var cerrarMenuActivo = null;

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

    function construirMarcaAgua(sobreHojaBlanca) {
        var texto = (F7.datos && F7.datos.visor && F7.datos.visor.marcaAgua)
            ? F7.datos.visor.marcaAgua
            : "OPERADOR911 · Operador · 10.20.4.115";
        var capa = elemento("div", "visor__marca-agua" + (sobreHojaBlanca ? " visor__marca-agua--oscura" : " visor__marca-agua--clara"));
        capa.setAttribute("aria-hidden", "true");
        for (var i = 0; i < 18; i++) {
            capa.appendChild(elemento("span", "visor__marca-item", texto));
        }
        return capa;
    }

    function obtenerEnfocables(raiz) {
        return Array.prototype.slice.call(
            raiz.querySelectorAll('button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])')
        ).filter(function (el) {
            return el.offsetParent !== null;
        });
    }

    function construirPaginado(doc) {
        var paginas = doc.paginas && doc.paginas.length ? doc.paginas : ["Documento sin contenido."];
        var actual = 0;
        var wrap = elemento("div", "visor__doc-wrap");

        var hoja = elemento("article", "visor__hoja");
        hoja.setAttribute("tabindex", "0");
        hoja.setAttribute("aria-label", "Contenido de " + doc.nombre);

        var textoHoja = elemento("div", "visor__hoja-texto");
        hoja.appendChild(textoHoja);
        wrap.appendChild(hoja);

        var pie = null;
        var btnAnt = null;
        var btnSig = null;
        var indicador = null;

        function pintarPagina() {
            var lineas = String(paginas[actual] || "").split("\n");
            var frag = document.createDocumentFragment();
            lineas.forEach(function (l, idx) {
                frag.appendChild(elemento("p", idx === 0 ? "visor__hoja-titulo" : "visor__hoja-parrafo", l));
            });
            textoHoja.replaceChildren(frag);
            if (indicador) indicador.textContent = "Página " + (actual + 1) + " de " + paginas.length;
            if (btnAnt) btnAnt.disabled = actual === 0;
            if (btnSig) btnSig.disabled = actual >= paginas.length - 1;
        }

        if (paginas.length > 1) {
            pie = elemento("div", "visor__paginacion");
            btnAnt = elemento("button", "btn btn--ghost btn--sm");
            btnAnt.type = "button";
            btnAnt.setAttribute("aria-label", "Página anterior");
            btnAnt.appendChild(icono("fas fa-chevron-left"));
            btnAnt.appendChild(document.createTextNode(" Anterior"));
            btnAnt.addEventListener("click", function () {
                if (actual > 0) { actual -= 1; pintarPagina(); }
            });

            indicador = elemento("span", "visor__paginacion-texto", "");

            btnSig = elemento("button", "btn btn--ghost btn--sm");
            btnSig.type = "button";
            btnSig.setAttribute("aria-label", "Página siguiente");
            btnSig.appendChild(document.createTextNode("Siguiente "));
            btnSig.appendChild(icono("fas fa-chevron-right"));
            btnSig.addEventListener("click", function () {
                if (actual < paginas.length - 1) { actual += 1; pintarPagina(); }
            });

            pie.appendChild(btnAnt);
            pie.appendChild(indicador);
            pie.appendChild(btnSig);
            wrap.appendChild(pie);
        }

        pintarPagina();
        return wrap;
    }

    function construirTxt(doc) {
        var wrap = elemento("div", "visor__doc-wrap");
        var hoja = elemento("article", "visor__hoja");
        hoja.setAttribute("tabindex", "0");
        hoja.setAttribute("aria-label", "Contenido de " + doc.nombre);
        var limpio = String(doc.texto || "").replace(/\s+/g, " ").trim();
        hoja.appendChild(elemento("p", "visor__hoja-parrafo", limpio || "Archivo de texto vacío."));
        wrap.appendChild(hoja);
        return wrap;
    }

    function construirImagen(doc) {
        var wrap = elemento("div", "visor__imagen-wrap");
        var img = elemento("img", "visor__imagen");
        img.src = doc.imagen || "img/adjunto-ejemplo.jpg";
        img.alt = doc.nombre || "Imagen adjunta";
        img.addEventListener("error", function () {
            var aviso = elemento("div", "visor__placeholder");
            aviso.appendChild(icono("fas fa-file-image"));
            aviso.appendChild(elemento("p", "", "No se encontró " + img.getAttribute("src") + " en src/maqueta/img/."));
            wrap.replaceChildren(aviso);
        });
        wrap.appendChild(img);
        return wrap;
    }

    function formatearTiempo(seg) {
        var s = Math.max(0, Math.floor(seg));
        var m = Math.floor(s / 60);
        var r = s % 60;
        return (m < 10 ? "0" : "") + m + ":" + (r < 10 ? "0" : "") + r;
    }

    function construirMedia(doc) {
        var esVideo = doc.tipo === "video";
        var duracion = doc.duracion || 105;
        var tiempo = 12;
        var reproduciendo = false;
        var silenciado = false;
        var volumen = 80;
        var velocidad = 1;
        var timer = null;
        var menuAbierto = false;
        var subVelocidadAbierto = false;

        var wrap = elemento("div", "visor__media-wrap");
        var escenario = elemento("div", "visor__escenario");
        var barrasOnda = [];

        var btnCentro = null;
        if (esVideo) {
            var frame = elemento("img", "visor__video-frame");
            frame.src = doc.imagen || "img/adjunto-ejemplo.jpg";
            frame.alt = "Fotograma de " + doc.nombre;
            frame.addEventListener("error", function () {
                frame.style.display = "none";
            });
            escenario.appendChild(frame);

            btnCentro = elemento("button", "visor__play-centro");
            btnCentro.type = "button";
            btnCentro.setAttribute("aria-label", "Reproducir video");
            btnCentro.appendChild(icono("fas fa-play"));
            escenario.appendChild(btnCentro);
        } else {
            var audioBox = elemento("div", "visor__audio-box");
            var circulo = elemento("div", "visor__audio-circulo");
            circulo.setAttribute("aria-hidden", "true");
            circulo.appendChild(icono("fas fa-headphones"));
            audioBox.appendChild(circulo);

            var onda = elemento("div", "visor__onda");
            onda.setAttribute("aria-hidden", "true");
            var alturas = [24, 42, 65, 38, 78, 54, 90, 48, 62, 85, 35, 70, 52, 88, 44, 60, 76, 40, 68, 50, 82, 36, 58, 72, 46, 64, 30, 56];
            alturas.forEach(function (h) {
                var barra = elemento("span", "visor__onda-barra");
                barra.style.height = h + "%";
                onda.appendChild(barra);
                barrasOnda.push(barra);
            });
            audioBox.appendChild(onda);
            escenario.appendChild(audioBox);
        }
        wrap.appendChild(escenario);

        // Barra inferior de controles
        var barra = elemento("div", "visor__controles");

        var progreso = elemento("input", "visor__rango visor__rango--avance");
        progreso.type = "range";
        progreso.min = "0";
        progreso.max = String(duracion);
        progreso.value = String(tiempo);
        progreso.setAttribute("aria-label", "Avance de reproducción");
        barra.appendChild(progreso);

        var fila = elemento("div", "visor__controles-fila");
        var izq = elemento("div", "visor__controles-grupo");
        var der = elemento("div", "visor__controles-grupo");

        var btnPlay = elemento("button", "icon-btn icon-btn--ghost");
        btnPlay.type = "button";
        btnPlay.setAttribute("aria-label", "Reproducir");
        btnPlay.title = "Reproducir";
        btnPlay.appendChild(icono("fas fa-play"));

        var contador = elemento("span", "visor__contador", formatearTiempo(tiempo) + " / " + formatearTiempo(duracion));

        var btnMute = elemento("button", "icon-btn icon-btn--ghost");
        btnMute.type = "button";
        btnMute.setAttribute("aria-label", "Silenciar");
        btnMute.title = "Silenciar";
        btnMute.appendChild(icono("fas fa-volume-high"));

        var volInput = elemento("input", "visor__rango visor__rango--volumen");
        volInput.type = "range";
        volInput.min = "0";
        volInput.max = "100";
        volInput.value = String(volumen);
        volInput.setAttribute("aria-label", "Volumen");

        izq.appendChild(btnPlay);
        izq.appendChild(contador);
        izq.appendChild(btnMute);
        izq.appendChild(volInput);

        if (esVideo) {
            var btnFull = elemento("button", "icon-btn icon-btn--ghost");
            btnFull.type = "button";
            btnFull.setAttribute("aria-label", "Ampliar pantalla");
            btnFull.title = "Ampliar pantalla";
            btnFull.appendChild(icono("fas fa-expand"));
            btnFull.addEventListener("click", function () {
                if (!dialogo) return;
                if (document.fullscreenElement) {
                    if (document.exitFullscreen) document.exitFullscreen();
                } else if (dialogo.requestFullscreen) {
                    dialogo.requestFullscreen();
                }
            });
            der.appendChild(btnFull);
        }

        // Menú ⋯ (Velocidad de reproducción + Descargar)
        var menuWrap = elemento("div", "visor__menu-wrap");
        var btnMas = elemento("button", "icon-btn icon-btn--ghost");
        btnMas.type = "button";
        btnMas.setAttribute("aria-label", "Opciones de reproducción");
        btnMas.setAttribute("aria-haspopup", "menu");
        btnMas.setAttribute("aria-expanded", "false");
        btnMas.title = "Opciones de reproducción";
        btnMas.appendChild(icono("fas fa-ellipsis-vertical"));

        var menu = elemento("div", "visor__menu");
        menu.setAttribute("role", "menu");
        menu.hidden = true;

        function pintarMenu() {
            var frag = document.createDocumentFragment();
            if (subVelocidadAbierto) {
                var btnVolver = elemento("button", "visor__menu-item");
                btnVolver.type = "button";
                btnVolver.setAttribute("role", "menuitem");
                btnVolver.appendChild(icono("fas fa-chevron-left"));
                btnVolver.appendChild(elemento("span", "", "Velocidad de reproducción"));
                btnVolver.addEventListener("click", function () {
                    subVelocidadAbierto = false;
                    pintarMenu();
                });
                frag.appendChild(btnVolver);

                [0.5, 1, 1.5, 2].forEach(function (v) {
                    var opt = elemento("button", "visor__menu-item" + (velocidad === v ? " is-activa" : ""));
                    opt.type = "button";
                    opt.setAttribute("role", "menuitemradio");
                    opt.setAttribute("aria-checked", velocidad === v ? "true" : "false");
                    opt.appendChild(elemento("span", "", v + "x"));
                    if (velocidad === v) opt.appendChild(icono("fas fa-check"));
                    opt.addEventListener("click", function () {
                        velocidad = v;
                        if (reproduciendo) reiniciarTimer();
                        cerrarMenu();
                    });
                    frag.appendChild(opt);
                });
            } else {
                var btnVel = elemento("button", "visor__menu-item");
                btnVel.type = "button";
                btnVel.setAttribute("role", "menuitem");
                var izqVel = elemento("span", "visor__menu-izq");
                izqVel.appendChild(icono("fas fa-gauge-high"));
                izqVel.appendChild(elemento("span", "", "Velocidad de reproducción"));
                btnVel.appendChild(izqVel);
                btnVel.appendChild(elemento("span", "visor__menu-valor", velocidad + "x"));
                btnVel.addEventListener("click", function () {
                    subVelocidadAbierto = true;
                    pintarMenu();
                });

                var btnDesc = elemento("button", "visor__menu-item");
                btnDesc.type = "button";
                btnDesc.setAttribute("role", "menuitem");
                var izqDesc = elemento("span", "visor__menu-izq");
                izqDesc.appendChild(icono("fas fa-download"));
                izqDesc.appendChild(elemento("span", "", "Descargar"));
                btnDesc.appendChild(izqDesc);
                btnDesc.addEventListener("click", function () {
                    cerrarMenu();
                    if (window.SaimonDS && SaimonDS.toast) {
                        SaimonDS.toast({ intent: "info", title: "Descarga simulada", duration: 3000 });
                    }
                });

                frag.appendChild(btnVel);
                frag.appendChild(btnDesc);
            }
            menu.replaceChildren(frag);
        }

        function abrirMenu() {
            menuAbierto = true;
            subVelocidadAbierto = false;
            pintarMenu();
            menu.hidden = false;
            btnMas.setAttribute("aria-expanded", "true");
            cerrarMenuActivo = cerrarMenu;
        }

        function cerrarMenu() {
            if (!menuAbierto) return;
            menuAbierto = false;
            subVelocidadAbierto = false;
            menu.hidden = true;
            btnMas.setAttribute("aria-expanded", "false");
            if (cerrarMenuActivo === cerrarMenu) cerrarMenuActivo = null;
        }

        btnMas.addEventListener("click", function (e) {
            e.stopPropagation();
            if (menuAbierto) cerrarMenu();
            else abrirMenu();
        });

        var clicFueraMenu = function (e) {
            if (menuAbierto && !menuWrap.contains(e.target)) cerrarMenu();
        };
        document.addEventListener("pointerdown", clicFueraMenu);

        menuWrap.appendChild(btnMas);
        menuWrap.appendChild(menu);
        der.appendChild(menuWrap);

        fila.appendChild(izq);
        fila.appendChild(der);
        barra.appendChild(fila);
        wrap.appendChild(barra);

        function actualizarUI() {
            progreso.value = String(Math.floor(tiempo));
            contador.textContent = formatearTiempo(tiempo) + " / " + formatearTiempo(duracion);
            btnPlay.replaceChildren(icono(reproduciendo ? "fas fa-pause" : "fas fa-play"));
            btnPlay.setAttribute("aria-label", reproduciendo ? "Pausar" : "Reproducir");
            btnPlay.title = reproduciendo ? "Pausar" : "Reproducir";
            if (btnCentro) {
                btnCentro.hidden = reproduciendo;
            }
            btnMute.replaceChildren(icono(silenciado || volumen === 0 ? "fas fa-volume-xmark" : "fas fa-volume-high"));
            btnMute.setAttribute("aria-label", silenciado || volumen === 0 ? "Activar sonido" : "Silenciar");
            if (barrasOnda.length) {
                var activas = Math.round((tiempo / duracion) * barrasOnda.length);
                barrasOnda.forEach(function (b, idx) {
                    b.classList.toggle("is-reproducida", idx < activas);
                });
            }
        }

        function detenerTimer() {
            if (timer) {
                clearInterval(timer);
                timer = null;
            }
        }

        function reiniciarTimer() {
            detenerTimer();
            timer = setInterval(function () {
                tiempo += 0.25 * velocidad;
                if (tiempo >= duracion) {
                    tiempo = duracion;
                    reproduciendo = false;
                    detenerTimer();
                }
                actualizarUI();
            }, 250);
        }

        function alternarPlay() {
            if (tiempo >= duracion) tiempo = 0;
            reproduciendo = !reproduciendo;
            if (reproduciendo) reiniciarTimer();
            else detenerTimer();
            actualizarUI();
        }

        btnPlay.addEventListener("click", alternarPlay);
        if (btnCentro) btnCentro.addEventListener("click", alternarPlay);
        progreso.addEventListener("input", function () {
            tiempo = Number(progreso.value);
            actualizarUI();
        });
        btnMute.addEventListener("click", function () {
            silenciado = !silenciado;
            volInput.value = silenciado ? "0" : String(volumen || 80);
            actualizarUI();
        });
        volInput.addEventListener("input", function () {
            volumen = Number(volInput.value);
            silenciado = volumen === 0;
            actualizarUI();
        });

        limpiarMedia = function () {
            detenerTimer();
            cerrarMenu();
            document.removeEventListener("pointerdown", clicFueraMenu);
        };

        actualizarUI();
        return wrap;
    }

    function construirContenido(doc) {
        if (doc.tipo === "pdf" || doc.tipo === "docx") return construirPaginado(doc);
        if (doc.tipo === "txt") return construirTxt(doc);
        if (doc.tipo === "imagen") return construirImagen(doc);
        if (doc.tipo === "video" || doc.tipo === "audio") return construirMedia(doc);
        var aviso = elemento("div", "visor__placeholder");
        aviso.appendChild(icono("fas " + (doc.icono || "fa-file")));
        aviso.appendChild(elemento("p", "", "Formato no soportado."));
        return aviso;
    }

    function cerrar() {
        if (!abierto) return;
        abierto = false;
        if (limpiarMedia) {
            limpiarMedia();
            limpiarMedia = null;
        }
        cerrarMenuActivo = null;
        if (manejadorTeclado) {
            document.removeEventListener("keydown", manejadorTeclado);
            manejadorTeclado = null;
        }
        if (fondo && fondo.parentNode) fondo.parentNode.removeChild(fondo);
        fondo = null;
        dialogo = null;
        if (disparador && typeof disparador.focus === "function") {
            disparador.focus();
        }
        disparador = null;
    }

    function abrir(doc, elementoOrigen) {
        if (!doc) return;
        if (abierto) cerrar();
        abierto = true;
        disparador = elementoOrigen || document.activeElement;

        fondo = elemento("div", "visor-fondo");
        fondo.addEventListener("pointerdown", function (e) {
            if (e.target === fondo) cerrar();
        });

        dialogo = elemento("section", "visor");
        dialogo.setAttribute("role", "dialog");
        dialogo.setAttribute("aria-modal", "true");
        dialogo.setAttribute("aria-labelledby", "visor-titulo");

        var cabecera = elemento("header", "visor__cabecera");
        var tituloWrap = elemento("div", "visor__titulo-wrap");
        tituloWrap.appendChild(icono("fas " + (doc.icono || "fa-file")));
        var titulo = elemento("h2", "visor__titulo", doc.nombre || "Documento");
        titulo.id = "visor-titulo";
        tituloWrap.appendChild(titulo);
        cabecera.appendChild(tituloWrap);

        var btnCerrar = elemento("button", "icon-btn icon-btn--ghost visor__cerrar");
        btnCerrar.type = "button";
        btnCerrar.setAttribute("aria-label", "Cerrar visor de documentos");
        btnCerrar.title = "Cerrar (Escape)";
        btnCerrar.appendChild(icono("fas fa-xmark"));
        btnCerrar.addEventListener("click", cerrar);
        cabecera.appendChild(btnCerrar);

        var cuerpo = elemento("div", "visor__cuerpo");
        cuerpo.appendChild(construirContenido(doc));

        var esHojaBlanca = doc.tipo === "pdf" || doc.tipo === "docx" || doc.tipo === "txt";
        cuerpo.appendChild(construirMarcaAgua(esHojaBlanca));

        dialogo.appendChild(cabecera);
        dialogo.appendChild(cuerpo);
        fondo.appendChild(dialogo);
        document.body.appendChild(fondo);

        manejadorTeclado = function (e) {
            if (e.key === "Escape") {
                e.preventDefault();
                if (cerrarMenuActivo) {
                    cerrarMenuActivo();
                } else {
                    cerrar();
                }
                return;
            }
            if (e.key === "Tab" && dialogo) {
                var enfocables = obtenerEnfocables(dialogo);
                if (!enfocables.length) return;
                var primero = enfocables[0];
                var ultimo = enfocables[enfocables.length - 1];
                if (e.shiftKey && document.activeElement === primero) {
                    e.preventDefault();
                    ultimo.focus();
                } else if (!e.shiftKey && document.activeElement === ultimo) {
                    e.preventDefault();
                    primero.focus();
                }
            }
        };
        document.addEventListener("keydown", manejadorTeclado);
        btnCerrar.focus();
    }

    F7.visor = {
        abrir: abrir,
        cerrar: cerrar
    };
})(window.F7);
