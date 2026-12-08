/**
 * Saimon Design System — comportamiento opcional de los componentes de la base
 *
 * Sin dependencias. Se carga después de foundation/components.css:
 *   <script src="foundation/components.js" defer></script>
 *
 * Qué hace:
 *   - .tabs: flechas, Inicio y Fin entre pestañas (patrón ARIA "tabs" con
 *     activación automática) y muestra el panel de la pestaña elegida.
 *   - SaimonDS.toast({...}): crea un aviso emergente accesible.
 *   - table[data-sortable]: ordena por la columna cuyo botón .table__sort se pulsa.
 *   - table[data-selectable]: casilla de encabezado que marca todas las filas.
 *   - input[data-indeterminate]: casilla que arranca en estado indeterminado.
 *
 * Un producto que ya tenga su propio framework puede ignorar este archivo
 * y reproducir el mismo marcado y los mismos atributos ARIA.
 */
(function () {
    "use strict";

    /* —— Pestañas —— */

    function selectTab(tab, focus) {
        var list = tab.closest('[role="tablist"]');
        if (!list) return;
        var tabs = list.querySelectorAll('[role="tab"]');
        tabs.forEach(function (t) {
            var on = t === tab;
            t.setAttribute("aria-selected", on ? "true" : "false");
            t.tabIndex = on ? 0 : -1;
            var panel = document.getElementById(t.getAttribute("aria-controls"));
            if (panel) panel.hidden = !on;
        });
        if (focus) tab.focus();
    }

    function initTabs(root) {
        (root || document).querySelectorAll('.tabs [role="tablist"]').forEach(function (list) {
            if (list.dataset.sdsReady) return;
            list.dataset.sdsReady = "1";
            var tabs = Array.prototype.slice.call(list.querySelectorAll('[role="tab"]'));
            var current = tabs.find(function (t) { return t.getAttribute("aria-selected") === "true"; }) || tabs[0];
            if (current) selectTab(current, false);

            list.addEventListener("click", function (e) {
                var tab = e.target.closest('[role="tab"]');
                if (tab && !tab.disabled) selectTab(tab, false);
            });

            list.addEventListener("keydown", function (e) {
                var enabled = tabs.filter(function (t) { return !t.disabled; });
                var i = enabled.indexOf(document.activeElement);
                if (i === -1) return;
                var next = null;
                if (e.key === "ArrowRight") next = enabled[(i + 1) % enabled.length];
                else if (e.key === "ArrowLeft") next = enabled[(i - 1 + enabled.length) % enabled.length];
                else if (e.key === "Home") next = enabled[0];
                else if (e.key === "End") next = enabled[enabled.length - 1];
                if (next) {
                    e.preventDefault();
                    selectTab(next, true);
                }
            });
        });
    }

    /* —— Aviso emergente —— */

    var ICONS = {
        info: "fa-circle-info",
        success: "fa-circle-check",
        warning: "fa-triangle-exclamation",
        danger: "fa-circle-exclamation"
    };

    function region() {
        var r = document.querySelector(".toast-region");
        if (!r) {
            r = document.createElement("div");
            r.className = "toast-region";
            r.setAttribute("aria-live", "polite");
            r.setAttribute("aria-relevant", "additions");
            document.body.appendChild(r);
        }
        return r;
    }

    function dismiss(el) {
        if (!el || el.classList.contains("is-leaving")) return;
        clearTimeout(el._sdsTimer);
        el.classList.add("is-leaving");
        var done = function () { if (el.parentNode) el.parentNode.removeChild(el); };
        el.addEventListener("transitionend", done, { once: true });
        setTimeout(done, 400);
    }

    /**
     * SaimonDS.toast({ intent, title, text, duration })
     *   intent: "info" (predeterminado) | "success" | "warning" | "danger"
     *   duration: milisegundos; 0 = no se cierra solo. Los de "danger" nunca se cierran solos.
     */
    function toast(opts) {
        opts = opts || {};
        var intent = ICONS[opts.intent] ? opts.intent : "info";
        var el = document.createElement("div");
        el.className = "toast toast--" + intent;
        if (intent === "danger") el.setAttribute("role", "alert");

        var icon = document.createElement("i");
        icon.className = "fas " + ICONS[intent] + " toast__icon";
        icon.setAttribute("aria-hidden", "true");

        var body = document.createElement("div");
        body.className = "toast__body";
        var title = document.createElement("p");
        title.className = "toast__title";
        title.textContent = opts.title || "";
        body.appendChild(title);
        if (opts.text) {
            var text = document.createElement("p");
            text.className = "toast__text";
            text.textContent = opts.text;
            body.appendChild(text);
        }

        var close = document.createElement("button");
        close.type = "button";
        close.className = "toast__close";
        close.setAttribute("aria-label", "Cerrar aviso");
        close.innerHTML = '<i class="fas fa-xmark" aria-hidden="true"></i>';
        close.addEventListener("click", function () { dismiss(el); });

        el.appendChild(icon);
        el.appendChild(body);
        el.appendChild(close);
        el.addEventListener("keydown", function (e) { if (e.key === "Escape") dismiss(el); });

        var duration = intent === "danger" ? 0 : (opts.duration === undefined ? 6000 : opts.duration);
        var start = function () {
            if (duration > 0) el._sdsTimer = setTimeout(function () { dismiss(el); }, duration);
        };
        var pause = function () { clearTimeout(el._sdsTimer); };
        el.addEventListener("mouseenter", pause);
        el.addEventListener("focusin", pause);
        el.addEventListener("mouseleave", start);
        el.addEventListener("focusout", function (e) { if (!el.contains(e.relatedTarget)) start(); });

        region().appendChild(el);
        start();
        return el;
    }

    /* —— Tabla: orden —— */

    function cellValue(row, index) {
        var cell = row.children[index];
        if (!cell) return "";
        var raw = cell.getAttribute("data-sort-value");
        if (raw === null) raw = cell.textContent.trim();
        var num = Number(raw.replace(/,/g, ""));
        return raw !== "" && !isNaN(num) ? num : raw.toLowerCase();
    }

    function initSort(root) {
        (root || document).querySelectorAll("table[data-sortable]").forEach(function (table) {
            if (table.dataset.sdsSort) return;
            table.dataset.sdsSort = "1";
            table.querySelectorAll("thead .table__sort").forEach(function (btn) {
                btn.addEventListener("click", function () {
                    var th = btn.closest("th");
                    var index = Array.prototype.indexOf.call(th.parentNode.children, th);
                    var dir = th.getAttribute("aria-sort") === "ascending" ? "descending" : "ascending";
                    table.querySelectorAll("thead th[aria-sort]").forEach(function (h) { h.setAttribute("aria-sort", "none"); });
                    th.setAttribute("aria-sort", dir);
                    var tbody = table.tBodies[0];
                    var rows = Array.prototype.slice.call(tbody.rows);
                    rows.sort(function (a, b) {
                        var x = cellValue(a, index), y = cellValue(b, index);
                        var r = x < y ? -1 : x > y ? 1 : 0;
                        return dir === "ascending" ? r : -r;
                    });
                    rows.forEach(function (r) { tbody.appendChild(r); });
                    table.querySelectorAll("thead .table__sort-icon").forEach(function (i) {
                        var h = i.closest("th").getAttribute("aria-sort");
                        i.className = "fas table__sort-icon " + (h === "ascending" ? "fa-sort-up" : h === "descending" ? "fa-sort-down" : "fa-sort");
                    });
                });
            });
        });
    }

    /* —— Tabla: selección —— */

    function initSelect(root) {
        (root || document).querySelectorAll("table[data-selectable]").forEach(function (table) {
            if (table.dataset.sdsSelect) return;
            table.dataset.sdsSelect = "1";
            var all = table.querySelector("thead .check__input");
            var rowsChecks = function () { return table.querySelectorAll("tbody .check__input"); };
            var sync = function () {
                var boxes = Array.prototype.slice.call(rowsChecks());
                var on = boxes.filter(function (b) { return b.checked; }).length;
                boxes.forEach(function (b) { b.closest("tr").classList.toggle("is-selected", b.checked); });
                if (all) {
                    all.checked = on > 0 && on === boxes.length;
                    all.indeterminate = on > 0 && on < boxes.length;
                }
            };
            table.addEventListener("change", function (e) {
                if (e.target === all) {
                    rowsChecks().forEach(function (b) { b.checked = all.checked; });
                }
                sync();
            });
            sync();
        });
    }

    /* —— Casilla indeterminada desde el marcado —— */

    function initIndeterminate(root) {
        (root || document).querySelectorAll('input[type="checkbox"][data-indeterminate]').forEach(function (el) {
            el.indeterminate = true;
        });
    }

    function init(root) {
        initIndeterminate(root);
        initTabs(root);
        initSort(root);
        initSelect(root);
    }

    window.SaimonDS = { init: init, toast: toast, dismissToast: dismiss, selectTab: selectTab };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", function () { init(); });
    } else {
        init();
    }
})();
