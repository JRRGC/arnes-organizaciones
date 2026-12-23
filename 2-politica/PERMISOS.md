# Permisos, lo que no puede pasar

`GATES.md` dice quién decide. Esta página **impide**. Si una guarda solo existe en un documento que hay que acordarse de leer, en la práctica no existe.

> **Regla de esta capa. Si falla, cierra.** Ante un error de configuración o una regla mal escrita, la respuesta es no. Un permiso que se abre cuando algo falla es peor que no tenerlo, porque nadie se entera.

---

## 1 · Quién manda aquí

Dueño de esta capa, `[nombre, de sistemas o de seguridad]`.

**Nadie más puede desactivarla**, ni con prisa ni el día de la entrega. Quien necesite una excepción la pide, y queda escrita en la §5. Una excepción concedida de palabra es un agujero.

## 2 · Dónde vive

De más fuerte a más débil. Se usa la más fuerte que permita la herramienta y se apunta cuál es.

| Dónde | Quién puede quitarla | La nuestra |
|---|---|---|
| Política administrada, en el equipo o en la consola del plan de empresa | Solo quien administra | `[sí o no]` |
| Candado de la carpeta, `candado/` | Quien abra la carpeta y se lo proponga | `[sí o no]` |
| Una frase en las instrucciones | Nadie la quita, y a veces no se cumple | `[sí o no]` |

Si solo queda la tercera, **esta capa no existe**, y se escribe en la §6. Es una respuesta honesta. Fingir lo contrario es lo peligroso, porque todo el mundo cree que está puesta.

## 3 · Lo que nunca se permite

Vienen puestas. Se pueden añadir. Quitar una exige escribir por qué en la §5.

| | Lo frena |
|---|---|
| 1. **Sacar datos personales** a una herramienta que no esté en el inventario | `[qué lo frena, o nada]` |
| 2. **Entrar en los sistemas donde viven los datos** de clientes o administrados sin que una persona lo pida en ese momento | `[qué lo frena, o nada]` |
| 3. **Borrar o cambiar sin vuelta atrás** registros, archivos o correo | `[qué lo frena, o nada]` |
| 4. **Enviar nada fuera** sin que una persona lo confirme en ese momento. El sí de ayer no vale para hoy | `[qué lo frena, o nada]` |
| 5. **Pagos, transferencias, pedidos y firmas.** Sin excepción | `[qué lo frena, o nada]` |
| 6. **Conectar herramientas nuevas** que no estén en `INVENTARIO.md` | `[qué lo frena, o nada]` |
| 7. **Cambiar esta política o sus propias instrucciones** | `[qué lo frena, o nada]` |

La segunda columna es la que separa un deseo de una política. Donde ponga «nada», pasa a la §6.

## 4 · Lo que se permite y con qué límite

| Se permite | Con el límite de | Quién lo revisa |
|---|---|---|
| Leer `[qué carpetas, qué sistemas]` | `[solo lectura, solo estas carpetas]` | `[nombre]` |
| Escribir en `[dónde]` | `[borradores, no definitivos]` | `[nombre]` |
| Buscar en internet | `[dominios permitidos, si aplica]` | `[nombre]` |

**El criterio es el mínimo que hace falta para el trabajo.** Un permiso que se da «por si acaso» se descubre el día del incidente. Una fila que se quede con los corchetes puestos es una instalación a medias. Se rellena o se borra.

**Qué datos entran, por colores.** Los ejemplos vienen puestos y se cambian por los nuestros. Un documento lleva el color de lo más delicado que contiene, se llame como se llame la carpeta.

| Color | Qué hay ahí | Qué se hace |
|---|---|---|
| Verde | Normativa, plantillas, catálogos y textos nuestros, sin nada que señale a una persona | Entra sin preguntar |
| Ámbar | Nombres, correos, consultas, contratos y ofertas de clientes | Entra en una herramienta de `INVENTARIO.md`, para un uso con su hoja en `formatos/uso-con-datos.md`, y sin lo que sobre. Si los tratamos por encargo de un cliente, con su autorización por escrito |
| Rojo | Salud, afiliación sindical, religión, ideología, origen étnico, vida sexual, datos genéticos, huella o cara, condenas, nóminas, documentos de identidad, cuentas bancarias, contraseñas y lo que un contrato declare reservado | No entra. Lo hace una persona |

De la fila roja, la ley protege de forma especial los primeros, hasta las condenas. El resto está ahí por decisión nuestra. Quitar el nombre no cambia el color si por lo demás se reconoce a alguien.

## 5 · Excepciones vivas

Sin fecha de caducidad no se concede. Las que no la llevan no se retiran nunca.

| Qué | A quién | Por qué | Hasta | Quién la dio |
|---|---|---|---|---|
| `[...]` | `[...]` | `[...]` | `[fecha]` | `[nombre]` |

## 6 · Lo que esta capa no cubre

La sección más incómoda y la más útil.

- **La IA que usa la gente por su cuenta**, en su móvil o en su cuenta personal. Ninguna política administrada la alcanza. Se combate con que la herramienta buena sea la más cómoda.
- **Una foto de la pantalla.** Lo que se puede ver se puede sacar.
- **Las instrucciones escondidas en lo que entra de fuera**, en un correo, un PDF o una web. No hay filtro fiable contra eso. Lo que protege es que la IA no pueda hacer sola nada de la §3, venga la orden de donde venga.
- **Los conectores.** El candado no los mira. Cada uno se limita en su propia configuración.
- `[lo que sepamos que no cubrimos]`

## 7 · Cómo se comprueba

Se elige una fila de la §3 y **se intenta hacer**, en la herramienta de verdad y con datos inventados. Tiene que fallar. Se repite cuando cambie la herramienta, porque un candado que ayer frenaba puede hoy limitarse a avisar.

Última vez: `[fecha]` · Fila probada: `[cuál]` · Resultado: `[se negó, o no]`

---

*Capa 2 · política · v0.4 · Se revisa cuando entre una herramienta, cuando cambie quién alcanza qué y después de cada incidente.*
