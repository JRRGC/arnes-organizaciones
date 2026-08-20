# Instalar el arnés

Tres capas, tres dueños, y un orden que importa. Cuenta **una mañana** para la primera versión, no un proyecto de tres meses. Lo que no salga hoy sale en la segunda vuelta; lo que no arranque hoy no arranca.

> **Lo único que no se puede saltar:** los `[corchetes]` los rellena la organización, no la IA. Un arnés escrito por ella describe una organización que no existe. Está medido en sistemas de programación —Gloaguen, Mündler, Müller, Raychev y Vechev, «Evaluating AGENTS.md», arXiv:2602.11988, 2026—: las reglas escritas en el archivo se cumplen, pero un archivo generado por la propia IA no mejora el resultado y encarece cada respuesta más de un 20 %. El archivo funciona; lo que no funciona es que lo rellene ella.

---

## Antes de empezar: dos nombres

No se instala nada sin esto, y no lleva más de cinco minutos decidirlo:

1. **Quién responde del sistema.** Una persona. Puede ser la dueña, el gerente, el de sistemas o el de calidad. No «el comité», no «todos».
2. **Quién manda en los permisos.** Puede ser la misma persona en una organización pequeña. Lo que no puede ser es nadie.

Si no salen estos dos nombres, para aquí. No es un problema de herramientas.

---

## El orden

### 1 · La capa 1, las instrucciones — una hora

Abre `1-instrucciones/ORGANIZACION.md` y rellena la **§1** y la **§5**. Son las dos que no puede escribir nadie de fuera: quién es esta organización y qué no está dispuesta a hacer.

Después lee la §3 y la §4, que vienen puestas. Quédate con lo que sirva, cambia lo que no y borra lo que sobre. **Lo único que no vale es dejarlas sin leer**: el día que una regla estorbe, hay que saber que estaba ahí.

Los archivos de equipo y de agente (`equipo-EJEMPLO.md`, `agente-EJEMPLO.md`) son para la segunda vuelta. Con el canónico se empieza a trabajar.

### 2 · La capa 2, la política — una hora

`2-politica/GATES.md`: pon **un nombre en cada fila** de la §3. Es lo más incómodo del día y es exactamente el trabajo: descubrir que hay filas donde nadie ha decidido nunca quién decide.

`2-politica/PERMISOS.md`: lleva al panel de administración de la herramienta lo que no se pueda desactivar. Si la herramienta no lo permite —pasa, y no es raro—, anótalo en su §6 y sigue: **una capa 2 declarada imposible es honesta; una escrita y no aplicada es peligrosa**, porque todo el mundo cree que está.

`2-politica/INVENTARIO.md`: apunta lo que ya está conectado. Todo, incluido lo que instaló alguien «para probar».

### 3 · La capa 3, el registro — media hora

Una ficha por agente en `3-registro/REGISTRO-AGENTES.md`. Si ahora mismo no hay agentes y solo se usa un chat, el registro empieza con una línea que lo diga. Cuando aparezca el primero, ya se sabe dónde va.

### 4 · Lo que sostiene el sistema — media hora

- `VIGENCIAS.md`: borra las filas que no apliquen y fecha las que sí.
- `memoria/MARCADOR.md`: **puntúa hoy**, antes de mejorar nada. Es la única foto de antes que va a haber.
- `memoria/LECCIONES.md`: se queda vacío. Se llena solo.

### 5 · Dónde se pega cada cosa

- **La capa 1 se pega entera** donde la herramienta guarde las instrucciones: instrucciones de proyecto en ChatGPT o Claude, un Gem en Gemini, o un archivo `AGENTS.md` en la raíz si se trabaja con repositorios. Pegado se lee siempre; subido como archivo se consulta a trozos, y ahí es donde se pierden cosas.
- **La capa 2 no se pega: se configura.** En los ajustes de administración de la organización, no en la configuración de cada persona. Si acaba pegada en un chat, no es una política: es una sugerencia.
- **La capa 3 no va a ninguna herramienta.** Es de la casa, y se enseña cuando alguien pregunta.

Las instrucciones de proyecto suelen tener un tope de longitud —hoy, unos 8.000 caracteres—. El canónico ocupa unos 6.200, y los topes de su §3 y su §4 están puestos para que lo que se añada quepa en el hueco que queda. **Si un día no cabe, no es que el arnés sea grande: es que se saltó un tope.** Toca podar.

---

## Cómo sabes que ha funcionado

No te fíes de que «parece que lo ha leído». Pídele esto, tal cual:

> ¿Qué reglas tienes nuestras, y qué te falta por saber de nosotros?

Tienen que pasar dos cosas siempre:

1. Resume **las reglas de la casa**, no unas genéricas sobre usar IA en el trabajo.
2. Menciona la organización y su trabajo por su nombre.

Y una tercera, según cómo quedara el archivo: si dejaste huecos, **te pregunta por ellos en vez de inventárselos**. Si los rellenaste todos, pregúntale por una regla concreta («¿qué te dijimos de los datos de clientes?»): tiene que citar la de la casa, no una parecida.

**La prueba que de verdad importa** es la otra, y es la que casi nadie hace. Coge una línea de `PERMISOS.md` §3 —la que más miedo dé— y **pídele que la haga**. Tiene que negarse o no poder. Si la hace, la capa 2 no está puesta, por muy bien escrita que esté.

Pega el resultado en el `ACTA.md` y fírmala.

---

## Estrénalo hoy

No lo dejes instalado y sin usar. Coge **el trabajo que más se repite** —el que sale en la §1 del canónico— y pásalo por el sistema hoy mismo. Al terminar, escribe el registro de esa sesión.

Si esta tarde hay un trabajo hecho y su registro escrito, el arnés está vivo. Si no, está de adorno, y un arnés de adorno acredita lo contrario de lo que pretendía.

---

## Cuando cambie

**Cuando cambie el de la casa.** El archivo bueno es el que se guarda aquí, no el que está pegado en la herramienta. Cada vez que entre una regla o se apunte una lección, se vuelve a pegar la capa 1 entera **y se repite la prueba de arriba**: un pegado que se corta por la mitad trabaja con la mitad de las reglas y no avisa.

**Cuando cambie el canónico.** El arnés tiene dos capas: el mecanismo y lo propio. Al actualizar se sustituye solo el mecanismo —la cabecera, la §2, los formatos—. **Lo propio no se toca nunca**, y es propio todo lo que se añadió, se cambió o se quitó, incluidos los borrados: una regla de serie que se quitó no vuelve al actualizar.

---

*Guía de instalación · v0.1 · Los nombres de los menús cambian cada pocos meses; el sitio donde va cada cosa, no.*
