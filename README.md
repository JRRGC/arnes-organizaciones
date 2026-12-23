# El arnés de una organización

Lo que una empresa o una administración monta antes de trabajar en serio con inteligencia artificial. Quién decide qué, qué no puede pasar, qué agentes hay y de quién son, cómo se sabe que un trabajo está hecho y qué se aprende de cada error.

Son textos que se rellenan y unos pocos programas pequeños que se ejecutan en el propio ordenador. Se empieza por [INSTALAR.md](INSTALAR.md) y lleva una mañana.

---

## Las tres capas

Son tres y no una porque cada una tiene un dueño distinto y falla de una manera distinta.

| | Qué es | De quién | Cómo falla |
|---|---|---|---|
| **1 · Instrucciones** | Cómo trabajamos y qué no hacemos | De cada equipo, sobre un texto común | Se ignora sin avisar |
| **2 · Política** | Lo que está impedido, no pedido | De sistemas o de seguridad | Se escribe y no se aplica |
| **3 · Registro** | Qué agentes hay y quién responde de cada uno | De la dirección | No se rellena hasta que alguien pregunta |

La capa 1 se lee y la capa 2 sujeta. **Lo que cueste una entrega, un cliente o una sanción no puede vivir solo en la capa 1.**

## Qué hay aquí

```
INSTALAR.md         se empieza aquí
1-instrucciones/    ORGANIZACION.md, el texto común · equipo y agente, de ejemplo
                    verificador.md, el agente que comprueba y no corrige
2-politica/         GATES.md, quién decide qué
                    PERMISOS.md, lo que no se puede · INVENTARIO.md, lo conectado
                    candado/, el programa que frena
3-registro/         REGISTRO-AGENTES.md, quién responde de cada agente
memoria/            LECCIONES.md · DECISIONES.md · MARCADOR.md
herramientas/       instalar, comprobar y piloto
piloto/             la cuenta de si compensa, con un ejemplo inventado
formatos/           media página por uso con datos · hoja del incidente · diez casos
VIGENCIAS.md        las fechas de las normas, en un solo sitio
DOSSIER.md          qué enseñar a quien tiene que fiarse
ACTA.md             nada arranca sin esto firmado
```

## Los programas

| Programa | Qué hace |
|---|---|
| `herramientas/instalar.mjs` | Monta la carpeta de trabajo con todo en su sitio |
| `herramientas/comprobar.mjs` | Dice si está bien montada y prueba el candado |
| `herramientas/piloto.mjs` | Hace la cuenta de si una tarea compensa |
| `2-politica/candado/candado.mjs` | Frena la acción antes de que ocurra, en Claude Code y en Codex |

No instalan nada en el sistema, no salen a internet y se leen en un rato. Necesitan [Node](https://nodejs.org). Los límites del candado están en su [LEEME](2-politica/candado/LEEME.md), y conviene leerlos antes de fiarse.

## Para quién es

Para la organización que no tiene un equipo dedicado a la IA. Una pyme, un ayuntamiento pequeño, un área dentro de una casa grande. A quien tenga un departamento entero le servirá el esqueleto y le sobrarán explicaciones.

## Qué no es

- **No es cumplimiento normativo.** `VIGENCIAS.md` dice qué mirar. No certifica nada ni sustituye a quien asesora.
- **No es una frontera de seguridad.** El candado para el despiste y la prisa, no a quien quiera saltárselo.
- **No promete resultados.** Promete que, cuando algo salga mal, se sabrá quién decidió qué, y que ese error acabará en una regla.

## Lo que todavía no resuelve

- **La identidad propia de cada agente.** En casi todas las herramientas, los agentes actúan con las credenciales de una persona (`REGISTRO-AGENTES.md` §4).
- **La IA que la gente usa por su cuenta.** Ninguna política administrada la alcanza (`PERMISOS.md` §6).
- **Cuánta comprensión se pierde al delegar.** No lo medimos porque no sabemos hacerlo bien (`MARCADOR.md`).
- **Una organización real.** Se ha probado contra una inventada. Los programas se han probado en Windows.

---

*v0.3 · Acompaña al libro «Este libro no se lee, se instala. El arnés corporativo», donde se cuenta la prueba y lo que salió mal en ella. Los textos tienen licencia CC BY 4.0 y los programas, MIT. Hermano del [arnés universitario](https://github.com/JRRGC/arnes-universitario), que hace lo mismo para una persona que estudia.*
