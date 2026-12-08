/**
 * Divisores dimensionables de los paneles laterales (listado y captura).
 * Los límites salen de los tokens --f7-panel-<panel>-min/-max; el ancho elegido
 * se escribe en la variable --f7-<panel>-ancho del layout y se guarda con F7.almacen (localStorage).
 */
(function (F7) {
    "use strict";

    var PASO_TECLADO = 16;
    var PREFIJO_CLAVE = "f7-maqueta:";

    function remAPixeles(valor) {
        var raiz = parseFloat(getComputedStyle(document.documentElement).fontSize);
        return Math.round(parseFloat(valor) * raiz);
    }

    function iniciarDivisor(divisor, layout) {
        var panel = divisor.dataset.panel;
        var variable = "--f7-" + panel + "-ancho";
        var clave = PREFIJO_CLAVE + panel + "-ancho";
        var estilos = getComputedStyle(layout);
        var minimo = remAPixeles(estilos.getPropertyValue("--f7-panel-" + panel + "-min"));
        var maximo = remAPixeles(estilos.getPropertyValue("--f7-panel-" + panel + "-max"));
        // La captura está a la derecha: crece al mover el divisor hacia la izquierda.
        var sentido = panel === "captura" ? -1 : 1;
        var ancho = minimo;

        function aplicarAncho(valor, guardar) {
            ancho = Math.min(maximo, Math.max(minimo, Math.round(valor)));
            layout.style.setProperty(variable, ancho + "px");
            divisor.setAttribute("aria-valuenow", ancho);
            divisor.setAttribute("aria-valuetext", ancho + " píxeles");
            if (guardar) F7.almacen.escribir(clave, ancho);
        }

        divisor.setAttribute("aria-valuemin", minimo);
        divisor.setAttribute("aria-valuemax", maximo);
        aplicarAncho(Number(F7.almacen.leer(clave)) || minimo, false);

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
                aplicarAncho(anchoInicial + (e.clientX - inicioX) * sentido, false);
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

        divisor.addEventListener("keydown", function (evento) {
            var nuevo = null;
            if (evento.key === "ArrowRight") nuevo = ancho + PASO_TECLADO * sentido;
            else if (evento.key === "ArrowLeft") nuevo = ancho - PASO_TECLADO * sentido;
            else if (evento.key === "Home") nuevo = minimo;
            else if (evento.key === "End") nuevo = maximo;
            if (nuevo === null) return;
            evento.preventDefault();
            aplicarAncho(nuevo, true);
        });
    }

    F7.paneles = {
        iniciar: function (layout) {
            layout.querySelectorAll(".divider").forEach(function (divisor) {
                iniciarDivisor(divisor, layout);
            });
        }
    };
})(window.F7);
