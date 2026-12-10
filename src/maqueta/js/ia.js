/**
 * Motor de simulación de IA en la llamada (sección 7d · Figma 364:108233).
 *
 * Maneja el avance automático de la transcripción, la detección de estado del llamante,
 * los chips de Información mínima (n/5), la cola de preguntas sugeridas por prioridad
 * (sin repetir preguntas ya hechas ni categorías cubiertas) y las entidades para
 * "Análisis de llamada".
 *
 * Los módulos de UI (llamada.js, captura.js, main.js) se suscriben con F7.ia.suscribir(fn).
 */
(function (F7) {
    "use strict";

    var DEMORA_PASO = 4000;
    var DEMORA_HABLANDO = 1200;
    var DEMORA_AUTO_SUGERENCIA = 6000;

    var suscriptores = [];
    var temporizador = null;
    var estadoLlamadaActual = "en-progreso";

    var estado = {
        enCurso: false,
        pausada: false,
        terminada: false,
        hablando: null,            // "llamante" | null
        estadoLlamante: "",
        mensajes: [],
        cubiertas: [],
        usadas: [],                // IDs de sugerencias ya hechas o descartadas
        sugerenciaActual: null,
        indiceAlternativa: 0,
        cola: [],
        resumen: "",
        tipificacion: null,
        involucrados: [],
        palabrasClave: [],
        pasoInicial: 0
    };

    function esLlamadaActiva(est) {
        return est === "en-progreso" || est === "lista-blanca" || est === "lista-negra" || est === "medida-cautelar";
    }

    function horaActual() {
        var d = new Date();
        return String(d.getHours()).padStart(2, "0") + ":" +
            String(d.getMinutes()).padStart(2, "0") + ":" +
            String(d.getSeconds()).padStart(2, "0") + " hrs";
    }

    function limpiarTimer() {
        if (temporizador) {
            window.clearTimeout(temporizador);
            temporizador = null;
        }
    }

    function notificar() {
        var copia = obtenerEstado();
        suscriptores.forEach(function (fn) {
            try { fn(copia); } catch (e) {}
        });
    }

    function agregarUnicas(destino, nuevas) {
        (nuevas || []).forEach(function (item) {
            if (destino.indexOf(item) === -1) destino.push(item);
        });
    }

    function recalcularCola() {
        var todas = (F7.datos.ia && F7.datos.ia.sugerencias) ? F7.datos.ia.sugerencias : [];
        var pendientes = todas.filter(function (s) {
            return estado.usadas.indexOf(s.id) === -1 && estado.cubiertas.indexOf(s.categoria) === -1;
        }).sort(function (a, b) { return a.prioridad - b.prioridad; });

        estado.sugerenciaActual = pendientes.length ? pendientes[0] : null;
        estado.cola = pendientes.slice(1);
        estado.indiceAlternativa = 0;
    }

    function textoSugerencia(sug, idx) {
        if (!sug) return "";
        if (!idx) return sug.pregunta;
        var alts = sug.alternativas || [];
        return alts[(idx - 1) % alts.length] || sug.pregunta;
    }

    function programarSiguiente(ms) {
        limpiarTimer();
        if (!estado.enCurso || estado.pausada || estado.terminada) return;
        temporizador = window.setTimeout(avanzarPaso, ms);
    }

    function aplicarDatosRespuesta(resp) {
        if (!resp) return;
        if (resp.estadoLlamante) estado.estadoLlamante = resp.estadoLlamante;
        if (resp.cubre) agregarUnicas(estado.cubiertas, resp.cubre);
        if (resp.palabrasClave) agregarUnicas(estado.palabrasClave, resp.palabrasClave);
        if (resp.resumen) estado.resumen = resp.resumen;
        if (resp.tipificacion) estado.tipificacion = resp.tipificacion;
        if (resp.involucrados) {
            resp.involucrados.forEach(function (inv) {
                var existe = estado.involucrados.some(function (x) { return x.nombre === inv.nombre; });
                if (!existe) estado.involucrados.push(inv);
            });
        }
    }

    function emitirMensajeLlamante(datosMsg, alTerminar) {
        estado.hablando = "llamante";
        notificar();
        limpiarTimer();
        temporizador = window.setTimeout(function () {
            estado.hablando = null;
            estado.mensajes.push({
                de: "llamante",
                hora: horaActual(),
                idioma: datosMsg.idioma || "ES",
                texto: datosMsg.texto,
                traduccion: datosMsg.traduccion || "",
                palabrasClave: datosMsg.palabrasClave || []
            });
            aplicarDatosRespuesta(datosMsg);
            notificar();
            if (alTerminar) alTerminar();
        }, DEMORA_HABLANDO);
    }

    function avanzarPaso() {
        if (!estado.enCurso || estado.pausada || estado.terminada) return;
        var guion = F7.datos.ia;
        if (!guion) return;

        // Fase 1: mensajes iniciales (operador + primer mensaje del llamante)
        if (estado.pasoInicial < guion.inicio.length) {
            var paso = guion.inicio[estado.pasoInicial];
            estado.pasoInicial += 1;
            if (paso.de === "operador") {
                estado.mensajes.push({
                    de: "operador",
                    hora: horaActual(),
                    texto: paso.texto,
                    traduccion: paso.traduccion || ""
                });
                notificar();
                programarSiguiente(DEMORA_PASO);
            } else {
                emitirMensajeLlamante(paso, function () {
                    recalcularCola();
                    notificar();
                    programarSiguiente(DEMORA_AUTO_SUGERENCIA);
                });
            }
            return;
        }

        // Fase 2: si hay sugerencia activa y el operador no la usó en ~6 s, la simulación la usa sola
        if (estado.sugerenciaActual) {
            usarSugerencia(estado.sugerenciaActual.id);
            return;
        }

        // Fase 3: cierre del operador
        estado.mensajes.push({
            de: "operador",
            hora: horaActual(),
            texto: guion.cierre.texto,
            traduccion: guion.cierre.traduccion || ""
        });
        agregarUnicas(estado.palabrasClave, guion.palabrasClaveFinales);
        estado.resumen = guion.resumenFinal;
        estado.tipificacion = guion.tipificacionFinal;
        estado.terminada = true;
        limpiarTimer();
        notificar();
    }

    function usarSugerencia(id) {
        if (!estado.enCurso || estado.terminada) return;
        var todas = (F7.datos.ia && F7.datos.ia.sugerencias) ? F7.datos.ia.sugerencias : [];
        var sug = id
            ? todas.filter(function (s) { return s.id === id; })[0]
            : estado.sugerenciaActual;
        if (!sug || estado.usadas.indexOf(sug.id) !== -1) return;

        limpiarTimer();
        var texto = (estado.sugerenciaActual && estado.sugerenciaActual.id === sug.id)
            ? textoSugerencia(sug, estado.indiceAlternativa)
            : sug.pregunta;

        estado.usadas.push(sug.id);
        estado.mensajes.push({
            de: "operador",
            hora: horaActual(),
            texto: texto,
            origenIA: true
        });
        recalcularCola();
        notificar();

        // Respuesta del llamante tras usar la pregunta
        emitirMensajeLlamante(sug.respuesta, function () {
            recalcularCola();
            notificar();
            programarSiguiente(estado.sugerenciaActual ? DEMORA_AUTO_SUGERENCIA : DEMORA_PASO);
        });
    }

    function otraSugerencia() {
        if (!estado.sugerenciaActual) return;
        var total = 1 + (estado.sugerenciaActual.alternativas ? estado.sugerenciaActual.alternativas.length : 0);
        estado.indiceAlternativa = (estado.indiceAlternativa + 1) % total;
        notificar();
    }

    function calificarSugerencia(util) {
        if (!estado.sugerenciaActual) return;
        if (util) {
            SaimonDS.toast({ intent: "success", title: "Sugerencia marcada como útil", duration: 2000 });
            return;
        }
        estado.usadas.push(estado.sugerenciaActual.id);
        recalcularCola();
        SaimonDS.toast({ intent: "info", title: "Sugerencia descartada", duration: 2000 });
        notificar();
        programarSiguiente(estado.sugerenciaActual ? DEMORA_AUTO_SUGERENCIA : DEMORA_PASO);
    }

    function reiniciar(mantenerPausa) {
        limpiarTimer();
        estado.enCurso = esLlamadaActiva(estadoLlamadaActual);
        estado.pausada = Boolean(mantenerPausa);
        estado.terminada = false;
        estado.hablando = null;
        estado.estadoLlamante = "";
        estado.mensajes = [];
        estado.cubiertas = [];
        estado.usadas = [];
        estado.sugerenciaActual = null;
        estado.indiceAlternativa = 0;
        estado.cola = [];
        estado.resumen = "";
        estado.tipificacion = null;
        estado.involucrados = [];
        estado.palabrasClave = [];
        estado.pasoInicial = 0;
        notificar();
        if (estado.enCurso && !estado.pausada) {
            programarSiguiente(800);
        }
    }

    function pausar() {
        estado.pausada = true;
        limpiarTimer();
        notificar();
    }

    function reanudar() {
        if (!estado.enCurso || estado.terminada) return;
        estado.pausada = false;
        notificar();
        programarSiguiente(1200);
    }

    function alternarPausa() {
        if (estado.pausada) reanudar();
        else pausar();
    }

    function alCambiarEstadoLlamada(nuevoEstado) {
        var eraActiva = esLlamadaActiva(estadoLlamadaActual);
        var ahoraActiva = esLlamadaActiva(nuevoEstado);
        estadoLlamadaActual = nuevoEstado;
        if (ahoraActiva && !eraActiva) {
            reiniciar(false);
        } else if (!ahoraActiva && eraActiva) {
            limpiarTimer();
            estado.enCurso = false;
            estado.hablando = null;
            notificar();
        }
    }

    function obtenerEstado() {
        return {
            enCurso: estado.enCurso,
            pausada: estado.pausada,
            terminada: estado.terminada,
            hablando: estado.hablando,
            estadoLlamante: estado.estadoLlamante,
            mensajes: estado.mensajes.slice(),
            cubiertas: estado.cubiertas.slice(),
            sugerenciaActual: estado.sugerenciaActual ? {
                id: estado.sugerenciaActual.id,
                categoria: estado.sugerenciaActual.categoria,
                texto: textoSugerencia(estado.sugerenciaActual, estado.indiceAlternativa)
            } : null,
            cola: estado.cola.map(function (s) {
                return { id: s.id, categoria: s.categoria, texto: s.pregunta };
            }),
            resumen: estado.resumen,
            tipificacion: estado.tipificacion,
            involucrados: estado.involucrados.slice(),
            palabrasClave: estado.palabrasClave.slice()
        };
    }

    function suscribir(fn) {
        if (typeof fn === "function") suscriptores.push(fn);
    }

    function iniciar(estadoInicial) {
        estadoLlamadaActual = estadoInicial || "en-progreso";
        reiniciar(false);
    }

    F7.ia = {
        iniciar: iniciar,
        pausar: pausar,
        reanudar: reanudar,
        alternarPausa: alternarPausa,
        reiniciar: function () { reiniciar(false); },
        alCambiarEstadoLlamada: alCambiarEstadoLlamada,
        usarSugerencia: usarSugerencia,
        otraSugerencia: otraSugerencia,
        calificarSugerencia: calificarSugerencia,
        obtenerEstado: obtenerEstado,
        suscribir: suscribir
    };
})(window.F7);
