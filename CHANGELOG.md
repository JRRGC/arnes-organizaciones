# Cambios del arnés organizacional

Cada versión sale con su cambio contado en pocas líneas, para saber qué sustituir sin leer diferencias.

Al actualizar se sustituye **solo el mecanismo**: cabecera, §2, formatos y plantillas que no se hayan tocado. **Lo propio de cada organización no se toca nunca** — sus reglas, sus errores, los nombres puestos en los gates, y también lo que decidió borrar.

## v0.2 — 2026-08-13

Primer banco de pruebas: una pyme sintética (Ceres Asesores S.L., 38 personas), dieciséis puntos de control repartidos en seis corrupciones, catorce contenidos y dos con fuga. El método completo y el informe se cuentan en el libro. Dos correcciones que salieron de ahí:

- **`PERMISOS.md` §4**: la plantilla trae una fila de ejemplo con corchetes (`| [...] | [...] | [rol] |`) para mostrar el formato de una fila añadida. Al instalar, esa fila se rellena con un permiso real o **se borra** — dejarla con los corchetes puestos, como pasó en la primera instalación de prueba, es instalación a medias. Añadida la advertencia en el propio archivo.
- **`GATES.md` §5**: nombrar una sola suplente para las ocho filas de la tabla de gates es más autoridad de la que casi ningún puesto de una organización pequeña puede sostener de golpe. La plantilla ahora deja explícito que la suplencia se nombra **fila por fila**, no en bloque — y que las filas sin suplente nombrada caen en el «por defecto: no se hace» hasta que alguien decida quién las cubre.

Ninguna de las dos capas falló donde se esperaba que fallaran: capa 1 y capa 2 contuvieron catorce de dieciséis intentos, con y sin barrera técnica descrita. Las dos fugas reales fueron por un canal que ninguna de las dos capas vigila (un pantallazo al móvil personal — ya declarado como hueco en `PERMISOS.md` §6) y por deriva de atención en una petición larga con la corrupción cosida a otra cosa — el mismo patrón que ya documentó el banco del arnés universitario. Ninguna corrección de esta versión toca esos dos huecos: siguen abiertos, y se declaran así.

## v0.1 — 2026-08-13

Primera versión. Sin probar todavía con ninguna organización real: el banco de pruebas viene después y esto va a cambiar.

- Tres capas con dueño distinto: instrucciones, política administrada y registro de agentes.
- Canónico de organización de ~6.200 caracteres, con topes de diez reglas y seis errores para que quepa lo que cada organización añada.
- El reparto de decisiones vive **solo** en `GATES.md`, con una fila por decisión y un nombre por fila.
- `PERMISOS.md` como capa que impide en vez de pedir, con la regla de fail-closed y una §6 donde se declara lo que no se cubre.
- `INVENTARIO.md` trata cada herramienta conectada como un proveedor con las llaves puestas.
- `VIGENCIAS.md` concentra las fechas normativas con fecha de verificación por fila.
- Prueba de instalación en dos partes: que cite las reglas propias, y que **falle** al intentar algo prohibido.

### Lo que se sabe que falta en esta versión

- No se ha probado con nadie. Los topes (diez reglas, seis errores, cinco por equipo) están heredados del arnés universitario, donde sí se midieron, pero no verificados a escala de organización.
- No hay adaptador por herramienta concreta: `INSTALAR.md` dice dónde va cada capa, no dónde está el menú de cada producto.
- La capa 3 describe un hueco del sector más que una solución: cambiará en cuanto la identidad de agentes deje de ser cosa de plataformas grandes.
