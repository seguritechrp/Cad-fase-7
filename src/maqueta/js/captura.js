/**
 * Reorganización de las secciones de la captura rápida (HU08).
 *
 * Fijos arriba, sin moverse: encabezado del folio, fecha de los hechos y usuario creador.
 * Se reordenan Dirección del incidente, Descripción del incidente, Tipificar incidente y Asignar
 * corporaciones, desde el asa (fa-grip-vertical) de su encabezado:
 *   - Con mouse o táctil: se arrastra el asa; la sección se levanta (solo su encabezado) y un
 *     espacio punteado "Soltar aquí" marca dónde va a caer. Escape cancela el arrastre.
 *   - Con teclado: el asa recibe foco y las flechas arriba y abajo mueven la sección una posición;
 *     cada cambio se anuncia en una región de estado para lectores de pantalla.
 *   - El orden se guarda con F7.almacen (localStorage) y se recupera al recargar.
 *   - "Restablecer orden" vuelve al orden predeterminado.
 * Los textos de los avisos son los de la HU08 (inventados en la HU).
 */
(function (F7) {
    "use strict";

    var CLAVE_ORDEN = "f7-maqueta:captura-orden";
    var ORDEN_PREDETERMINADO = ["descripcion", "tipificacion", "direccion"];
    var UMBRAL_ARRASTRE = 4;      // píxeles que hay que mover el asa antes de que cuente como arrastre
    var BORDE_DESPLAZAMIENTO = 48; // franja junto al borde del panel donde el arrastre desplaza el contenido
    var VELOCIDAD_DESPLAZAMIENTO = 12;
    var RETRASO_AVISO_TECLADO = 800;

    var contenedor;
    var cuerpo;
    var anuncio;
    var temporizadorAviso = null;

    function secciones() {
        return Array.prototype.filter.call(contenedor.children, function (hijo) {
            return hijo.classList.contains("capture-seccion");
        });
    }

    function ordenActual() {
        return secciones().map(function (seccion) { return seccion.dataset.seccion; });
    }

    function igual(a, b) {
        return a.length === b.length && a.every(function (valor, indice) { return valor === b[indice]; });
    }

    // El orden guardado solo vale si trae exactamente las cuatro secciones, cada una una vez.
    function leerOrdenGuardado() {
        var texto = F7.almacen.leer(CLAVE_ORDEN);
        if (!texto) return ORDEN_PREDETERMINADO.slice();
        try {
            var orden = JSON.parse(texto);
            var valido = Array.isArray(orden) &&
                orden.length === ORDEN_PREDETERMINADO.length &&
                ORDEN_PREDETERMINADO.every(function (id) { return orden.indexOf(id) !== -1; });
            return valido ? orden : ORDEN_PREDETERMINADO.slice();
        } catch (error) {
            return ORDEN_PREDETERMINADO.slice();
        }
    }

    function aplicarOrden(orden) {
        orden.forEach(function (id) {
            var seccion = contenedor.querySelector('[data-seccion="' + id + '"]');
            if (seccion) contenedor.appendChild(seccion);
        });
    }

    function guardarOrden() {
        F7.almacen.escribir(CLAVE_ORDEN, JSON.stringify(ordenActual()));
    }

    function avisar(texto) {
        SaimonDS.toast({ intent: "success", title: texto, duration: 4000 });
    }

    function anunciar(texto) {
        // Se vacía primero para que el lector repita un mensaje igual al anterior.
        anuncio.textContent = "";
        window.setTimeout(function () { anuncio.textContent = texto; }, 50);
    }

    function nombreDe(seccion) {
        return seccion.querySelector(".capture-seccion__titulo").textContent.replace(/:\s*$/, "");
    }

    function avisarGuardado() {
        avisar("Orden de paneles guardado en tu perfil");
    }

    /* —— Teclado: flechas arriba y abajo sobre el asa —— */

    function moverConTeclado(seccion, asa, delta) {
        var lista = secciones();
        var indice = lista.indexOf(seccion);
        var destino = indice + delta;
        if (destino < 0 || destino >= lista.length) {
            anunciar(nombreDe(seccion) + " ya está " + (delta < 0 ? "al principio" : "al final") + " de la lista.");
            return;
        }
        if (delta < 0) contenedor.insertBefore(seccion, lista[indice - 1]);
        else contenedor.insertBefore(lista[indice + 1], seccion);

        // Mover el nodo en el DOM puede quitarle el foco: se devuelve al asa y se mantiene a la vista.
        asa.focus();
        asa.scrollIntoView({ block: "nearest" });
        guardarOrden();
        anunciar(nombreDe(seccion) + ": posición " + (destino + 1) + " de " + lista.length + ".");
        // Una flecha tras otra no debe encadenar un aviso por cada una: se avisa al dejar de mover.
        window.clearTimeout(temporizadorAviso);
        temporizadorAviso = window.setTimeout(avisarGuardado, RETRASO_AVISO_TECLADO);
    }

    function alTeclear(evento) {
        var asa = evento.target.closest(".capture-seccion__asa");
        if (!asa || (evento.key !== "ArrowUp" && evento.key !== "ArrowDown")) return;
        evento.preventDefault();
        moverConTeclado(asa.closest(".capture-seccion"), asa, evento.key === "ArrowUp" ? -1 : 1);
    }

    /* —— Mouse y táctil: arrastrar el asa —— */

    var arrastre = null;

    function crearDestino() {
        var destino = document.createElement("div");
        destino.className = "capture-seccion__destino";
        destino.textContent = "Soltar aquí";
        destino.setAttribute("aria-hidden", "true");
        return destino;
    }

    // La sección levantada sigue al puntero: su posición vertical vive en --f7-arrastre-y (ver f7.css)
    function colocarSeccion(y) {
        arrastre.seccion.style.setProperty("--f7-arrastre-y", y + "px");
    }

    // La sección cae antes de la primera cuya mitad queda por debajo del puntero (o al final).
    function colocarDestino(clienteY) {
        var otras = secciones().filter(function (seccion) { return seccion !== arrastre.seccion; });
        var referencia = null;
        for (var i = 0; i < otras.length; i++) {
            var caja = otras[i].getBoundingClientRect();
            if (clienteY < caja.top + caja.height / 2) {
                referencia = otras[i];
                break;
            }
        }
        if (referencia ? arrastre.destino.nextElementSibling !== referencia : arrastre.destino.nextElementSibling) {
            contenedor.insertBefore(arrastre.destino, referencia);
        }
    }

    function actualizarArrastre() {
        colocarSeccion(arrastre.clienteY - arrastre.desfase);
        colocarDestino(arrastre.clienteY);
    }

    // Cerca del borde del panel el arrastre desplaza el contenido, para poder llegar a secciones lejanas.
    function desplazarSiHaceFalta() {
        if (!arrastre || !arrastre.activo) return;
        var caja = cuerpo.getBoundingClientRect();
        var antes = cuerpo.scrollTop;
        if (arrastre.clienteY < caja.top + BORDE_DESPLAZAMIENTO) cuerpo.scrollTop -= VELOCIDAD_DESPLAZAMIENTO;
        else if (arrastre.clienteY > caja.bottom - BORDE_DESPLAZAMIENTO) cuerpo.scrollTop += VELOCIDAD_DESPLAZAMIENTO;
        if (cuerpo.scrollTop !== antes) actualizarArrastre();
        arrastre.cuadro = window.requestAnimationFrame(desplazarSiHaceFalta);
    }

    function empezarArrastre() {
        var seccion = arrastre.seccion;
        var caja = seccion.getBoundingClientRect();
        arrastre.activo = true;
        arrastre.desfase = arrastre.inicioY - caja.top;
        arrastre.siguienteOriginal = seccion.nextElementSibling;
        arrastre.destino = crearDestino();

        seccion.style.setProperty("--f7-arrastre-x", caja.left + "px");
        seccion.style.setProperty("--f7-arrastre-ancho", caja.width + "px");
        contenedor.insertBefore(arrastre.destino, seccion);
        seccion.classList.add("is-arrastrando");
        contenedor.classList.add("is-reordenando");
        actualizarArrastre();
        arrastre.cuadro = window.requestAnimationFrame(desplazarSiHaceFalta);
        anunciar("Arrastrando " + nombreDe(seccion) + ". Suéltala donde quieras colocarla o pulsa Escape para cancelar.");
    }

    function terminarArrastre(cancelar) {
        var estado = arrastre;
        arrastre = null;
        window.cancelAnimationFrame(estado.cuadro);
        estado.asa.removeEventListener("pointermove", alMoverPuntero);
        estado.asa.removeEventListener("pointerup", alSoltarPuntero);
        estado.asa.removeEventListener("pointercancel", alCancelarPuntero);
        document.removeEventListener("keydown", alTeclearDuranteArrastre, true);
        try {
            if (estado.asa.hasPointerCapture(estado.idPuntero)) estado.asa.releasePointerCapture(estado.idPuntero);
        } catch (error) {
            // Nada que liberar.
        }
        if (!estado.activo) return;

        var antes = estado.ordenInicial;
        if (cancelar) contenedor.insertBefore(estado.seccion, estado.siguienteOriginal);
        else contenedor.insertBefore(estado.seccion, estado.destino);
        estado.destino.remove();
        estado.seccion.classList.remove("is-arrastrando");
        estado.seccion.style.removeProperty("--f7-arrastre-x");
        estado.seccion.style.removeProperty("--f7-arrastre-y");
        estado.seccion.style.removeProperty("--f7-arrastre-ancho");
        contenedor.classList.remove("is-reordenando");
        estado.asa.focus();

        var despues = ordenActual();
        if (cancelar || igual(antes, despues)) {
            anunciar(cancelar ? "Arrastre cancelado." : nombreDe(estado.seccion) + " se quedó en su lugar.");
            return;
        }
        guardarOrden();
        anunciar(nombreDe(estado.seccion) + ": posición " + (despues.indexOf(estado.seccion.dataset.seccion) + 1) + " de " + despues.length + ".");
        avisarGuardado();
    }

    function alMoverPuntero(evento) {
        if (!arrastre || evento.pointerId !== arrastre.idPuntero) return;
        arrastre.clienteY = evento.clientY;
        if (!arrastre.activo) {
            if (Math.abs(evento.clientY - arrastre.inicioY) < UMBRAL_ARRASTRE) return;
            empezarArrastre();
            return;
        }
        actualizarArrastre();
    }

    function alSoltarPuntero(evento) {
        if (!arrastre || evento.pointerId !== arrastre.idPuntero) return;
        terminarArrastre(false);
    }

    function alCancelarPuntero(evento) {
        if (!arrastre || evento.pointerId !== arrastre.idPuntero) return;
        terminarArrastre(true);
    }

    function alTeclearDuranteArrastre(evento) {
        if (evento.key !== "Escape") return;
        evento.preventDefault();
        evento.stopPropagation();
        terminarArrastre(true);
    }

    function alPresionar(evento) {
        var asa = evento.target.closest(".capture-seccion__asa");
        if (!asa || arrastre || (evento.pointerType === "mouse" && evento.button !== 0)) return;
        arrastre = {
            asa: asa,
            seccion: asa.closest(".capture-seccion"),
            idPuntero: evento.pointerId,
            inicioY: evento.clientY,
            clienteY: evento.clientY,
            ordenInicial: ordenActual(),
            activo: false
        };
        // Con la captura el asa sigue recibiendo los eventos aunque el puntero salga de ella;
        // si el navegador no la concede (puntero ya terminado) el arrastre sigue sin ella.
        try {
            asa.setPointerCapture(evento.pointerId);
        } catch (error) {
            // Sin captura.
        }
        asa.addEventListener("pointermove", alMoverPuntero);
        asa.addEventListener("pointerup", alSoltarPuntero);
        asa.addEventListener("pointercancel", alCancelarPuntero);
        document.addEventListener("keydown", alTeclearDuranteArrastre, true);
    }

    /* —— Menú de tres puntos (Restablecer orden) —— */

    function iniciarMenu(boton, menu) {
        if (!boton || !menu) return;
        function cerrar() {
            menu.hidden = true;
            boton.setAttribute("aria-expanded", "false");
        }
        boton.addEventListener("click", function (evento) {
            evento.stopPropagation();
            var abrir = menu.hidden;
            menu.hidden = !abrir;
            boton.setAttribute("aria-expanded", abrir ? "true" : "false");
        });
        document.addEventListener("click", function (evento) {
            if (!menu.hidden && !menu.contains(evento.target) && evento.target !== boton) cerrar();
        });
        document.addEventListener("keydown", function (evento) {
            if (evento.key === "Escape" && !menu.hidden) {
                cerrar();
                boton.focus();
            }
        });
        return cerrar;
    }

    /* —— Restablecer orden —— */

    function restablecerOrden() {
        window.clearTimeout(temporizadorAviso);
        aplicarOrden(ORDEN_PREDETERMINADO);
        F7.almacen.borrarPrefijo(CLAVE_ORDEN);
        anunciar("Se restableció el orden predeterminado.");
        avisar("Se restableció el orden predeterminado");
    }

    /* —— Involucrados (7c · un solo botón, fila de tipos arriba + formulario + registros) —— */

    var TIPOS_INVOLUCRADOS = [
        { id: "personas", nombre: "Personas", icono: "fa-person", campos: ["Tipo de implicado", "Nombre(s) y apellidos", "Edad / Sexo", "Observaciones"] },
        { id: "vehiculos", nombre: "Vehículos", icono: "fa-car", campos: ["Tipo de vehículo", "Marca y modelo", "Placas", "Color"] },
        { id: "inmuebles", nombre: "Inmuebles", icono: "fa-building", campos: ["Tipo de inmueble", "Dirección / Referencia", "Descripción"] },
        { id: "telefonos", nombre: "Teléfonos", icono: "fa-mobile-screen-button", campos: ["Número telefónico", "Compañía", "Relación con el hecho"] },
        { id: "armas", nombre: "Armas", icono: "fa-gun", campos: ["Tipo de arma", "Calibre / Características", "Observaciones"] },
        { id: "sustancias", nombre: "Sustancias", icono: "fa-flask", campos: ["Tipo de sustancia", "Cantidad aproximada", "Observaciones"] },
        { id: "adjuntos", nombre: "Adjuntos", icono: "fa-paperclip", campos: ["Nombre del archivo", "Descripción"] },
        { id: "dispositivos", nombre: "Dispositivos", icono: "fa-camera", campos: ["Tipo de dispositivo", "Marca / Serie", "Observaciones"] },
        { id: "videollamadas", nombre: "Videollamadas", logo: "img/ciclope.svg", campos: ["ID / Enlace de videollamada", "Observaciones"] },
        { id: "nuc", nombre: "NUC", texto: "NUC", campos: ["Número Único de Caso (NUC)", "Agencia / Ministerio"] },
        { id: "dinero", nombre: "Dinero", icono: "fa-dollar-sign", campos: ["Monto", "Divisa", "Observaciones"] },
        { id: "objetos", nombre: "Objetos", icono: "fa-box", campos: ["Tipo de objeto", "Descripción / Marca", "Observaciones"] }
    ];

    var registrosInvolucrados = {
        personas: [
            {
                tipoImplicado: "Presunto agresor",
                nombre: "Juan",
                paterno: "Fernandez",
                materno: "Rodriguez",
                alias: "El Ferras",
                estatura: "175cm",
                peso: "80kg",
                estado: "Detenido",
                sexo: "Hombre",
                edad: "32",
                nacionalidad: "Mexicana",
                capturo: "Oscar.Santiago",
                fechaCaptura: "24/11/2021 / 14:22:10",
                nuc: "",
                grupo: "",
                modus: "",
                observaciones: ""
            }
        ]
    };

    var tipoInvolucradoActivo = "personas";
    var vistaInvolucrado = "lista"; // "lista" | "form"
    var subtabPersona = "personales"; // "personales" | "filiacion" | "vestimenta"
    var filtroInvolucrados = "";

    function crearCampoContador(id, etiqueta, maxLen, placeholder, obligatorio, esArea) {
        var field = document.createElement("div");
        field.className = "field";
        var label = document.createElement("label");
        label.className = "field__label";
        label.htmlFor = id;
        label.innerHTML = etiqueta + (obligatorio ? ' <span class="field__req" aria-hidden="true">*</span>' : "");

        var env = document.createElement("div");
        env.className = "input-with-counter" + (esArea ? " input-with-counter--area" : "");

        var control = document.createElement(esArea ? "textarea" : "input");
        control.className = "input";
        if (!esArea) control.type = "text";
        control.id = id;
        control.maxLength = maxLen;
        control.placeholder = placeholder || "";
        if (obligatorio) control.required = true;

        var cuenta = document.createElement("span");
        cuenta.className = "input-with-counter__count";
        cuenta.textContent = "0/" + maxLen;

        control.addEventListener("input", function () {
            cuenta.textContent = control.value.length + "/" + maxLen;
        });

        env.appendChild(control);
        env.appendChild(cuenta);
        field.appendChild(label);
        field.appendChild(env);
        return { field: field, control: control };
    }

    function crearCampoInvolucrado(id, etiqueta, tipoCampo, opciones, valor, placeholder, obligatorio) {
        var field = document.createElement("div");
        field.className = "field";
        var label = document.createElement("label");
        label.className = "field__label";
        label.htmlFor = id;
        label.innerHTML = etiqueta + (obligatorio ? ' <span class="field__req" aria-hidden="true">*</span>' : "");
        var control;
        if (tipoCampo === "select") {
            control = document.createElement("select");
            control.className = "input";
            if (obligatorio) control.required = true;
            (opciones || []).forEach(function (op) {
                var opt = document.createElement("option");
                opt.value = op;
                opt.textContent = op || "Seleccione";
                if (op === valor) opt.selected = true;
                control.appendChild(opt);
            });
        } else {
            control = document.createElement("input");
            control.className = "input";
            control.type = tipoCampo || "text";
            control.placeholder = placeholder || "";
            control.value = valor || "";
            if (obligatorio) control.required = true;
        }
        control.id = id;
        field.appendChild(label);
        field.appendChild(control);
        return { field: field, control: control };
    }

    function construirFormPersona(raiz) {
        var wrap = document.createElement("div");
        wrap.className = "involucrados__persona-form";

        var btnRegresar = document.createElement("button");
        btnRegresar.type = "button";
        btnRegresar.className = "involucrados__regresar";
        btnRegresar.innerHTML = '<i class="fas fa-arrow-left" aria-hidden="true"></i><span>Regresar</span>';
        btnRegresar.addEventListener("click", function () {
            vistaInvolucrado = "lista";
            pintarInvolucrados(raiz);
        });
        wrap.appendChild(btnRegresar);

        var form = document.createElement("form");
        form.className = "involucrados__form";
        form.noValidate = true;

        var par1 = document.createElement("div");
        par1.className = "capture__pair";
        var cNom = crearCampoContador("inv-per-nombre", "Nombre(s)", 50, "Ingrese el nombre(s)", true, false);
        var cAli = crearCampoContador("inv-per-alias", "Alias", 50, "Ingrese el alias", false, false);
        par1.appendChild(cNom.field);
        par1.appendChild(cAli.field);
        form.appendChild(par1);

        var par2 = document.createElement("div");
        par2.className = "capture__pair";
        var cPat = crearCampoContador("inv-per-paterno", "Apellido Paterno", 50, "Ingrese el apellido paterno", false, false);
        var cMat = crearCampoContador("inv-per-materno", "Apellido Materno", 50, "Ingrese el apellido materno", false, false);
        par2.appendChild(cPat.field);
        par2.appendChild(cMat.field);
        form.appendChild(par2);

        var trio = document.createElement("div");
        trio.className = "involucrados__trio";
        var cEst = crearCampoInvolucrado("inv-per-estatura", "Estatura (cm)", "number", null, "", "Ej.: 180", false);
        var cPes = crearCampoInvolucrado("inv-per-peso", "Peso (kg)", "number", null, "", "Ej.: 80", false);
        var cEd = crearCampoInvolucrado("inv-per-edad", "Edad", "number", null, "", "Ej.: 18", false);
        trio.appendChild(cEst.field);
        trio.appendChild(cPes.field);
        trio.appendChild(cEd.field);
        form.appendChild(trio);

        var par4 = document.createElement("div");
        par4.className = "capture__pair";
        var cSex = crearCampoInvolucrado("inv-per-sexo", "Sexo", "select", ["", "Hombre", "Mujer", "No especificado"], "", "", false);
        var cEsc = crearCampoInvolucrado("inv-per-esc", "Escolaridad", "select", ["", "Primaria", "Secundaria", "Preparatoria", "Licenciatura", "Posgrado"], "", "", false);
        par4.appendChild(cSex.field);
        par4.appendChild(cEsc.field);
        form.appendChild(par4);

        var par5 = document.createElement("div");
        par5.className = "capture__pair";
        var cOcu = crearCampoInvolucrado("inv-per-ocu", "Ocupación", "select", ["", "Empleado", "Comerciante", "Estudiante", "Desempleado", "Otra"], "", "", false);
        var cCiv = crearCampoInvolucrado("inv-per-civ", "Estado civil", "select", ["", "Soltero(a)", "Casado(a)", "Unión libre", "Divorciado(a)", "Viudo(a)"], "", "", false);
        par5.appendChild(cOcu.field);
        par5.appendChild(cCiv.field);
        form.appendChild(par5);

        var par6 = document.createElement("div");
        par6.className = "capture__pair";
        var cNac = crearCampoInvolucrado("inv-per-nac", "Nacionalidad", "select", ["", "Mexicana", "Estadounidense", "Otra"], "", "", false);
        var cTipo = crearCampoInvolucrado("inv-per-tipo", "Tipo de implicado", "select", ["", "Presunto agresor", "Víctima", "Testigo", "Reportante", "Detenido"], "", "", true);
        par6.appendChild(cNac.field);
        par6.appendChild(cTipo.field);
        form.appendChild(par6);

        var cGrp = crearCampoInvolucrado("inv-per-grupo", "Grupo delictivo", "select", ["", "Ninguno", "Desconocido", "Pandilla local"], "", "", false);
        form.appendChild(cGrp.field);

        var cMod = crearCampoContador("inv-per-modus", "Modus operandi", 500, "Describa el modus operandi (máx. 500 caracteres)", false, false);
        form.appendChild(cMod.field);

        var cObs = crearCampoContador("inv-per-obs", "Observaciones", 200, "Ingrese observaciones", false, true);
        form.appendChild(cObs.field);

        var evidenciaBox = document.createElement("div");
        evidenciaBox.className = "involucrados__evidencia";
        var evTexto = document.createElement("span");
        evTexto.className = "involucrados__evidencia-texto";
        evTexto.textContent = "Adjuntar evidencia (max 2MB)";
        var evInput = document.createElement("input");
        evInput.type = "file";
        evInput.hidden = true;
        var evBtn = document.createElement("button");
        evBtn.type = "button";
        evBtn.className = "btn btn--ghost btn--sm involucrados__evidencia-btn";
        evBtn.innerHTML = '<span>Seleccione archivo</span><i class="fas fa-arrow-up-from-bracket" aria-hidden="true"></i>';
        evBtn.addEventListener("click", function () { evInput.click(); });
        evInput.addEventListener("change", function () {
            if (evInput.files && evInput.files[0]) {
                evTexto.textContent = evInput.files[0].name;
            }
        });
        evidenciaBox.appendChild(evTexto);
        evidenciaBox.appendChild(evBtn);
        evidenciaBox.appendChild(evInput);
        form.appendChild(evidenciaBox);

        var btnGuardar = document.createElement("button");
        btnGuardar.type = "submit";
        btnGuardar.className = "btn btn--primary btn--block";
        btnGuardar.textContent = "Agregar involucrado";
        form.appendChild(btnGuardar);

        form.addEventListener("submit", function (evento) {
            evento.preventDefault();
            var nombre = cNom.control.value.trim();
            var tipoImp = cTipo.control.value;
            if (!nombre) {
                avisar("Ingrese el nombre(s) de la persona");
                cNom.control.focus();
                return;
            }
            if (!tipoImp) {
                avisar("Seleccione el tipo de implicado");
                cTipo.control.focus();
                return;
            }
            if (!registrosInvolucrados.personas) registrosInvolucrados.personas = [];
            registrosInvolucrados.personas.push({
                tipoImplicado: tipoImp,
                nombre: nombre,
                paterno: cPat.control.value.trim(),
                materno: cMat.control.value.trim(),
                alias: cAli.control.value.trim(),
                estatura: cEst.control.value ? cEst.control.value + "cm" : "",
                peso: cPes.control.value ? cPes.control.value + "kg" : "",
                edad: cEd.control.value.trim(),
                sexo: cSex.control.value,
                nacionalidad: cNac.control.value,
                capturo: "Operador.911",
                fechaCaptura: "09/12/2026",
                observaciones: cObs.control.value.trim()
            });
            vistaInvolucrado = "lista";
            avisar("Persona involucrada agregada");
            pintarInvolucrados(raiz);
        });

        wrap.appendChild(form);
        return wrap;
    }

    function pintarInvolucrados(raiz) {
        if (!raiz) return;
        var tipo = TIPOS_INVOLUCRADOS.filter(function (t) { return t.id === tipoInvolucradoActivo; })[0] || TIPOS_INVOLUCRADOS[0];
        var lista = registrosInvolucrados[tipo.id] || [];

        var barra = document.createElement("div");
        barra.className = "involucrados__tipos";
        barra.setAttribute("role", "tablist");
        barra.setAttribute("aria-label", "Tipos de involucrado");

        TIPOS_INVOLUCRADOS.forEach(function (item) {
            var cantidad = item.id === "adjuntos"
                ? ((F7.datos && F7.datos.adjuntos) ? F7.datos.adjuntos.length : 0)
                : (registrosInvolucrados[item.id] || []).length;
            var btn = document.createElement("button");
            btn.type = "button";
            btn.className = "involucrados__tipo-btn" + (item.texto ? " involucrados__tipo-btn--texto" : "");
            btn.setAttribute("role", "tab");
            btn.setAttribute("aria-selected", item.id === tipo.id ? "true" : "false");
            btn.setAttribute("aria-label", cantidad ? item.nombre + " (" + cantidad + ")" : item.nombre);
            btn.title = cantidad ? item.nombre + " (" + cantidad + ")" : item.nombre;
            if (item.logo) {
                var img = document.createElement("img");
                img.className = "involucrados__tipo-logo";
                img.src = item.logo;
                img.alt = "";
                img.setAttribute("aria-hidden", "true");
                btn.appendChild(img);
            } else if (item.texto) {
                btn.textContent = item.texto;
            } else {
                var ic = document.createElement("i");
                ic.className = "fas " + item.icono;
                ic.setAttribute("aria-hidden", "true");
                btn.appendChild(ic);
            }
            if (cantidad > 0) {
                var badge = document.createElement("span");
                badge.className = "involucrados__tipo-badge";
                badge.setAttribute("aria-hidden", "true");
                badge.textContent = String(cantidad);
                btn.appendChild(badge);
            }
            btn.addEventListener("click", function () {
                tipoInvolucradoActivo = item.id;
                vistaInvolucrado = "lista";
                filtroInvolucrados = "";
                pintarInvolucrados(raiz);
            });
            barra.appendChild(btn);
        });
        actualizarBadgeRailInvolucrados();

        if (tipo.id === "adjuntos") {
            pintarAdjuntos(raiz, barra);
            return;
        }

        var encabezado = document.createElement("div");
        encabezado.className = "involucrados__titulo";
        var h3 = document.createElement("h3");
        h3.className = "involucrados__subtitulo";
        h3.textContent = tipo.nombre + " involucrados en el incidente";
        encabezado.appendChild(h3);

        if (vistaInvolucrado === "form") {
            if (tipo.id === "personas") {
                raiz.replaceChildren(barra, construirFormPersona(raiz));
                return;
            }
            var form = document.createElement("form");
            form.className = "involucrados__form";
            form.noValidate = true;
            var inputs = [];
            tipo.campos.forEach(function (etiqueta, idx) {
                var c = crearCampoInvolucrado("inv-" + tipo.id + "-" + idx, etiqueta, "text", null, "", "Introduzca " + etiqueta.toLowerCase());
                form.appendChild(c.field);
                inputs.push(c.control);
            });
            var acc = document.createElement("div");
            acc.className = "capture__pair";
            var bCanc = document.createElement("button");
            bCanc.type = "button";
            bCanc.className = "btn btn--ghost btn--block";
            bCanc.textContent = "Cancelar";
            bCanc.addEventListener("click", function () {
                vistaInvolucrado = "lista";
                pintarInvolucrados(raiz);
            });
            var bGuar = document.createElement("button");
            bGuar.type = "submit";
            bGuar.className = "btn btn--primary btn--block";
            bGuar.textContent = "Guardar";
            acc.appendChild(bCanc);
            acc.appendChild(bGuar);
            form.appendChild(acc);

            form.addEventListener("submit", function (evento) {
                evento.preventDefault();
                var principal = inputs[0] ? inputs[0].value.trim() : "";
                var secundario = inputs.slice(1).map(function (i) { return i.value.trim(); }).filter(Boolean).join(" · ");
                if (!principal) {
                    avisar("Captura al menos el primer campo para agregar");
                    if (inputs[0]) inputs[0].focus();
                    return;
                }
                if (!registrosInvolucrados[tipo.id]) registrosInvolucrados[tipo.id] = [];
                registrosInvolucrados[tipo.id].push({ titulo: principal, meta: secundario || "Registro agregado" });
                vistaInvolucrado = "lista";
                avisar("Registro agregado en " + tipo.nombre);
                pintarInvolucrados(raiz);
            });
            raiz.replaceChildren(barra, encabezado, form);
            return;
        }

        var buscadorWrap = document.createElement("div");
        buscadorWrap.className = "involucrados__buscador";
        var buscadorInput = document.createElement("input");
        buscadorInput.type = "search";
        buscadorInput.className = "input involucrados__buscar-input";
        buscadorInput.placeholder = "Busca una opción...";
        buscadorInput.value = filtroInvolucrados;
        buscadorInput.setAttribute("aria-label", buscadorInput.placeholder);
        buscadorInput.addEventListener("input", function () {
            filtroInvolucrados = buscadorInput.value;
            pintarInvolucrados(raiz);
            var nuevo = raiz.querySelector(".involucrados__buscar-input");
            if (nuevo) {
                nuevo.focus();
                nuevo.setSelectionRange(nuevo.value.length, nuevo.value.length);
            }
        });
        var buscadorIcono = document.createElement("i");
        buscadorIcono.className = "fas fa-magnifying-glass involucrados__buscar-icono";
        buscadorIcono.setAttribute("aria-hidden", "true");
        buscadorWrap.appendChild(buscadorInput);
        buscadorWrap.appendChild(buscadorIcono);

        var q = filtroInvolucrados.trim().toLowerCase();
        var filtrados = lista.filter(function (reg) {
            if (!q) return true;
            var texto = tipo.id === "personas"
                ? [reg.nombre, reg.paterno, reg.materno, reg.alias, reg.tipoImplicado, reg.sexo].filter(Boolean).join(" ").toLowerCase()
                : ((reg.titulo || "") + " " + (reg.meta || "")).toLowerCase();
            return texto.indexOf(q) !== -1;
        });

        var registrosEl = document.createElement("ul");
        registrosEl.className = "involucrados__registros";
        if (!filtrados.length) {
            var vacio = document.createElement("li");
            vacio.className = "involucrados__vacio";
            vacio.textContent = q
                ? "Sin coincidencias para \"" + filtroInvolucrados.trim() + "\"."
                : "Sin registros en " + tipo.nombre.toLowerCase() + ".";
            registrosEl.appendChild(vacio);
        } else {
            filtrados.forEach(function (reg) {
                var idxReal = lista.indexOf(reg);
                var li = document.createElement("li");
                li.className = "involucrados__card";

                var foto = document.createElement("div");
                foto.className = "involucrados__card-foto";
                foto.setAttribute("aria-hidden", "true");
                foto.innerHTML = '<i class="fas ' + (tipo.icono || "fa-user") + '"></i>';

                var cuerpo = document.createElement("div");
                cuerpo.className = "involucrados__card-cuerpo";
                var resumen = document.createElement("p");
                resumen.className = "involucrados__card-resumen";
                if (tipo.id === "personas") {
                    var nombreCompleto = [reg.nombre, reg.paterno, reg.materno].filter(Boolean).join(" ");
                    var partes = [
                        nombreCompleto,
                        reg.alias ? "“" + reg.alias + "”" : "",
                        reg.estatura || "",
                        reg.peso || "",
                        reg.edad ? reg.edad + " años" : "",
                        reg.sexo || "",
                        reg.tipoImplicado || ""
                    ].filter(Boolean);
                    resumen.textContent = partes.join(" / ");
                } else {
                    resumen.textContent = [reg.titulo, reg.meta].filter(Boolean).join(" / ");
                }

                var pie = document.createElement("p");
                pie.className = "involucrados__card-capturo";
                pie.textContent = "Capturó: " + (reg.capturo || "Operador.911") + " (" + (reg.fechaCaptura || "09/12/2026 / 11:45:00") + ")";

                cuerpo.appendChild(resumen);
                cuerpo.appendChild(pie);

                var accionesCol = document.createElement("div");
                accionesCol.className = "involucrados__card-acciones";

                var btnEliminar = document.createElement("button");
                btnEliminar.type = "button";
                btnEliminar.className = "btn btn--danger involucrados__card-btn";
                btnEliminar.setAttribute("aria-label", "Eliminar involucrado");
                btnEliminar.title = "Eliminar";
                btnEliminar.innerHTML = '<i class="fas fa-trash" aria-hidden="true"></i>';
                btnEliminar.addEventListener("click", function () {
                    registrosInvolucrados[tipo.id].splice(idxReal, 1);
                    pintarInvolucrados(raiz);
                });

                var btnEditar = document.createElement("button");
                btnEditar.type = "button";
                btnEditar.className = "btn btn--primary involucrados__card-btn";
                btnEditar.setAttribute("aria-label", "Editar involucrado");
                btnEditar.title = "Editar";
                btnEditar.innerHTML = '<i class="fas fa-pen" aria-hidden="true"></i>';
                btnEditar.addEventListener("click", function () {
                    vistaInvolucrado = "form";
                    pintarInvolucrados(raiz);
                });

                accionesCol.appendChild(btnEliminar);
                accionesCol.appendChild(btnEditar);

                li.appendChild(foto);
                li.appendChild(cuerpo);
                li.appendChild(accionesCol);
                registrosEl.appendChild(li);
            });
        }

        var btnAgregarAbajo = document.createElement("button");
        btnAgregarAbajo.type = "button";
        btnAgregarAbajo.className = "btn btn--primary btn--block involucrados__agregar-btn";
        btnAgregarAbajo.innerHTML = '<i class="fas fa-plus btn__icon" aria-hidden="true"></i> Agregar involucrado';
        btnAgregarAbajo.addEventListener("click", function () {
            vistaInvolucrado = "form";
            pintarInvolucrados(raiz);
        });

        raiz.replaceChildren(barra, encabezado, buscadorWrap, registrosEl, btnAgregarAbajo);
    }

    var tabAdjuntos = "lista";

    function pintarAdjuntos(raiz, barra) {
        var docs = (F7.datos && F7.datos.adjuntos) ? F7.datos.adjuntos : [];

        var encabezado = document.createElement("div");
        encabezado.className = "involucrados__titulo";
        var h3 = document.createElement("h3");
        h3.className = "involucrados__subtitulo";
        h3.textContent = "Datos del documento involucrado";
        encabezado.appendChild(h3);

        var tabs = document.createElement("div");
        tabs.className = "tabs tabs--fill adjuntos__tabs";
        var tabList = document.createElement("div");
        tabList.className = "tabs__list";
        tabList.setAttribute("role", "tablist");
        tabList.setAttribute("aria-label", "Pestañas de documentos involucrados");

        [
            { id: "datos", label: "Datos del documento" },
            { id: "lista", label: "Documentos involucrados (" + docs.length + ")" }
        ].forEach(function (t) {
            var b = document.createElement("button");
            b.type = "button";
            b.className = "tabs__tab";
            b.setAttribute("role", "tab");
            b.setAttribute("aria-selected", tabAdjuntos === t.id ? "true" : "false");
            b.textContent = t.label;
            b.addEventListener("click", function () {
                tabAdjuntos = t.id;
                pintarInvolucrados(raiz);
            });
            tabList.appendChild(b);
        });
        tabs.appendChild(tabList);

        if (tabAdjuntos === "datos") {
            var form = document.createElement("form");
            form.className = "involucrados__form";
            form.noValidate = true;

            var fNombre = document.createElement("div");
            fNombre.className = "field";
            var lNombre = document.createElement("label");
            lNombre.className = "field__label";
            lNombre.textContent = "Nombre del archivo";
            var iNombre = document.createElement("input");
            iNombre.type = "text";
            iNombre.className = "input";
            iNombre.placeholder = "Ej. Evidencia_01.pdf";
            fNombre.appendChild(lNombre);
            fNombre.appendChild(iNombre);

            var fDesc = document.createElement("div");
            fDesc.className = "field";
            var lDesc = document.createElement("label");
            lDesc.className = "field__label";
            lDesc.textContent = "Descripción";
            var iDesc = document.createElement("input");
            iDesc.type = "text";
            iDesc.className = "input";
            iDesc.placeholder = "Descripción breve del documento";
            fDesc.appendChild(lDesc);
            fDesc.appendChild(iDesc);

            var btnAdd = document.createElement("button");
            btnAdd.type = "submit";
            btnAdd.className = "btn btn--primary btn--block";
            btnAdd.textContent = "Agregar documento";
            form.appendChild(fNombre);
            form.appendChild(fDesc);
            form.appendChild(btnAdd);

            form.addEventListener("submit", function (e) {
                e.preventDefault();
                var nom = iNombre.value.trim();
                if (!nom) {
                    avisar("Escribe el nombre del archivo");
                    return;
                }
                docs.unshift({
                    id: "adj-" + Date.now(),
                    nombre: nom,
                    tipo: "txt",
                    ext: "TXT",
                    icono: "fa-file-lines",
                    capturo: "OPERADOR911",
                    fecha: "10-12-2026 / 17:35:00",
                    texto: iDesc.value.trim() || "Documento capturado en la maqueta."
                });
                tabAdjuntos = "lista";
                avisar("Documento agregado");
                pintarInvolucrados(raiz);
            });

            raiz.replaceChildren(barra, encabezado, tabs, form);
            return;
        }

        var buscadorWrap = document.createElement("div");
        buscadorWrap.className = "involucrados__buscador";
        var buscadorInput = document.createElement("input");
        buscadorInput.type = "search";
        buscadorInput.className = "input involucrados__buscar-input";
        buscadorInput.placeholder = "Busca una opción…";
        buscadorInput.value = filtroInvolucrados;
        buscadorInput.setAttribute("aria-label", "Buscar documentos involucrados");
        var buscadorIcono = document.createElement("i");
        buscadorIcono.className = "fas fa-magnifying-glass involucrados__buscar-icono";
        buscadorIcono.setAttribute("aria-hidden", "true");
        buscadorWrap.appendChild(buscadorInput);
        buscadorWrap.appendChild(buscadorIcono);

        var registrosEl = document.createElement("ul");
        registrosEl.className = "involucrados__registros";

        function pintarListaDocs() {
            var q = filtroInvolucrados.trim().toLowerCase();
            var filtrados = q ? docs.filter(function (d) {
                return (d.nombre + " " + d.ext + " " + d.capturo).toLowerCase().indexOf(q) !== -1;
            }) : docs;

            var frag = document.createDocumentFragment();
            if (!filtrados.length) {
                var vacio = document.createElement("li");
                vacio.className = "involucrados__vacio";
                vacio.textContent = "Sin registros";
                frag.appendChild(vacio);
            } else {
                filtrados.forEach(function (doc) {
                    var li = document.createElement("li");
                    li.className = "involucrados__card";

                    var tile = document.createElement("div");
                    tile.className = "adjuntos__tile";
                    tile.setAttribute("aria-hidden", "true");
                    var ico = document.createElement("i");
                    ico.className = "fas " + (doc.icono || "fa-file");
                    var ext = document.createElement("span");
                    ext.className = "adjuntos__ext";
                    ext.textContent = doc.ext || "DOC";
                    tile.appendChild(ico);
                    tile.appendChild(ext);
                    li.appendChild(tile);

                    var cuerpo = document.createElement("div");
                    cuerpo.className = "involucrados__card-cuerpo";
                    var nomEl = document.createElement("p");
                    nomEl.className = "involucrados__card-resumen";
                    nomEl.textContent = doc.nombre;
                    var capEl = document.createElement("p");
                    capEl.className = "involucrados__card-capturo";
                    capEl.textContent = "Capturó: " + doc.capturo + " (" + doc.fecha + ")";
                    cuerpo.appendChild(nomEl);
                    cuerpo.appendChild(capEl);
                    li.appendChild(cuerpo);

                    var acciones = document.createElement("div");
                    acciones.className = "adjuntos__acciones";

                    var btnVer = document.createElement("button");
                    btnVer.type = "button";
                    btnVer.className = "btn adjuntos__btn-ver involucrados__card-btn";
                    btnVer.title = "Previsualización de documentos";
                    btnVer.setAttribute("aria-label", "Previsualización de documentos: " + doc.nombre);
                    btnVer.innerHTML = '<i class="fas fa-eye" aria-hidden="true"></i>';
                    btnVer.addEventListener("click", function () {
                        if (F7.visor && F7.visor.abrir) F7.visor.abrir(doc, btnVer);
                        else avisar("Previsualización (parte 2): " + doc.nombre);
                    });

                    var btnEditar = document.createElement("button");
                    btnEditar.type = "button";
                    btnEditar.className = "btn btn--primary involucrados__card-btn";
                    btnEditar.title = "Editar documento";
                    btnEditar.setAttribute("aria-label", "Editar documento: " + doc.nombre);
                    btnEditar.innerHTML = '<i class="fas fa-pen" aria-hidden="true"></i>';
                    btnEditar.addEventListener("click", function () {
                        avisar("Edición de documento: fuera del alcance de esta HU");
                    });

                    var btnEliminar = document.createElement("button");
                    btnEliminar.type = "button";
                    btnEliminar.className = "btn btn--danger involucrados__card-btn";
                    btnEliminar.title = "Eliminar documento";
                    btnEliminar.setAttribute("aria-label", "Eliminar documento: " + doc.nombre);
                    btnEliminar.innerHTML = '<i class="fas fa-trash" aria-hidden="true"></i>';
                    btnEliminar.addEventListener("click", function () {
                        var idx = docs.indexOf(doc);
                        if (idx !== -1) docs.splice(idx, 1);
                        avisar("Documento eliminado");
                        pintarInvolucrados(raiz);
                    });

                    acciones.appendChild(btnVer);
                    acciones.appendChild(btnEditar);
                    acciones.appendChild(btnEliminar);
                    li.appendChild(acciones);
                    frag.appendChild(li);
                });
            }
            registrosEl.replaceChildren(frag);
        }

        buscadorInput.addEventListener("input", function () {
            filtroInvolucrados = buscadorInput.value;
            pintarListaDocs();
        });

        pintarListaDocs();
        raiz.replaceChildren(barra, encabezado, tabs, buscadorWrap, registrosEl);
    }

    function totalInvolucrados() {
        var suma = Object.keys(registrosInvolucrados).reduce(function (acc, k) {
            return acc + (registrosInvolucrados[k] ? registrosInvolucrados[k].length : 0);
        }, 0);
        var adj = (F7.datos && F7.datos.adjuntos) ? F7.datos.adjuntos.length : 0;
        return suma + adj;
    }

    function actualizarBadgeEnBoton(btn, total) {
        if (!btn) return;
        var badge = btn.querySelector(".capture__rail-badge");
        if (total > 0) {
            if (!badge) {
                badge = document.createElement("span");
                badge.className = "capture__rail-badge";
                badge.setAttribute("aria-hidden", "true");
                btn.appendChild(badge);
            }
            badge.textContent = String(total);
            btn.setAttribute("aria-label", "Involucrados (" + total + ")");
            btn.title = "Involucrados (" + total + ")";
        } else if (badge) {
            badge.remove();
            btn.setAttribute("aria-label", "Involucrados");
            btn.title = "Involucrados";
        }
    }

    function actualizarBadgeRailInvolucrados() {
        var total = totalInvolucrados();
        actualizarBadgeEnBoton(document.getElementById("rail-involucrados"), total);
        actualizarBadgeEnBoton(document.querySelector('.vista-previa__rail-btn[data-pestana="involucrados"]'), total);
    }

    /* —— Datos del llamante (HU02) —— */

    var datosLlamante = {
        nombre: "Patricia",
        paterno: "Hernández",
        materno: "Morales",
        edad: "34",
        sexo: "Femenino",
        nacionalidad: "Mexicana",
        lada: "+52",
        telefono: "5528918868",
        esVictima: false,
        ocultarDatos: false,
        destacado: false
    };

    function enmascarar(texto) {
        return texto ? "*".repeat(String(texto).length) : "";
    }

    function pintarLlamante(raiz) {
        if (!raiz) return;
        var oculto = datosLlamante.ocultarDatos;

        var head = document.createElement("div");
        head.className = "llamante__head";
        var h3 = document.createElement("h3");
        h3.className = "llamante__titulo";
        h3.textContent = "Datos del llamante";
        var btnEstrella = document.createElement("button");
        btnEstrella.type = "button";
        btnEstrella.className = "icon-btn icon-btn--ghost llamante__estrella";
        btnEstrella.setAttribute("aria-label", "Marcar llamante destacado");
        btnEstrella.setAttribute("aria-pressed", datosLlamante.destacado ? "true" : "false");
        btnEstrella.innerHTML = '<i class="fas fa-star" aria-hidden="true"></i>';
        btnEstrella.addEventListener("click", function () {
            datosLlamante.destacado = !datosLlamante.destacado;
            btnEstrella.setAttribute("aria-pressed", datosLlamante.destacado ? "true" : "false");
        });
        head.appendChild(h3);
        head.appendChild(btnEstrella);

        var form = document.createElement("form");
        form.className = "llamante__form";
        form.noValidate = true;

        function campoTexto(id, etiqueta, clave) {
            var c = crearCampoContador(id, etiqueta, 50, "", false, false);
            var valReal = datosLlamante[clave] || "";
            c.control.value = oculto ? enmascarar(valReal) : valReal;
            c.control.readOnly = oculto;
            c.control.nextElementSibling.textContent = valReal.length + "/50";
            c.control.addEventListener("input", function () {
                if (!datosLlamante.ocultarDatos) {
                    datosLlamante[clave] = c.control.value;
                }
            });
            return c.field;
        }

        function campoSelect(id, etiqueta, clave, opciones) {
            var valReal = datosLlamante[clave] || "";
            var lista = oculto ? [enmascarar(valReal || "********")] : opciones;
            var c = crearCampoInvolucrado(id, etiqueta, "select", lista, oculto ? lista[0] : valReal, "", false);
            c.control.disabled = oculto;
            c.control.addEventListener("change", function () {
                if (!datosLlamante.ocultarDatos) datosLlamante[clave] = c.control.value;
            });
            return c.field;
        }

        form.appendChild(campoTexto("llam-nombre", "Nombre(s) del llamante", "nombre"));

        var parAp = document.createElement("div");
        parAp.className = "capture__pair";
        parAp.appendChild(campoTexto("llam-paterno", "A. Paterno", "paterno"));
        parAp.appendChild(campoTexto("llam-materno", "A. Materno", "materno"));
        form.appendChild(parAp);

        var parEdadSexo = document.createElement("div");
        parEdadSexo.className = "capture__pair";
        parEdadSexo.appendChild(campoSelect("llam-edad", "Años", "edad", ["", "18", "25", "30", "34", "40", "50", "60"]));
        parEdadSexo.appendChild(campoSelect("llam-sexo", "Sexo", "sexo", ["", "Femenino", "Masculino", "No especificado"]));
        form.appendChild(parEdadSexo);

        form.appendChild(campoSelect("llam-nac", "Nacionalidad", "nacionalidad", ["", "Mexicana", "Estadounidense", "Otra"]));

        var telField = document.createElement("div");
        telField.className = "field";
        var telLabel = document.createElement("label");
        telLabel.className = "field__label";
        telLabel.htmlFor = "llam-telefono";
        telLabel.textContent = "Teléfono del llamante";
        var telRow = document.createElement("div");
        telRow.className = "llamante__telefono";
        var ladaSel = document.createElement("select");
        ladaSel.className = "input";
        ladaSel.setAttribute("aria-label", "Código de país");
        ["+52", "+1"].forEach(function (l) {
            var opt = document.createElement("option");
            opt.value = l;
            opt.textContent = l;
            if (l === datosLlamante.lada) opt.selected = true;
            ladaSel.appendChild(opt);
        });
        ladaSel.addEventListener("change", function () { datosLlamante.lada = ladaSel.value; });

        var telInput = document.createElement("input");
        telInput.className = "input";
        telInput.type = "text";
        telInput.id = "llam-telefono";
        telInput.value = oculto ? enmascarar(datosLlamante.telefono) : datosLlamante.telefono;
        telInput.readOnly = oculto;
        telInput.addEventListener("input", function () {
            if (!datosLlamante.ocultarDatos) datosLlamante.telefono = telInput.value;
        });
        telRow.appendChild(ladaSel);
        telRow.appendChild(telInput);
        telField.appendChild(telLabel);
        telField.appendChild(telRow);
        form.appendChild(telField);

        var checks = document.createElement("div");
        checks.className = "llamante__checks";

        function crearCheck(id, texto, clave, repintar) {
            var lbl = document.createElement("label");
            lbl.className = "check llamante__check";
            var inp = document.createElement("input");
            inp.className = "check__input";
            inp.type = "checkbox";
            inp.id = id;
            inp.checked = Boolean(datosLlamante[clave]);
            inp.addEventListener("change", function () {
                datosLlamante[clave] = inp.checked;
                if (repintar) pintarLlamante(raiz);
            });
            var sp = document.createElement("span");
            sp.className = "check__label";
            sp.textContent = texto;
            lbl.appendChild(inp);
            lbl.appendChild(sp);
            return lbl;
        }

        checks.appendChild(crearCheck("llam-victima", "¿Es víctima?", "esVictima", false));
        checks.appendChild(crearCheck("llam-ocultar", "Ocultar datos del llamante", "ocultarDatos", true));
        form.appendChild(checks);

        raiz.replaceChildren(head, form);
    }

    /* —— Notas del incidente (HU05) —— */

    var notasLista = [
        { tipo: "notas", autor: "Operador 911", fecha: "11 de mar 2024 / 12:34:00 hrs", texto: "Actualización de dirección (Calle 2 . Col. Centro , Guanajuato , Guanajuato)" },
        { tipo: "notas", autor: "Operador 911", fecha: "11 de mar 2024 / 12:34:00 hrs", texto: "2. Actualización de incidente a “asfixia”" },
        { tipo: "notas", autor: "Operador 911", fecha: "11 de mar 2024 / 12:34:00 hrs", texto: "3. Selección de corporaciones sugeridas (911, policía, escudo)" },
        { tipo: "notas", autor: "Operador 911", fecha: "11 de mar 2024 / 12:34:00 hrs", texto: "4. Se solicita apoyo de ambulancia en el lugar." },
        { tipo: "bitacora", autor: "Sistema", fecha: "11 de mar 2024 / 12:32:10 hrs", texto: "Folio creado desde llamada entrante 55 2891 8868." },
        { tipo: "ubicacion", autor: "GeoIT", fecha: "11 de mar 2024 / 12:33:05 hrs", texto: "Coordenadas validadas: 20.0979359, -98.7600227." }
    ];
    var tabNotasActiva = "notas";
    var filtroNotas = "";
    var enterEnviaNota = true;

    function pintarNotas(raiz) {
        if (!raiz) return;

        var head = document.createElement("div");
        head.className = "notas__head";
        var h3 = document.createElement("h3");
        h3.className = "notas__titulo";
        h3.textContent = "Escribe una nota:";
        var btnVentana = document.createElement("button");
        btnVentana.type = "button";
        btnVentana.className = "icon-btn icon-btn--ghost";
        btnVentana.setAttribute("aria-label", "Abrir notas en ventana independiente");
        btnVentana.title = "Abrir notas en ventana independiente";
        btnVentana.innerHTML = '<i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i>';
        btnVentana.addEventListener("click", function () {
            SaimonDS.toast({ intent: "info", title: "Notas abiertas en ventana independiente", duration: 2500 });
        });
        head.appendChild(h3);
        head.appendChild(btnVentana);

        var busWrap = document.createElement("div");
        busWrap.className = "notas__buscador";
        var busInput = document.createElement("input");
        busInput.type = "search";
        busInput.className = "input notas__buscar-input";
        busInput.placeholder = "Busca una opción...";
        busInput.value = filtroNotas;
        busInput.setAttribute("aria-label", "Buscar en notas");
        busInput.addEventListener("input", function () {
            filtroNotas = busInput.value;
            pintarNotas(raiz);
            var nuevo = raiz.querySelector(".notas__buscar-input");
            if (nuevo) {
                nuevo.focus();
                nuevo.setSelectionRange(nuevo.value.length, nuevo.value.length);
            }
        });
        var busIcono = document.createElement("i");
        busIcono.className = "fas fa-magnifying-glass notas__buscar-icono";
        busIcono.setAttribute("aria-hidden", "true");
        busWrap.appendChild(busInput);
        busWrap.appendChild(busIcono);

        var tabs = document.createElement("div");
        tabs.className = "notas__tabs";
        tabs.setAttribute("role", "tablist");
        tabs.setAttribute("aria-label", "Tipo de registro");
        [
            { id: "notas", label: "Notas", icono: "fa-note-sticky" },
            { id: "bitacora", label: "Bitácora", icono: "fa-user" },
            { id: "ubicacion", label: "Ubicación", icono: "fa-location-dot" }
        ].forEach(function (t) {
            var b = document.createElement("button");
            b.type = "button";
            b.className = "notas__tab";
            b.setAttribute("role", "tab");
            b.setAttribute("aria-selected", tabNotasActiva === t.id ? "true" : "false");
            b.setAttribute("aria-label", t.label);
            b.title = t.label;
            b.innerHTML = '<i class="fas ' + t.icono + '" aria-hidden="true"></i>';
            b.addEventListener("click", function () {
                tabNotasActiva = t.id;
                pintarNotas(raiz);
            });
            tabs.appendChild(b);
        });

        var q = filtroNotas.trim().toLowerCase();
        var visibles = notasLista.filter(function (n) {
            if (n.tipo !== tabNotasActiva) return false;
            if (!q) return true;
            return n.texto.toLowerCase().indexOf(q) !== -1 || n.autor.toLowerCase().indexOf(q) !== -1;
        });

        var ul = document.createElement("ul");
        ul.className = "notas__lista";
        if (!visibles.length) {
            var vac = document.createElement("li");
            vac.className = "involucrados__vacio";
            vac.textContent = "Sin registros para mostrar.";
            ul.appendChild(vac);
        } else {
            visibles.forEach(function (n) {
                var li = document.createElement("li");
                li.className = "notas__item";
                var h = document.createElement("div");
                h.className = "notas__item-head";
                var a = document.createElement("span");
                a.className = "notas__autor";
                a.textContent = n.autor;
                var f = document.createElement("span");
                f.className = "notas__fecha";
                f.textContent = n.fecha;
                h.appendChild(a);
                h.appendChild(f);
                var p = document.createElement("p");
                p.className = "notas__texto";
                p.textContent = n.texto;
                li.appendChild(h);
                li.appendChild(p);
                ul.appendChild(li);
            });
        }

        var pie = document.createElement("div");
        pie.className = "notas__pie";

        var composer = document.createElement("div");
        composer.className = "notas__composer";
        var campo = document.createElement("div");
        campo.className = "notas__composer-campo";
        var area = document.createElement("textarea");
        area.className = "notas__textarea";
        area.maxLength = 4000;
        area.rows = 2;
        area.placeholder = "Escribe una nota y presiona Enter para enviar";
        area.setAttribute("aria-label", "Escribe una nota");
        var cuenta = document.createElement("span");
        cuenta.className = "notas__cuenta";
        cuenta.textContent = "0/4000";
        area.addEventListener("input", function () {
            cuenta.textContent = area.value.length + "/4000";
        });

        function enviarNota() {
            var txt = area.value.trim();
            if (!txt) {
                avisar("Escribe una nota antes de registrarla");
                area.focus();
                return;
            }
            var ahora = new Date();
            var hora = String(ahora.getHours()).padStart(2, "0") + ":" + String(ahora.getMinutes()).padStart(2, "0") + ":" + String(ahora.getSeconds()).padStart(2, "0");
            notasLista.push({
                tipo: tabNotasActiva,
                autor: "Operador 911",
                fecha: "09 de dic 2026 / " + hora + " hrs",
                texto: txt
            });
            pintarNotas(raiz);
            var nuevaArea = raiz.querySelector(".notas__textarea");
            if (nuevaArea) nuevaArea.focus();
        }

        area.addEventListener("keydown", function (evento) {
            if (enterEnviaNota && evento.key === "Enter" && !evento.shiftKey) {
                evento.preventDefault();
                enviarNota();
            }
        });

        campo.appendChild(area);
        campo.appendChild(cuenta);

        var btnEnviar = document.createElement("button");
        btnEnviar.type = "button";
        btnEnviar.className = "btn btn--primary notas__enviar";
        btnEnviar.setAttribute("aria-label", "Enviar nota");
        btnEnviar.title = "Enviar nota";
        btnEnviar.innerHTML = '<i class="fas fa-paper-plane" aria-hidden="true"></i>';
        btnEnviar.addEventListener("click", enviarNota);

        composer.appendChild(campo);
        composer.appendChild(btnEnviar);

        var chkLbl = document.createElement("label");
        chkLbl.className = "check";
        var chkInp = document.createElement("input");
        chkInp.type = "checkbox";
        chkInp.className = "check__input";
        chkInp.checked = enterEnviaNota;
        chkInp.addEventListener("change", function () {
            enterEnviaNota = chkInp.checked;
        });
        var chkSp = document.createElement("span");
        chkSp.className = "check__label";
        chkSp.textContent = "Presiona Enter para enviar";
        chkLbl.appendChild(chkInp);
        chkLbl.appendChild(chkSp);

        pie.appendChild(composer);
        pie.appendChild(chkLbl);

        raiz.replaceChildren(head, busWrap, tabs, ul, pie);
    }

    /* —— Líneas de acción (HU06) —— */

    var LINEAS_ACCION = {
        videovigilancia: [
            "Seguimiento con cámaras PMI.",
            "Cerco virtual activado.",
            "Resguardo de videograbación."
        ],
        operador: [
            "Videollamada Carbyne.",
            "Atención de protocolos prehospitalarios.",
            "Llamada de seguimiento.",
            "Atención de botón de emergencia PMI.",
            "Atención Medidas cautelares.",
            "Atención por App No Más Violencia.",
            "Se utilizaron sistemas de georreferencia:"
        ],
        despacho: [
            "Despacho de unidad más cercana.",
            "Coordinación interinstitucional.",
            "Apoyo de unidad médica en sitio."
        ]
    };
    var tabLineasActiva = "operador";
    var lineasMarcadas = {};

    function pintarLineasAccion(raiz) {
        if (!raiz) return;

        var titulo = document.createElement("h3");
        titulo.className = "llamante__titulo";
        titulo.textContent = "Líneas de acción";

        var tabs = document.createElement("div");
        tabs.className = "lineas__tabs";
        tabs.setAttribute("role", "tablist");
        tabs.setAttribute("aria-label", "Área de líneas de acción");

        [
            { id: "videovigilancia", label: "Videovigilancia" },
            { id: "operador", label: "Operador" },
            { id: "despacho", label: "Despacho" }
        ].forEach(function (t) {
            var b = document.createElement("button");
            b.type = "button";
            b.className = "lineas__tab";
            b.setAttribute("role", "tab");
            b.setAttribute("aria-selected", tabLineasActiva === t.id ? "true" : "false");
            b.textContent = t.label;
            b.addEventListener("click", function () {
                tabLineasActiva = t.id;
                pintarLineasAccion(raiz);
            });
            tabs.appendChild(b);
        });

        var ul = document.createElement("ul");
        ul.className = "lineas__lista";
        (LINEAS_ACCION[tabLineasActiva] || []).forEach(function (texto, idx) {
            var clave = tabLineasActiva + "-" + idx;
            var li = document.createElement("li");
            li.className = "lineas__item";
            var lbl = document.createElement("label");
            lbl.className = "check lineas__check";
            var inp = document.createElement("input");
            inp.type = "checkbox";
            inp.className = "check__input";
            inp.checked = Boolean(lineasMarcadas[clave]);
            inp.addEventListener("change", function () {
                lineasMarcadas[clave] = inp.checked;
            });
            var sp = document.createElement("span");
            sp.className = "check__label";
            sp.textContent = texto;
            lbl.appendChild(inp);
            lbl.appendChild(sp);
            li.appendChild(lbl);
            ul.appendChild(li);
        });

        var btnGuardar = document.createElement("button");
        btnGuardar.type = "button";
        btnGuardar.className = "btn btn--primary btn--block";
        btnGuardar.textContent = "Guardar";
        btnGuardar.addEventListener("click", function () {
            avisar("Líneas de acción guardadas");
        });

        raiz.replaceChildren(titulo, tabs, ul, btnGuardar);
    }

    /* —— Resultados (HU06) —— */

    var resultadosEstado = [
        { id: "detenidos", label: "Detenidos", conCantidad: true, marcado: true, cantidad: "2" },
        { id: "aseguramientos", label: "Aseguramientos", conCantidad: true, marcado: false, cantidad: "" },
        { id: "lesionados", label: "Lesionados/Heridos", conCantidad: true, marcado: true, cantidad: "1" },
        { id: "fallecidos", label: "Fallecidos", conCantidad: true, marcado: false, cantidad: "" },
        { id: "exito", label: "Caso de éxito", conCantidad: true, marcado: false, cantidad: "" },
        { id: "llegada", label: "Llegada de las unidades al lugar reportado", conCantidad: true, marcado: false, cantidad: "" },
        { id: "localizacion", label: "Localización de personas reportada como no localizada", conCantidad: true, marcado: false, cantidad: "" },
        { id: "prevencion", label: "Prevención de incidencia delictiva", conCantidad: false, marcado: false, cantidad: "" }
    ];

    function pintarResultados(raiz) {
        if (!raiz) return;

        var titulo = document.createElement("h3");
        titulo.className = "llamante__titulo";
        titulo.textContent = "Resultados";

        var cols = document.createElement("div");
        cols.className = "resultados__cols";
        cols.innerHTML = "<span>RESULTADOS</span><span>CANTIDAD</span>";

        var totalInput = document.createElement("input");
        totalInput.type = "text";
        totalInput.className = "input";
        totalInput.readOnly = true;
        totalInput.setAttribute("aria-label", "Total de involucrados");

        function recalcularTotal() {
            var suma = resultadosEstado.reduce(function (acc, item) {
                if (!item.conCantidad || !item.marcado) return acc;
                var n = parseInt(item.cantidad, 10);
                return acc + (isNaN(n) ? 0 : n);
            }, 0);
            totalInput.value = String(suma);
        }

        var ul = document.createElement("ul");
        ul.className = "resultados__lista";

        resultadosEstado.forEach(function (item) {
            var li = document.createElement("li");
            li.className = "resultados__fila" + (item.conCantidad ? "" : " resultados__fila--sin-cantidad");

            var lbl = document.createElement("label");
            lbl.className = "check";
            var chk = document.createElement("input");
            chk.type = "checkbox";
            chk.className = "check__input";
            chk.checked = item.marcado;
            var sp = document.createElement("span");
            sp.className = "check__label";
            sp.textContent = item.label;
            lbl.appendChild(chk);
            lbl.appendChild(sp);
            li.appendChild(lbl);

            var cantInput = null;
            if (item.conCantidad) {
                cantInput = document.createElement("input");
                cantInput.type = "number";
                cantInput.min = "0";
                cantInput.className = "input";
                cantInput.placeholder = "Ingrese la cantidad";
                cantInput.value = item.cantidad;
                cantInput.setAttribute("aria-label", "Cantidad de " + item.label);
                cantInput.addEventListener("input", function () {
                    item.cantidad = cantInput.value;
                    if (cantInput.value && !item.marcado) {
                        item.marcado = true;
                        chk.checked = true;
                    }
                    recalcularTotal();
                });
                li.appendChild(cantInput);
            }

            chk.addEventListener("change", function () {
                item.marcado = chk.checked;
                recalcularTotal();
            });

            ul.appendChild(li);
        });

        var totalBox = document.createElement("div");
        totalBox.className = "resultados__total";
        var totalLbl = document.createElement("span");
        totalLbl.className = "resultados__total-label";
        totalLbl.textContent = "Total de involucrados";
        totalBox.appendChild(totalLbl);
        totalBox.appendChild(totalInput);

        var btnGuardar = document.createElement("button");
        btnGuardar.type = "button";
        btnGuardar.className = "btn btn--primary btn--block";
        btnGuardar.textContent = "Guardar";
        btnGuardar.addEventListener("click", function () {
            avisar("Resultados guardados (Total: " + totalInput.value + ")");
        });

        recalcularTotal();
        raiz.replaceChildren(titulo, cols, ul, totalBox, btnGuardar);
    }

    function iniciarNavegacionRail() {
        var btnCaptura = document.getElementById("rail-captura");
        var btnLlamante = document.getElementById("rail-llamante");
        var btnNotas = document.getElementById("rail-notas");
        var btnInvolucrados = document.getElementById("rail-involucrados");
        var btnResultados = document.getElementById("rail-resultados");
        var btnLineas = document.getElementById("rail-lineas");
        var btnAnalisis = document.getElementById("rail-analisis");
        var formCaptura = document.getElementById("captura-form");
        var panelLlamante = document.getElementById("captura-llamante");
        var panelNotas = document.getElementById("captura-notas");
        var panelInvolucrados = document.getElementById("captura-involucrados");
        var panelResultados = document.getElementById("captura-resultados");
        var panelLineas = document.getElementById("captura-lineas");
        var panelAnalisis = document.getElementById("captura-analisis");
        if (!btnCaptura || !btnInvolucrados || !formCaptura || !panelInvolucrados) return;

        actualizarBadgeRailInvolucrados();

        function mostrar(vista) {
            formCaptura.hidden = vista !== "captura";
            if (panelLlamante) panelLlamante.hidden = vista !== "llamante";
            if (panelNotas) panelNotas.hidden = vista !== "notas";
            panelInvolucrados.hidden = vista !== "involucrados";
            if (panelResultados) panelResultados.hidden = vista !== "resultados";
            if (panelLineas) panelLineas.hidden = vista !== "lineas";
            if (panelAnalisis) panelAnalisis.hidden = vista !== "analisis";

            btnCaptura.setAttribute("aria-current", vista === "captura" ? "true" : "false");
            if (btnLlamante) btnLlamante.setAttribute("aria-current", vista === "llamante" ? "true" : "false");
            if (btnNotas) btnNotas.setAttribute("aria-current", vista === "notas" ? "true" : "false");
            btnInvolucrados.setAttribute("aria-current", vista === "involucrados" ? "true" : "false");
            if (btnResultados) btnResultados.setAttribute("aria-current", vista === "resultados" ? "true" : "false");
            if (btnLineas) btnLineas.setAttribute("aria-current", vista === "lineas" ? "true" : "false");
            if (btnAnalisis) btnAnalisis.setAttribute("aria-current", vista === "analisis" ? "true" : "false");

            if (vista === "llamante" && panelLlamante) pintarLlamante(panelLlamante);
            if (vista === "notas" && panelNotas) pintarNotas(panelNotas);
            if (vista === "involucrados") pintarInvolucrados(panelInvolucrados);
            if (vista === "resultados" && panelResultados) pintarResultados(panelResultados);
            if (vista === "lineas" && panelLineas) pintarLineasAccion(panelLineas);
        }

        btnCaptura.addEventListener("click", function () { mostrar("captura"); });
        if (btnLlamante) btnLlamante.addEventListener("click", function () { mostrar("llamante"); });
        if (btnNotas) btnNotas.addEventListener("click", function () { mostrar("notas"); });
        btnInvolucrados.addEventListener("click", function () { mostrar("involucrados"); });
        if (btnResultados) btnResultados.addEventListener("click", function () { mostrar("resultados"); });
        if (btnLineas) btnLineas.addEventListener("click", function () { mostrar("lineas"); });
        if (btnAnalisis) btnAnalisis.addEventListener("click", function () { mostrar("analisis"); });
    }

    /* —— Pestaña Buscar (GeoIT) —— */

    var CALLES_GEOIT = [
        { calle: "20 DE NOVIEMBRE DE 1910", colonia: "VENTA PRIETA" },
        { calle: "ACCESO HOSPITAL", colonia: "VENTA PRIETA" },
        { calle: "ACCESO INSTITUTO HIDALGUENSE DE EDUCACION", colonia: "VENTA PRIETA" },
        { calle: "ACCESO CFFIM", colonia: "VENTA PRIETA" },
        { calle: "ACCESO ESTACIONAMIENTO", colonia: "VENTA PRIETA" },
        { calle: "ACCESO ESTACIONAMIENTO EXPLANADA BICENTENARIO", colonia: "VENTA PRIETA" },
        { calle: "ACCESO PRIVADO ITSM", colonia: "VENTA PRIETA" },
        { calle: "ACCESO PRIVADO PLAZA DEL VALLE", colonia: "VENTA PRIETA" }
    ];
    var TOTAL_REGISTROS_GEOIT = 99;

    function iniciarBuscarGeoIT() {
        var tbody = document.getElementById("buscar-resultados");
        var filtroInput = document.getElementById("buscar-filtro");
        var cuentaEl = document.getElementById("buscar-filtro-cuenta");
        var calleInput = document.getElementById("buscar-calle");
        var coloniaSelect = document.getElementById("buscar-colonia");
        var esquinaInput = document.getElementById("buscar-esquina");
        var poiInput = document.getElementById("buscar-poi");
        var libreInput = document.getElementById("buscar-libre");
        var editarCoords = document.getElementById("buscar-editar-coords");
        var latInput = document.getElementById("buscar-lat");
        var lngInput = document.getElementById("buscar-lng");
        var btnCopiar = document.getElementById("buscar-copiar-coords");
        var btnRecargar = document.getElementById("buscar-recargar");
        var btnVentana = document.getElementById("buscar-mapa-ventana");
        var btnLimpiar = document.getElementById("buscar-limpiar");
        var btnGuardar = document.getElementById("buscar-guardar");
        if (!tbody) return;

        var seleccionada = -1;

        function dispararInput(el) {
            if (!el) return;
            el.dispatchEvent(new Event("input", { bubbles: true }));
        }

        function pintarTabla() {
            var q = (filtroInput ? filtroInput.value : "").trim().toLowerCase();
            var filtradas = CALLES_GEOIT.filter(function (item) {
                if (!q) return true;
                return item.calle.toLowerCase().indexOf(q) !== -1 || item.colonia.toLowerCase().indexOf(q) !== -1;
            });

            if (cuentaEl) {
                cuentaEl.textContent = "Registros filtrados " + filtradas.length + "/" + TOTAL_REGISTROS_GEOIT;
            }

            var frag = document.createDocumentFragment();
            if (!filtradas.length) {
                var trVacio = document.createElement("tr");
                var tdVacio = document.createElement("td");
                tdVacio.colSpan = 2;
                tdVacio.textContent = "Sin coincidencias para el filtro.";
                trVacio.appendChild(tdVacio);
                frag.appendChild(trVacio);
            } else {
                filtradas.forEach(function (item, idx) {
                    var tr = document.createElement("tr");
                    if (idx === seleccionada) tr.classList.add("is-selected");
                    var tdCalle = document.createElement("td");
                    tdCalle.textContent = item.calle;
                    var tdCol = document.createElement("td");
                    tdCol.textContent = item.colonia;
                    tr.appendChild(tdCalle);
                    tr.appendChild(tdCol);
                    tr.addEventListener("click", function () {
                        seleccionada = idx;
                        if (calleInput) {
                            calleInput.value = item.calle;
                            dispararInput(calleInput);
                        }
                        if (coloniaSelect) coloniaSelect.value = item.colonia;
                        pintarTabla();
                        SaimonDS.toast({ intent: "info", title: "Dirección seleccionada: " + item.calle, duration: 2500 });
                    });
                    frag.appendChild(tr);
                });
            }
            tbody.replaceChildren(frag);
        }

        if (filtroInput) {
            filtroInput.addEventListener("input", function () {
                seleccionada = -1;
                pintarTabla();
            });
        }

        if (editarCoords && latInput && lngInput) {
            editarCoords.addEventListener("change", function () {
                var editable = editarCoords.checked;
                latInput.readOnly = !editable;
                lngInput.readOnly = !editable;
                if (editable) latInput.focus();
            });
        }

        if (btnCopiar && latInput && lngInput) {
            btnCopiar.addEventListener("click", function () {
                var texto = latInput.value.trim() + ", " + lngInput.value.trim();
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(texto).catch(function () {});
                }
                SaimonDS.toast({ intent: "success", title: "Coordenadas copiadas: " + texto, duration: 2500 });
            });
        }

        if (btnRecargar) {
            btnRecargar.addEventListener("click", function () {
                if (filtroInput) filtroInput.value = "";
                seleccionada = -1;
                pintarTabla();
                SaimonDS.toast({ intent: "info", title: "Resultados GeoIT actualizados", duration: 2000 });
            });
        }

        if (btnVentana) {
            btnVentana.addEventListener("click", function () {
                SaimonDS.toast({ intent: "info", title: "Mapa abierto en ventana independiente", duration: 2500 });
            });
        }

        if (btnLimpiar) {
            btnLimpiar.addEventListener("click", function () {
                [calleInput, esquinaInput, poiInput, libreInput].forEach(function (el) {
                    if (el) {
                        el.value = "";
                        dispararInput(el);
                    }
                });
                if (filtroInput) filtroInput.value = "";
                seleccionada = -1;
                pintarTabla();
                SaimonDS.toast({ intent: "info", title: "Campos de búsqueda limpiados", duration: 2000 });
            });
        }

        if (btnGuardar) {
            btnGuardar.addEventListener("click", function () {
                var calleDir = document.getElementById("captura-calle");
                if (calleDir && calleInput && calleInput.value.trim()) {
                    calleDir.value = calleInput.value.trim();
                    dispararInput(calleDir);
                }
                SaimonDS.toast({ intent: "success", title: "Dirección guardada desde GeoIT", duration: 3000 });
            });
        }

        pintarTabla();
    }

    /* —— Selector jerárquico de Tipificar incidente (ejemplo 101 Accidentes) —— */

    var CATALOGO_TIPIFICACION = [
        {
            id: "101",
            grupo: "Médico",
            subtitulo: "101 Accidentes",
            tema: "medico",
            icono: "fa-briefcase-medical",
            incidentes: [
                "10101 - Accidente acuático con lesionados",
                "10102 - Accidente de aeronave con lesionados",
                "10103 - Accidente de motocicleta con lesionados",
                "10104 - Accidente de vehículo automotor con lesionados",
                "10105 - Accidente ferroviario con lesionados",
                "10108 - Accidente múltiple con fallecido",
                "10109 - Accidente de vehículo de pasajeros con lesionados",
                "10110 - Accidente de vehículo de pasajeros con fallecido",
                "10111 - Accidente de motocicleta con fallecido",
                "10113 - Accidente de aeronave con fallecido",
                "10114 - Accidente de embarcaciones con lesionados",
                "10115 - Accidente de embarcaciones con fallecido",
                "10116 - Atropellamiento",
                "10117 - Accidente acuático con fallecido",
                "10118 - Accidentes con materiales peligrosos"
            ]
        },
        { id: "102", grupo: "Médico", subtitulo: "102 Traumáticos", tema: "medico", icono: "fa-briefcase-medical", incidentes: [] },
        { id: "103", grupo: "Médico", subtitulo: "103 Clínicos", tema: "medico", icono: "fa-briefcase-medical", incidentes: [] },
        { id: "201", grupo: "Protección civil", subtitulo: "201 Auxilio", tema: "proteccion", icono: "fa-shield-halved", incidentes: [] },
        { id: "202", grupo: "Protección civil", subtitulo: "202 Medio Ambiente", tema: "proteccion", icono: "fa-shield-halved", incidentes: [] },
        { id: "203", grupo: "Protección civil", subtitulo: "203 Incendio", tema: "proteccion", icono: "fa-shield-halved", incidentes: [] },
        { id: "204", grupo: "Protección civil", subtitulo: "204 Rescate", tema: "proteccion", icono: "fa-shield-halved", incidentes: [] },
        { id: "302", grupo: "Seguridad", subtitulo: "302 Actos relacionados con armas", tema: "seguridad", icono: "fa-user-shield", incidentes: [] },
        { id: "303", grupo: "Seguridad", subtitulo: "303 Actos relacionados con violencia", tema: "seguridad", icono: "fa-user-shield", incidentes: [] },
        { id: "304", grupo: "Seguridad", subtitulo: "304 Actos relacionados con patrimonio", tema: "seguridad", icono: "fa-user-shield", incidentes: [] }
    ];

    function iniciarTipificacion() {
        var trigger = document.getElementById("captura-tipificacion");
        var valorEl = document.getElementById("tipificacion-valor");
        var iconoSelEl = document.getElementById("tipificacion-icono-sel");
        var btnLimpiar = document.getElementById("tipificacion-limpiar");
        var resumenIncEl = document.getElementById("captura-incidente-resumen");
        var tipoIncEl = document.getElementById("captura-tipo-incidente");
        var prioridadEl = document.getElementById("captura-prioridad");
        var panel = document.getElementById("tipificacion-panel");
        var buscarInput = document.getElementById("tipificacion-buscar");
        var listaEl = document.getElementById("tipificacion-lista");
        if (!trigger || !panel || !listaEl) return;

        var abiertaCat = null;
        var valorSeleccionado = "";

        var ESTILOS_PRIORIDAD = {
            alta: { clase: "status--danger", texto: "Alta" },
            media: { clase: "status--warning", texto: "Media" },
            baja: { clase: "status--success", texto: "Baja" }
        };

        function actualizarEncabezado(inc, prioridad) {
            if (!resumenIncEl) return;
            if (!inc) {
                resumenIncEl.hidden = true;
                if (tipoIncEl) tipoIncEl.textContent = "";
                return;
            }
            var conf = ESTILOS_PRIORIDAD[prioridad] || ESTILOS_PRIORIDAD.alta;
            if (tipoIncEl) tipoIncEl.textContent = inc;
            if (prioridadEl) {
                prioridadEl.className = "status " + conf.clase;
                prioridadEl.textContent = conf.texto;
            }
            resumenIncEl.hidden = false;
        }

        function seleccionar(cat, inc) {
            valorSeleccionado = inc;
            valorEl.textContent = inc;
            trigger.classList.add("is-selected");
            if (iconoSelEl) {
                iconoSelEl.innerHTML = '<i class="fas ' + cat.icono + '" aria-hidden="true"></i>';
                iconoSelEl.hidden = false;
            }
            if (btnLimpiar) btnLimpiar.hidden = false;
            actualizarEncabezado(inc, "alta");
            abrir(false);
            trigger.focus();
            SaimonDS.toast({ intent: "success", title: "Incidente tipificado: " + inc, duration: 2500 });
        }

        function limpiarSeleccion() {
            valorSeleccionado = "";
            valorEl.textContent = "Seleccione una opción...";
            trigger.classList.remove("is-selected");
            if (iconoSelEl) iconoSelEl.hidden = true;
            if (btnLimpiar) btnLimpiar.hidden = true;
            actualizarEncabezado("", null);
            pintar();
        }

        function abrir(estado) {
            panel.hidden = !estado;
            trigger.setAttribute("aria-expanded", estado ? "true" : "false");
            if (estado) {
                pintar();
                if (buscarInput) buscarInput.focus();
            }
        }

        function pintar() {
            var q = (buscarInput ? buscarInput.value : "").trim().toLowerCase();
            var frag = document.createDocumentFragment();
            var totalVisibles = 0;

            CATALOGO_TIPIFICACION.forEach(function (cat) {
                var coincideCat = !q ||
                    cat.grupo.toLowerCase().indexOf(q) !== -1 ||
                    cat.subtitulo.toLowerCase().indexOf(q) !== -1;
                var incidentesFiltrados = cat.incidentes.filter(function (inc) {
                    return !q || inc.toLowerCase().indexOf(q) !== -1;
                });

                if (q && !coincideCat && !incidentesFiltrados.length) return;
                // Cuando una categoría está abierta sin búsqueda, enfoca esa categoría (igual al video)
                if (!q && abiertaCat && abiertaCat !== cat.id) return;
                totalVisibles += 1;

                var expandida = q ? incidentesFiltrados.length > 0 : abiertaCat === cat.id;

                var bloque = document.createElement("div");
                bloque.className = "tipificacion__cat";

                var btn = document.createElement("button");
                btn.type = "button";
                btn.className = "tipificacion__cat-btn tipificacion__cat-btn--" + cat.tema;
                btn.setAttribute("aria-expanded", expandida ? "true" : "false");

                var izq = document.createElement("span");
                izq.className = "tipificacion__cat-izq";
                izq.innerHTML = '<span class="tipificacion__cat-icono" aria-hidden="true"><i class="fas ' + cat.icono + '"></i></span><span>' + cat.grupo + "</span>";

                var der = document.createElement("span");
                der.className = "tipificacion__cat-der";
                der.innerHTML = '<span class="tipificacion__cat-sub">' + cat.subtitulo + '</span><i class="fas ' + (expandida ? "fa-chevron-up" : "fa-chevron-down") + '" aria-hidden="true"></i>';

                btn.appendChild(izq);
                btn.appendChild(der);
                btn.addEventListener("click", function () {
                    abiertaCat = abiertaCat === cat.id ? null : cat.id;
                    pintar();
                });
                bloque.appendChild(btn);

                if (expandida) {
                    var ul = document.createElement("ul");
                    ul.className = "tipificacion__sublista";
                    var mostrar = q ? incidentesFiltrados : cat.incidentes;
                    if (!mostrar.length) {
                        var liVacio = document.createElement("li");
                        liVacio.className = "tipificacion__vacio";
                        liVacio.textContent = "Catálogo de ejemplo disponible en 101 Accidentes.";
                        ul.appendChild(liVacio);
                    } else {
                        mostrar.forEach(function (inc) {
                            var li = document.createElement("li");
                            var itemBtn = document.createElement("button");
                            itemBtn.type = "button";
                            itemBtn.className = "tipificacion__item-btn" + (valorSeleccionado === inc ? " is-selected" : "");
                            itemBtn.textContent = inc;
                            itemBtn.addEventListener("click", function () {
                                seleccionar(cat, inc);
                            });
                            li.appendChild(itemBtn);
                            ul.appendChild(li);
                        });
                    }
                    bloque.appendChild(ul);
                }

                frag.appendChild(bloque);
            });

            if (!totalVisibles) {
                var vacio = document.createElement("p");
                vacio.className = "tipificacion__vacio";
                vacio.textContent = "Sin coincidencias en el catálogo.";
                frag.appendChild(vacio);
            }

            listaEl.replaceChildren(frag);
        }

        trigger.addEventListener("click", function () {
            abrir(panel.hidden);
        });

        if (btnLimpiar) {
            btnLimpiar.addEventListener("click", function () {
                limpiarSeleccion();
                trigger.focus();
            });
        }

        if (buscarInput) {
            buscarInput.addEventListener("input", pintar);
        }

        panel.addEventListener("keydown", function (evento) {
            if (evento.key === "Escape") {
                abrir(false);
                trigger.focus();
            }
        });

        document.addEventListener("pointerdown", function (evento) {
            var raiz = document.getElementById("tipificacion-control");
            if (!panel.hidden && raiz && !raiz.contains(evento.target)) {
                abrir(false);
            }
        });

        pintar();
    }

    function iniciar() {
        contenedor = document.getElementById("captura-secciones");
        cuerpo = document.querySelector("#panel-captura .capture__scroll") || document.querySelector("#panel-captura .capture__body");
        anuncio = document.getElementById("captura-anuncio-orden");

        aplicarOrden(leerOrdenGuardado());
        contenedor.addEventListener("pointerdown", alPresionar);
        contenedor.addEventListener("keydown", alTeclear);

        var cerrarMenu = iniciarMenu(
            document.getElementById("captura-menu-btn"),
            document.getElementById("captura-menu")
        );
        document.getElementById("captura-restablecer-orden").addEventListener("click", function () {
            restablecerOrden();
            if (cerrarMenu) cerrarMenu();
        });
        iniciarNavegacionRail();
        iniciarBuscarGeoIT();
        iniciarTipificacion();
        iniciarAnalisisIA();
    }

    /* —— Sección Análisis de llamada (IA · 7d punto 4) —— */

    var tabAnalisis = "resumen";
    var copiarResumenADescripcion = false;
    var pintarAnalisisGlobal = null;

    function iniciarAnalisisIA() {
        var raiz = document.getElementById("captura-analisis");
        if (!raiz || !F7.ia) return;

        function sincronizarDescripcion(resumen) {
            if (!copiarResumenADescripcion || !resumen) return;
            var desc = document.getElementById("captura-descripcion");
            if (desc) {
                desc.value = resumen;
                desc.dispatchEvent(new Event("input", { bubbles: true }));
            }
        }

        function pintarAnalisisEn(destino, est) {
            if (!destino || !est) return;
            var wrap = document.createElement("div");
            wrap.className = "ia-analisis";

            var tabs = document.createElement("div");
            tabs.className = "tabs tabs--fill";
            var tabList = document.createElement("div");
            tabList.className = "tabs__list";
            tabList.setAttribute("role", "tablist");
            tabList.setAttribute("aria-label", "Pestañas de Análisis de llamada");

            [
                { id: "resumen", label: "Resumen" },
                { id: "involucrados", label: "Involucrados (" + est.involucrados.length + ")" },
                { id: "transcripcion", label: "Transcripción" }
            ].forEach(function (t) {
                var b = document.createElement("button");
                b.type = "button";
                b.className = "tabs__tab";
                b.setAttribute("role", "tab");
                b.setAttribute("aria-selected", tabAnalisis === t.id ? "true" : "false");
                b.textContent = t.label;
                b.addEventListener("click", function () {
                    tabAnalisis = t.id;
                    pintarAnalisis(F7.ia.obtenerEstado());
                });
                tabList.appendChild(b);
            });
            tabs.appendChild(tabList);
            wrap.appendChild(tabs);

            if (tabAnalisis === "resumen") {
                var bRes = document.createElement("div");
                bRes.className = "ia-analisis__bloque";
                var lRes = document.createElement("p");
                lRes.className = "ia-analisis__etiqueta";
                lRes.textContent = "Resumen de llamada";
                var pRes = document.createElement("p");
                pRes.className = "ia-analisis__resumen";
                pRes.textContent = est.resumen || "Analizando audio de la llamada…";
                bRes.appendChild(lRes);
                bRes.appendChild(pRes);

                var swLbl = document.createElement("label");
                swLbl.className = "switch";
                var swInp = document.createElement("input");
                swInp.type = "checkbox";
                swInp.className = "switch__input";
                swInp.id = "ia-switch-descripcion";
                swInp.checked = copiarResumenADescripcion;
                swInp.addEventListener("change", function () {
                    copiarResumenADescripcion = swInp.checked;
                    if (copiarResumenADescripcion && est.resumen) {
                        sincronizarDescripcion(est.resumen);
                        avisar("Resumen copiado a Descripción del incidente");
                    }
                });
                var swTr = document.createElement("span");
                swTr.className = "switch__track";
                swTr.setAttribute("aria-hidden", "true");
                var swTxt = document.createElement("span");
                swTxt.textContent = "Agregar a descripción del incidente";
                swLbl.appendChild(swInp);
                swLbl.appendChild(swTr);
                swLbl.appendChild(swTxt);
                bRes.appendChild(swLbl);
                wrap.appendChild(bRes);

                if (est.tipificacion) {
                    var bTip = document.createElement("div");
                    bTip.className = "ia-analisis__bloque";
                    var lTip = document.createElement("p");
                    lTip.className = "ia-analisis__etiqueta";
                    lTip.textContent = "Tipificación sugerida";
                    var filaTip = document.createElement("div");
                    filaTip.className = "ia-analisis__fila";
                    var st = document.createElement("span");
                    st.className = "status status--danger";
                    st.textContent = est.tipificacion.prioridad;
                    var corp = document.createElement("span");
                    corp.className = "badge badge--info";
                    corp.textContent = est.tipificacion.corporacion;
                    var tipoTxt = document.createElement("span");
                    tipoTxt.className = "ia-analisis__resumen";
                    tipoTxt.textContent = est.tipificacion.tipo;
                    filaTip.appendChild(st);
                    filaTip.appendChild(corp);
                    filaTip.appendChild(tipoTxt);
                    bTip.appendChild(lTip);
                    bTip.appendChild(filaTip);
                    wrap.appendChild(bTip);
                }

                var puntos = F7.datos.ia && F7.datos.ia.puntosClave ? F7.datos.ia.puntosClave : null;
                if (puntos) {
                    var bPts = document.createElement("div");
                    bPts.className = "ia-analisis__bloque";
                    var lPts = document.createElement("p");
                    lPts.className = "ia-analisis__etiqueta";
                    lPts.textContent = "Puntos clave";
                    var ulPts = document.createElement("ul");
                    ulPts.className = "ia-analisis__puntos";
                    [
                        "Clasificación: " + puntos.clasificacion,
                        "Nivel de ruido: " + puntos.ruido,
                        "Probabilidad de voz: " + puntos.voz
                    ].forEach(function (txt) {
                        var li = document.createElement("li");
                        li.textContent = txt;
                        ulPts.appendChild(li);
                    });
                    bPts.appendChild(lPts);
                    bPts.appendChild(ulPts);
                    wrap.appendChild(bPts);
                }

                if (est.palabrasClave.length) {
                    var bPal = document.createElement("div");
                    bPal.className = "ia-analisis__bloque";
                    var lPal = document.createElement("p");
                    lPal.className = "ia-analisis__etiqueta";
                    lPal.textContent = "Palabras clave";
                    var chips = document.createElement("div");
                    chips.className = "ia-minima__chips";
                    est.palabrasClave.forEach(function (pal) {
                        var ch = document.createElement("span");
                        ch.className = "ia-chip is-cubierto";
                        ch.textContent = pal;
                        chips.appendChild(ch);
                    });
                    bPal.appendChild(lPal);
                    bPal.appendChild(chips);
                    wrap.appendChild(bPal);
                }
            } else {
                var bInv = document.createElement("div");
                bInv.className = "ia-analisis__bloque";
                var lInv = document.createElement("p");
                lInv.className = "ia-analisis__etiqueta";
                lInv.textContent = "Involucrados detectados (" + est.involucrados.length + ")";
                bInv.appendChild(lInv);

                if (!est.involucrados.length) {
                    var vac = document.createElement("p");
                    vac.className = "ia-analisis__resumen";
                    vac.textContent = "Aún no se detectan involucrados en la llamada.";
                    bInv.appendChild(vac);
                } else {
                    var ulInv = document.createElement("ul");
                    ulInv.className = "ia-analisis__inv-lista";
                    est.involucrados.forEach(function (inv) {
                        var li = document.createElement("li");
                        li.className = "ia-analisis__inv-card";
                        var h = document.createElement("div");
                        h.className = "ia-analisis__inv-head";
                        var n = document.createElement("span");
                        n.className = "ia-analisis__inv-nombre";
                        n.textContent = inv.nombre;
                        var tp = document.createElement("span");
                        tp.className = "badge badge--info";
                        tp.textContent = inv.tipo;
                        h.appendChild(n);
                        h.appendChild(tp);
                        var d = document.createElement("p");
                        d.className = "ia-analisis__inv-desc";
                        d.textContent = inv.descripcion;
                        li.appendChild(h);
                        li.appendChild(d);
                        ulInv.appendChild(li);
                    });
                    bInv.appendChild(ulInv);

                    var btnTodos = document.createElement("button");
                    btnTodos.type = "button";
                    btnTodos.className = "btn btn--primary btn--block";
                    btnTodos.textContent = "Agregar todos";
                    btnTodos.addEventListener("click", function () {
                        if (!registrosInvolucrados.personas) registrosInvolucrados.personas = [];
                        var agregados = 0;
                        est.involucrados.forEach(function (inv) {
                            var existe = registrosInvolucrados.personas.some(function (p) { return p.nombre === inv.nombre; });
                            if (!existe) {
                                registrosInvolucrados.personas.push({
                                    tipoImplicado: "Detectado por IA",
                                    nombre: inv.nombre,
                                    paterno: "",
                                    materno: "",
                                    alias: "",
                                    estatura: "",
                                    peso: "",
                                    edad: "",
                                    sexo: "",
                                    nacionalidad: "",
                                    capturo: "IA.Saimon",
                                    fechaCaptura: "09/12/2026",
                                    observaciones: inv.descripcion
                                });
                                agregados += 1;
                            }
                        });
                        actualizarBadgeRailInvolucrados();
                        avisar(agregados ? ("Se agregaron " + agregados + " involucrados desde IA") : "Los involucrados detectados ya estaban agregados");
                    });
                    bInv.appendChild(btnTodos);
                }
                wrap.appendChild(bInv);
            }

            if (tabAnalisis === "transcripcion") {
                var cajaTr = document.createElement("div");
                cajaTr.className = "ia-transcripcion";

                var cabTr = document.createElement("div");
                cabTr.className = "ia-cabecera";

                if (est.estadoLlamante) {
                    var alerta = document.createElement("div");
                    alerta.className = "ia-estado-llamante";
                    alerta.setAttribute("role", "status");
                    var icoAlert = document.createElement("i");
                    icoAlert.className = "fas fa-triangle-exclamation";
                    icoAlert.setAttribute("aria-hidden", "true");
                    alerta.appendChild(icoAlert);
                    var spEst = document.createElement("span");
                    spEst.textContent = est.estadoLlamante;
                    alerta.appendChild(spEst);
                    cabTr.appendChild(alerta);
                }

                var cubiertas = est.cubiertas || [];
                var cats = (F7.datos.ia && F7.datos.ia.categoriasMinimas) || [];
                if (cats.length) {
                    var minima = document.createElement("div");
                    minima.className = "ia-minima";

                    var minHead = document.createElement("div");
                    minHead.className = "ia-minima__head";
                    var minTitulo = document.createElement("span");
                    minTitulo.className = "ia-minima__titulo";
                    var icoMin = document.createElement("i");
                    icoMin.className = "fas fa-wand-magic-sparkles";
                    icoMin.setAttribute("aria-hidden", "true");
                    minTitulo.appendChild(icoMin);
                    minTitulo.appendChild(document.createTextNode(" Información mínima"));

                    var cuenta = document.createElement("span");
                    cuenta.className = "ia-minima__cuenta";
                    cuenta.textContent = cubiertas.length + "/" + cats.length;
                    minHead.appendChild(minTitulo);
                    minHead.appendChild(cuenta);
                    minima.appendChild(minHead);

                    var chips = document.createElement("div");
                    chips.className = "ia-minima__chips";
                    cats.forEach(function (cat) {
                        var nombreCat = typeof cat === "string" ? cat : (cat.nombre || cat.etiqueta || "");
                        var claveCat = typeof cat === "string" ? cat : (cat.id || nombreCat);
                        var cubierta = cubiertas.indexOf(claveCat) !== -1 || cubiertas.indexOf(nombreCat) !== -1;
                        var ch = document.createElement("span");
                        ch.className = "ia-chip" + (cubierta ? " is-cubierto" : "");
                        if (cubierta) {
                            var ic = document.createElement("i");
                            ic.className = "fas fa-check";
                            ic.setAttribute("aria-hidden", "true");
                            ch.appendChild(ic);
                        }
                        ch.appendChild(document.createTextNode(nombreCat));
                        chips.appendChild(ch);
                    });
                    minima.appendChild(chips);
                    cabTr.appendChild(minima);
                }
                cajaTr.appendChild(cabTr);

                var listaMsg = document.createElement("div");
                listaMsg.className = "llamada__mensajes";
                var msgs = est.mensajes && est.mensajes.length ? est.mensajes : (F7.datos.llamada ? F7.datos.llamada.transcripcion : []);
                if (!msgs.length) {
                    var vac = document.createElement("p");
                    vac.className = "llamada__vacio";
                    vac.textContent = "Esperando audio de la llamada…";
                    listaMsg.appendChild(vac);
                } else {
                    msgs.forEach(function (mensaje) {
                        var esLlamante = mensaje.de === "llamante";
                        var bloque = document.createElement("div");
                        bloque.className = "llamada__mensaje llamada__mensaje--" + mensaje.de;
                        var autor = esLlamante ? F7.datos.llamada.numero : "Operador 911";
                        var meta = document.createElement("p");
                        meta.className = "llamada__mensaje-meta";
                        if (esLlamante) {
                            var av = document.createElement("span");
                            av.className = "ia-avatar-llamante";
                            av.setAttribute("aria-hidden", "true");
                            var avI = document.createElement("i");
                            avI.className = "fas fa-user";
                            av.appendChild(avI);
                            meta.appendChild(av);
                        }
                        if (esLlamante && mensaje.idioma) {
                            var idSp = document.createElement("span");
                            idSp.className = "ia-idioma";
                            idSp.textContent = mensaje.idioma;
                            meta.appendChild(idSp);
                        }
                        if (mensaje.origenIA) {
                            var bIA = document.createElement("span");
                            bIA.className = "ia-etiqueta";
                            var iIA = document.createElement("i");
                            iIA.className = "fas fa-wand-magic-sparkles";
                            iIA.setAttribute("aria-hidden", "true");
                            bIA.appendChild(iIA);
                            bIA.appendChild(document.createTextNode(" IA"));
                            meta.appendChild(bIA);
                        }
                        meta.appendChild(document.createTextNode(autor + " · " + mensaje.hora));
                        bloque.appendChild(meta);

                        var cuerpoP = document.createElement("p");
                        cuerpoP.className = "llamada__mensaje-texto";
                        cuerpoP.textContent = mensaje.texto;
                        bloque.appendChild(cuerpoP);

                        if (mensaje.traduccion) {
                            var trP = document.createElement("p");
                            trP.className = "ia-traduccion";
                            trP.textContent = "Traducción: " + mensaje.traduccion;
                            bloque.appendChild(trP);
                        }
                        listaMsg.appendChild(bloque);
                    });
                }
                cajaTr.appendChild(listaMsg);
                wrap.replaceChildren(tabs, cajaTr);
            }

            var tituloPanel = document.createElement("h3");
            tituloPanel.className = "llamante__titulo ia-analisis__titulo";
            var icoTitulo = document.createElement("i");
            icoTitulo.className = "fas fa-wand-magic-sparkles";
            icoTitulo.setAttribute("aria-hidden", "true");
            tituloPanel.appendChild(icoTitulo);
            tituloPanel.appendChild(document.createTextNode(" IA · Análisis de llamada"));

            destino.replaceChildren(tituloPanel, wrap);
        }

        function pintarAnalisis(est) {
            pintarAnalisisEn(raiz, est);
            var vpHost = document.querySelector(".vp-analisis-host");
            if (vpHost) pintarAnalisisEn(vpHost, est);
        }

        pintarAnalisisGlobal = function (destino) {
            pintarAnalisisEn(destino, F7.ia.obtenerEstado());
        };

        F7.ia.suscribir(function (est) {
            sincronizarDescripcion(est.resumen);
            pintarAnalisis(est);
        });
        pintarAnalisis(F7.ia.obtenerEstado());
    }

    F7.captura = {
        iniciar: iniciar,
        tiposInvolucrados: TIPOS_INVOLUCRADOS,
        pintarInvolucrados: pintarInvolucrados,
        pintarNotas: pintarNotas,
        pintarAnalisis: function (destino) {
            if (pintarAnalisisGlobal) pintarAnalisisGlobal(destino);
        },
        totalInvolucrados: totalInvolucrados
    };
})(window.F7);
