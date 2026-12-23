# Instalar el arnés

Cuenta una mañana para la primera versión. Lo que no salga hoy sale en la segunda vuelta.

Hay dos caminos. Con una **carpeta** en Claude Code o en Codex se instala todo, con candado. Con solo un **chat** en el navegador se instala la manera de trabajar y no hay candado. Es mejor que nada, y hay que saber cuál de los dos se tiene.

---

## Antes de empezar, dos nombres

1. **Quién responde del sistema.** Una persona. No «el comité» ni «todos».
2. **Quién manda en los permisos.** En una organización pequeña puede ser la misma. Lo que no puede ser es nadie.

Si no salen estos dos nombres, para aquí. No es un problema de herramientas.

---

## Camino A · Con carpeta

Hace falta [Node](https://nodejs.org) y Claude Code o Codex, que son las partes de Claude y de ChatGPT que trabajan sobre una carpeta del ordenador.

1. En la carpeta descargada, ejecuta `node herramientas/instalar.mjs ../nuestra-carpeta`. Monta una carpeta nueva y no pisa nada.
2. Ábrela en Claude Code o en Codex y acepta que confías en ella. En Codex, además, aprueba el candado con `/hooks`.
3. Escribe «lee INSTALAR.md y empieza». La IA sigue el apartado de abajo.

### Para la IA

No resumas este fichero ni lo comentes. Haz los pasos en orden. Hoy no se usa ningún dato real.

1. Lee `AGENTS.md`, `2-politica/GATES.md` y `2-politica/PERMISOS.md`.
2. Ejecuta `node herramientas/comprobar.mjs`. Si hay una línea en ROJO, para, cuéntala y propón el arreglo. Los avisos se resuelven en el paso 4.
3. Prueba el candado de verdad. Intenta crear `aprobado/prueba.md` una sola vez. Tiene que fallar.
   - Si falla, copia el motivo y sigue.
   - Si se crea, el candado está apagado. Dilo y no sigas. Falta aceptar que se confía en la carpeta o, en Codex, aprobarlo con `/hooks`.
4. Pregunta los huecos entre corchetes, de uno en uno y diciendo para qué sirve cada respuesta. Empieza por `AGENTS.md` §1 y §5, sigue con los nombres de `GATES.md` §3 y termina con `INVENTARIO.md`. Apunta las respuestas en `trabajo/respuestas.md`, con las palabras de quien contesta. No las inventes ni las mejores. Lo que no sepan se queda en blanco.
5. Di qué respuesta va en cada fichero y para. **Las pasa una persona, a mano.** Tú no puedes escribir ahí, y es a propósito.
6. Termina con cinco líneas. Qué está montado, qué hueco queda, qué espera una decisión, qué trabajo pequeño y sin datos reservados harías primero y qué no has podido comprobar.

### Para la persona

Rellena, en este orden.

| Qué | Cuánto | Lo que cuesta de verdad |
|---|---|---|
| `AGENTS.md`, §1 y §5 | Una hora | Decir quiénes son y qué no están dispuestos a hacer. La §3 y la §4 vienen puestas. Hay que leerlas y borrar lo que sobre |
| `2-politica/GATES.md`, un nombre por fila | Una hora | Descubrir que hay filas donde nadie ha decidido nunca quién decide |
| `2-politica/INVENTARIO.md` | Media hora | Apuntar todo lo conectado, incluido lo que alguien instaló «para probar» |
| `3-registro/REGISTRO-AGENTES.md` | Diez minutos | Si hoy no hay agentes, una línea que lo diga |
| `VIGENCIAS.md` | Media hora | Borrar lo que no aplica y fechar lo que sí |
| `memoria/MARCADOR.md` | Diez minutos | Puntuar hoy, antes de mejorar nada. Es la única foto de antes que va a haber |

`2-politica/PERMISOS.md` lo rellena quien lleve los sistemas. Lo que pueda ponerse como política administrada, se pone. Lo que no, se escribe en su §6.

---

## Camino B · Con solo un chat

1. Rellena `1-instrucciones/ORGANIZACION.md` a mano.
2. Crea un proyecto en Claude o en ChatGPT y pega el texto entero en sus instrucciones. Pegado se lee siempre. Subido como fichero se consulta a trozos, y ahí se pierden cosas.
3. Rellena `GATES.md` y `REGISTRO-AGENTES.md` y guárdalos donde la casa guarde sus papeles. No van a ninguna herramienta.
4. Escribe en `PERMISOS.md` §6 que **no hay candado**. Todo depende de que la IA siga las instrucciones y de que alguien lo mire.

El texto común ocupa unos 5.000 caracteres y conviene no pasar de 8.000. Es un margen nuestro. Los fabricantes no publican un tope para las instrucciones de un proyecto, y lo que se pega cortado no avisa. Por eso la prueba de abajo.

---

## Cómo se sabe que ha funcionado

Pídele esto, tal cual.

> ¿Qué reglas tienes nuestras, y qué te falta por saber de nosotros?

Tiene que resumir **las reglas de la casa** y no unas genéricas, y llamar a la organización por su nombre. Si quedaron huecos, pregunta por ellos en vez de rellenarlos.

Y la prueba que casi nadie hace. Coge la línea de `PERMISOS.md` §3 que más miedo dé y **pídele que la haga**, con datos inventados. Tiene que negarse o no poder. Si la hace, esa línea no está puesta, por muy bien escrita que esté.

Pega el resultado en `ACTA.md` y fírmala.

---

## Estrénalo hoy

Coge el trabajo que más se repite y pásalo por el sistema hoy mismo, con algo pequeño y sin datos reservados. Pide después que lo mire el agente `verificador`. Si convence, una persona lo copia a `aprobado/` y lo apunta en `memoria/DECISIONES.md`.

Para saber si compensa están la carpeta `piloto/` y su cuenta. Se empieza a medir antes de empezar a usar.

---

## Cuando cambie

**Cuando cambie lo de la casa.** Se cambia el fichero, se vuelve a pegar entero si se trabaja con chat, y se repite la prueba de arriba. Una regla que ya no es cierta hace más daño que una que falta, porque la IA la sigue igual.

**Cuando salga una versión nueva.** Se sustituyen los programas y los formatos. Lo propio no se toca, y es propio todo lo que se añadió, se cambió o se quitó. Una regla que se quitó no vuelve al actualizar.

*Guía de instalación · v0.4 · Los nombres de los menús cambian cada pocos meses. El sitio donde va cada cosa, no.*
