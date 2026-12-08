# CAD SAIMON Fase 7 · Resumen de ajustes por HU (SDCW-88357)

Periodo: 30-nov al 1-dic-2026 · Figma: **CAD Saimon – Fase 7** · Jira: épica/padre **SDCW-88357** ("[Rediseño y mejoras]")

Este resumen junta todo lo que se hizo desde que se separó el flujo de captura en las historias del filtro de Jira, ordenado por **origen del ajuste**: lo que pide la HU, los comentarios de Karina (analista/PO) y las indicaciones de Ricardo.

---

## 1. Separación del flujo en historias de usuario

| HU | Jira | Sección en Figma | Pantallas |
|---|---|---|---|
| HU01 · Captura de incidentes desde el mapa | SDCW-88358 | `228:90278` | 10 |
| HU02 · Datos del llamante y origen de la llamada | SDCW-88359 | `228:95250` | 4 |
| HU03 · Clasificación del incidente | SDCW-88360 | `228:96101` | 4 |
| HU04 · Involucrados y búsqueda por medida cautelar | SDCW-88361 | `228:97918` | 3 |
| HU05 · Registro de notas | SDCW-88362 | `228:100780` | 3 |
| HU06 · Información del folio, resultados y líneas de acción | SDCW-88363 | `228:100993` | 3 |
| HU07 · Rediseño de la tarjeta de información del folio | SDCW-88364 | `228:101852` | 7 |
| HU08 · Reorganización de los paneles del componente de captura | SDCW-88377 | `228:102111` | 5 |

- Una sección por HU con portada, pantallas numeradas (`HU0X · NN · …`), título, descripción y flechas de flujo. Las pantallas se duplicaron de las filas 05 v2, 06 y 19; los originales se conservan.
- En las **8 HU de Jira** se agregó al final de la descripción el bloque **Entregables** con el Figma incrustado como ventana (sin cambiar el resto del texto). La tarea SDCW-88378 no se enlazó por ser tarea, no HU.
- **Índice de Figma:** filas HU01–HU08 con liga a su sección, estatus de Jira y avance.
- Cada sección tiene una **nota morada** con los criterios que no necesitan pantalla (rediseño inactivo, otro perfil, permiso inactivo) y lo pendiente para la analista.

---

## 2. Ajustes por lo que pide cada HU (validación RN/CA)

Se validó cada pantalla contra las reglas de negocio y criterios de aceptación de su HU, y se completaron los faltantes:

### HU01 · Captura desde el mapa
- **Nueva:** 01 · Seleccionar punto en el mapa (sin llamada; recuadro con dirección, coordenadas y "Crear incidente") — CA-01.
- Corrección: una pantalla decía "FOLIO-"; ahora muestra FOLIO9867678234 como las demás.

### HU02 · Datos del llamante y origen
- **Nueva:** 03 · Datos del llamante ocultos (con "Ocultar datos del llamante" marcado, los datos se cifran con asteriscos) — CA-03.
- **Nueva:** 04 · Videollamada (bloque del sistema actual dentro del panel, debajo de la barra de llamada).
- En la 02 la casilla "Ocultar datos del llamante" quedó desmarcada.
- Corrección del componente Datos del llamante: los campos de apellidos no se veían; ahora van lado a lado.

### HU03 · Clasificación
- **Nueva:** 04 · Clasificación completa: Subconjunto bajo el tipo de incidente (valor de ejemplo), Motivos adicionales y Macroevento como selectores — CA-02 a CA-04.

### HU04 · Involucrados
- **Nueva:** 03 · Validación al guardar involucrado ("Tipo de implicado" vacío con borde rojo y "*Seleccione el tipo de implicado") — CA-03.

### HU05 · Notas
- **Nueva:** 02 · Notas en ventana independiente (la captura sigue abierta; la nota nueva aparece en ambos lados) — CA-03 / CA-04.
- **Nueva:** 03 · Nota que no cumple validaciones (campo vacío en rojo y "*Escribe una nota antes de registrarla") — CA-05.

### HU06 · Folio, resultados y líneas de acción
- **Nueva:** 03 · Resultados (catálogo de Hidalgo: 8 resultados con casilla y cantidad, Total de involucrados y Guardar) — CA-02 / CA-04.

### HU07 · Tarjeta de información del folio
Rehecha en 7 pantallas (ver también el punto 3):
1. Listado de incidentes.
2. Tarjeta desde el listado (folio abierto: Reactivar deshabilitado).
3. Tarjeta desde el mapa.
4. Folio cerrado: Reactivar habilitado.
5. Sin llamada activa: Asociar llamada deshabilitado.
6. Acción sin permiso y Origen de la emergencia oculto.
7. Error al cargar la información.

### HU08 · Reorganización de paneles
Rehecha sobre el panel v2 (antes usaba el panel anterior y un orden distinto al de la HU):
1. Orden predeterminado: fijos arriba (encabezado del folio, fecha de los hechos, usuario creador) y abajo Dirección, Descripción, Tipificar y Asignar corporaciones.
2. Arrastrando un panel (espacio "Soltar aquí").
3. Orden personalizado guardado.
4. Restablecer orden.
5. Reorganización inactiva (sin arrastre ni "Restablecer orden").

Se quitó la pantalla "Secciones colapsadas" porque la HU no la pide.

---

## 3. Ajustes por comentarios de Karina (analista / PO)

| Origen | Ajuste |
|---|---|
| Comentario en Figma: "te faltan más involucrados, como videollamadas" | Íconos de **Dispositivos involucrados (cámara)**, **Videollamadas involucradas** y **NUC** debajo del clip en la barra lateral, en todas las pantallas. *(Se hizo justo antes de dividir en HU; aplica a todas.)* |
| Tarea en Jira SDCW-88378 (ajustes a la tarjeta del folio) | Tarjeta sin descripción, corporaciones, seguimiento ni notas; con Entre calles, Sector, Subcentro, Fecha/Hora de creación y **Origen de la emergencia**; acciones según la HU07 (Captura de datos, Vista previa, Cerrar, Reactivar, Asociar incidentes, Asociar llamada); estados deshabilitado / sin permiso / folio cerrado / error. |
| Comentario en Figma sobre el resumen de la fila 06 | Atendido con la tarjeta de HU07 (solo con lo que trae la tarjeta del sistema). |
| Comentario en Figma "¿quitarás separador por notas?" | Se conservó el separador entre notas (ahora línea punteada). |

> Los 32 comentarios que Karina dejó el 27-nov se atendieron antes de la división en HU (versión v2 de la fila 05); no se repiten aquí.

---

## 4. Ajustes por indicaciones de Ricardo

### Barra lateral (todas las pantallas)
- **Dinero involucrado** ($) y **Objetos involucrados** (caja) después de NUC.
- Íconos como en Hidalgo: **Resultados** = lista con casillas; **Líneas de acción** = bandera con palomita.
- Responsivo (fila 21): la barra tiene **scroll** en tamaños M (1366×768) y S (1280×720).

### Panel de captura (todas las pantallas)
- Pestaña "Ingresar dirección" → **"Dirección del incidente"**.
- Se quitó la etiqueta **"Usuario creador:"** (queda solo el nombre).
- **"Nombre(s) del llamante"** (antes "Nombre/s").
- Botón **"Atendido"** en azul sólido (antes parecía deshabilitado).
- **Origen de la emergencia** (ícono + texto) en el encabezado del folio, igual que en la tarjeta.

### Pantallas puntuales
- **Notas:** separador punteado entre notas; casilla **"Presiona Enter para enviar"** debajo del campo de nota.
- **HU05 · 02:** la ventana de notas es una **pestaña de navegador** (barra de pestañas y de direcciones), horizontal y más ancha, con **folio y "Prioridad baja"** arriba.
- **HU07:** origen de la emergencia = el ícono superior izquierdo de la tarjeta, complementado con texto; datos reales del folio 2600001112 (captura del sistema); el error se muestra como **notificación roja arriba a la derecha**.
- **HU03:** **buscador** "Busca una opción..." sobre el catálogo de incidentes (en las pantallas donde se ve abierto).
- **HU01:** escenario del botón **Guardar descripción**: 05 deshabilitado (sin texto) y 06 habilitado (con texto, azul). Solo en este escenario.
- **GeoIT:** botón para **abrir el mapa en una ventana nueva** junto a "Mostrar / ocultar polígonos".

### Organización del Figma
- Las secciones de HU van **juntas y en el orden en que llegan** (HU01…HU08).
- Etiqueta en cada portada: **APROBADA** (arriba de la línea amarilla: fila 05, HU01–HU08, fila 06) o **PENDIENTE DE APROBACIÓN** (filas 07 a 29).
- En el índice, columna **"Aprobación gerencia"** con el mismo estado.

### Acuerdo Ricardo–Karina
- No se diseñan los formularios de los demás tipos de involucrado (son demasiados).

---

## 5. Componentes nuevos o modificados

| Componente | Uso |
|---|---|
| F7/Involucrados/Botón Dispositivos, Videollamadas, NUC, Dinero y Objetos involucrados | Tipos de involucrado en la barra lateral |
| F7/Captura/Barra lateral de funciones del incidente (Tamaño XL·L / M / S) | Barra lateral local con todos los tipos y scroll en M/S |
| F7/Folio/Tarjeta resumen del folio | Tarjeta de HU07 |
| F7/Notificación de error | Error rojo arriba a la derecha |
| F7/Notas/Separador entre notas | Línea punteada entre notas |
| F7/Etiqueta de aprobación (Aprobada / Pendiente) | Estado de aprobación en las portadas |
| F7/Llamante/Datos del llamante | Corregido (apellidos) y "Nombre(s)" |
| F7/Dirección/Formulario GeoIT | Botón para abrir el mapa en ventana nueva |

---

## 6. Textos y datos inventados (por confirmar)

- Mensaje de error de la tarjeta: "No fue posible cargar la información del folio. Intenta nuevamente."
- Validaciones: "*Seleccione el tipo de implicado" y "*Escribe una nota antes de registrarla".
- Subconjunto de ejemplo: "Choque contra objeto fijo".
- Avisos de HU08: "Orden de paneles guardado en tu perfil" y "Se restableció el orden predeterminado".
- Nota de ejemplo: "4. Se solicita apoyo de ambulancia en el lugar."
- URL de la pestaña: "cad-saimon/captura/notas/FOLIO9867678234".
- Cantidades de Resultados (2, 1, total 3) y textos simulados de datos del llamante.

## 7. Pendientes

- **HU04:** búsqueda por medida cautelar (falta captura del sistema actual).
- Confirmar los textos inventados y el catálogo real de Subconjuntos y de orígenes de la emergencia.
- Validación de Ricardo / Karina de HU01–HU08.
- Marcar como resueltos en Figma los comentarios ya atendidos (los 11 de Ricardo del 1-dic y los 2 abiertos de Karina).
- Cierre y finalización del botón "Atendido" (no está en ninguna HU).
