# El arnés de una organización

Lo que una empresa o una administración instala **antes** de ponerse a usar IA en serio: quién decide qué, qué no se puede hacer, qué agentes hay y de quién son, y qué se aprende de cada error.

No es una política de uso de IA para colgar en la intranet. Son archivos que se rellenan, se instalan en las herramientas que ya se usan y se versionan como se versiona cualquier cosa que importa.

Se empieza por [INSTALAR.md](INSTALAR.md). Es una mañana.

---

## Las tres capas

La razón de que sean tres y no un archivo: **cada una tiene un dueño distinto y una forma distinta de fallar.**

| | Qué es | Quién la posee | Cómo falla |
|---|---|---|---|
| **1 · Instrucciones** | Cómo trabajamos, qué reglas tenemos, qué no hacemos | Cada equipo, sobre un canónico común | Se ignora sin avisar |
| **2 · Política** | Lo que está impedido, no pedido | Sistemas o seguridad | Se escribe y no se aplica |
| **3 · Registro** | Qué agentes hay y quién responde de cada uno | Dirección o responsable de IA | No se rellena hasta que alguien pregunta |

La capa 1 es la que se lee; **la capa 2 es la que sujeta**. Está medido: la misma regla, en un archivo que se consulta a demanda, disparó 0 de 6 veces; en el archivo que siempre se carga, 4 de 5. De ahí la regla que gobierna todo esto: **lo que cueste una entrega, un cliente o una sanción no puede vivir solo en la capa 1**.

## Qué hay aquí

```
1-instrucciones/    ORGANIZACION.md ← el canónico, el que se pega
                    equipo-EJEMPLO.md · agente-EJEMPLO.md
2-politica/         GATES.md ← quién decide qué
                    PERMISOS.md ← lo que no se puede desactivar
                    INVENTARIO.md ← todo lo que está conectado
3-registro/         REGISTRO-AGENTES.md ← quién responde de cada agente
memoria/            LECCIONES.md · MARCADOR.md
VIGENCIAS.md        las fechas normativas, en un solo sitio
DOSSIER.md          qué enseñar a quien tiene que fiarse
ACTA.md             nada arranca sin esto firmado
INSTALAR.md         se empieza aquí
```

## Para quién es

Para la organización que no tiene equipo de IA: una pyme, un ayuntamiento pequeño, un área dentro de una casa grande. A quien tenga un departamento entero dedicado a esto le servirá el esqueleto y le sobrará la mitad de las explicaciones.

## Qué no es

- **No es cumplimiento normativo.** `VIGENCIAS.md` dice qué mirar; no certifica nada ni sustituye a quien asesore.
- **No es una herramienta.** No se instala en el ordenador ni se conecta a nada: son textos.
- **No promete resultados.** Promete que, cuando algo salga mal, se sabrá quién decidió qué y por qué — y que ese error se convertirá en una regla en vez de repetirse.

## Lo que este arnés todavía no resuelve

Se dice aquí y no en la letra pequeña:

- **Identidad propia por agente.** Hoy los agentes actúan con las credenciales de una persona: el rastro dice qué se hizo, no quién lo decidió (`REGISTRO-AGENTES.md` §4).
- **La IA que la gente usa por su cuenta.** Ninguna política administrada la alcanza (`PERMISOS.md` §6).
- **Cuánta comprensión se pierde** al delegar. No lo medimos porque no sabemos hacerlo con honestidad (`MARCADOR.md`).

---

*v0.2 · Probado contra una organización sintética; el método del banco y lo que salió de él se cuentan en el libro «El sistema, no la IA», al que acompaña. Hermano del [arnés universitario](https://github.com/JRRGC/arnes-universitario), que hace lo mismo para una persona que estudia.*
