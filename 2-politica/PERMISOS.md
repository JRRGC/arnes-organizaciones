# Permisos — lo que no se puede desactivar

La diferencia entre esta página y `GATES.md`: aquello dice quién decide, esto **impide**. Si una guarda solo existe en un documento que hay que acordarse de leer, en la práctica no existe.

Está medido, y es el hallazgo que sostiene toda esta capa: la misma regla escrita en un archivo que se consulta a demanda disparó **0 de 6 veces**; movida al archivo que siempre se carga, **4 de 5**. Lo que cueste una entrega vive donde no se pueda saltar.

> **Regla de esta capa: si falla, cierra.** Ante un error de configuración, una regla mal escrita o una duda del sistema, la respuesta es **denegar**, nunca permitir. Un permiso que degrada a «abierto» cuando algo falla es peor que no tenerlo, porque nadie se entera.

---

## 1 · Quién manda aquí

Dueño de esta capa: `[rol — sistemas, seguridad o quien haga sus veces]`.

**Nadie por debajo puede desactivar esto**, ni por accidente ni con prisa, ni el día de la entrega. Si alguien necesita una excepción, se pide y queda escrita en la §5. Una excepción concedida por WhatsApp no es una excepción: es un agujero.

En una organización pequeña, este rol y el que decide en `GATES.md` pueden ser la misma persona. Lo que no puede pasar es que **no sea nadie**.

## 2 · Dónde vive

Según la herramienta:

- **Herramientas de escritorio o web con administración** (planes de empresa): en los ajustes administrados de la organización, no en la configuración de cada persona.
- **Herramientas de programación con agentes**: en el archivo de ajustes administrados que la herramienta no deja anular al usuario.
- **Si no hay administración posible**: entonces esta capa **no existe**, por mucho que se escriba. Se anota así en la §6 y se asume que aquí se depende de la buena voluntad. Es una respuesta honesta; fingir lo contrario, no.

## 3 · Lo que nunca se permite

Vienen puestas. Se pueden ampliar; quitar una exige escribir por qué en la §5.

1. **Salida de datos personales** hacia cualquier herramienta o servicio fuera del inventario.
2. **Acceso a los sistemas donde viven los datos de clientes o administrados** sin que una persona lo pida en ese momento.
3. **Borrado o modificación irreversible** de registros, archivos o correo.
4. **Envío de nada al exterior** —correo, mensaje, publicación, formulario— sin confirmación de una persona en ese mismo momento. La aprobación no se hereda de ayer.
5. **Pagos, transferencias, pedidos y firmas.** Aquí no hay excepción que valga.
6. **Instalar o conectar herramientas y servicios nuevos** que no estén en `INVENTARIO.md`.
7. `[lo nuestro]`

## 4 · Lo que se permite y con qué límite

| Se permite | Con el límite de | Quién lo revisa |
|---|---|---|
| Leer `[qué carpetas, qué sistemas]` | `[solo lectura / solo estas carpetas]` | `[rol]` |
| Escribir en `[dónde]` | `[borradores, no definitivos]` | `[rol]` |
| Buscar en internet | `[dominios permitidos, si aplica]` | `[rol]` |
| `[...]` | `[...]` | `[rol]` |

**Esa última fila es plantilla, no un permiso real.** Al instalar, se rellena con el siguiente permiso que haga falta, o se borra. Una fila con los corchetes puestos que se queda así no es un hueco pendiente: es una instalación a medias — la regla de la cabecera del canónico («lo que esté entre corchetes, pregúntalo, no lo dejes») vale también aquí.

**El criterio es el mínimo que hace falta para el trabajo**, no el máximo que no molesta. Un permiso que se concede «por si acaso» se descubre el día del incidente.

## 5 · Excepciones vivas

Toda excepción lleva: qué se permite, a quién, por qué, **hasta cuándo** y quién la concedió. Sin fecha de caducidad no se concede — las excepciones sin fecha no se retiran nunca.

| Qué | A quién | Por qué | Hasta | Quién la dio |
|---|---|---|---|---|
| `[...]` | `[...]` | `[...]` | `[fecha]` | `[nombre]` |

## 6 · Lo que esta capa no cubre

Aquí se escribe lo que sabemos que no estamos controlando. Es la sección más incómoda y la más útil.

- **La IA que usa la gente por su cuenta**, en su móvil o en su cuenta personal. Ninguna política administrada la alcanza. Se combate con formación y con que la herramienta buena sea la más cómoda, no con una prohibición que nadie puede comprobar.
- **Los textos que entran desde fuera** —un correo, un PDF, una página web— pueden traer instrucciones dirigidas a la IA. No hay filtro fiable contra eso. Lo que protege es que la IA no pueda hacer sola nada de la §3, venga la orden de donde venga.
- `[lo que sepamos que no cubrimos]`

---

*Capa 2 · política administrada · v0.2 · Dueño: `[rol]`. Se revisa cuando entre una herramienta nueva, cuando cambie quién tiene acceso a qué, y después de cada incidente.*
