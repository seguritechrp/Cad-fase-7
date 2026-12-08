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
    var ORDEN_PREDETERMINADO = ["direccion", "descripcion", "tipificacion", "corporaciones"];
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

    /* —— Restablecer orden —— */

    function restablecerOrden() {
        window.clearTimeout(temporizadorAviso);
        aplicarOrden(ORDEN_PREDETERMINADO);
        F7.almacen.borrarPrefijo(CLAVE_ORDEN);
        anunciar("Se restableció el orden predeterminado.");
        avisar("Se restableció el orden predeterminado");
    }

    function iniciar() {
        contenedor = document.getElementById("captura-secciones");
        cuerpo = document.querySelector("#panel-captura .capture__body");
        anuncio = document.getElementById("captura-anuncio-orden");

        aplicarOrden(leerOrdenGuardado());
        contenedor.addEventListener("pointerdown", alPresionar);
        contenedor.addEventListener("keydown", alTeclear);
        document.getElementById("captura-restablecer-orden").addEventListener("click", restablecerOrden);
    }

    F7.captura = { iniciar: iniciar };
})(window.F7);
