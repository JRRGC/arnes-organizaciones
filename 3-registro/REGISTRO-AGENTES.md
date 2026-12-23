# Registro, qué agentes tenemos y de quién son

Un agente es una IA que además de contestar hace cosas. Lee ficheros, escribe, envía, llama a otros programas. Cuando alguien pregunta por uno, sea una auditoría, un cliente o quien sustituye a quien lo montó, la pregunta nunca es qué modelo usa. Es **quién responde de esto y qué podía hacer**.

---

## 1 · Ficha por agente

Una por cada agente en funcionamiento. Un agente sin ficha no está autorizado.

```
Nombre:            [cómo lo llamamos aquí]
Qué hace:          [una frase; si necesita tres, son tres agentes]
Dueño:             [persona, con nombre y puesto; no un departamento]
Quién lo usa:      [personas o equipo]
Actúa como:        [cuenta propia, o las credenciales de quién]
Qué alcanza:       [sistemas, carpetas, buzones, datos]
Qué NO puede:      [los límites de este, y qué los hace cumplir]
Decide o propone:  [propone / decide dentro de estos límites]
Quién lo comprueba:[quién, y no puede ser él mismo]
Datos personales:  [no / sí, cuáles, con qué base y dónde está su hoja]
Uso delicado:      [no / sí. Selección, notas, crédito, ayudas o cualquier decisión sobre alguien]
Nuestro papel:     [lo usamos / lo damos con nuestro nombre. Si es lo segundo, VIGENCIAS.md]
Alta:              [fecha]     Revisión: [fecha]     Última vez usado: [fecha]
Baja:              [fecha, y qué se hizo con sus accesos]
```

## 2 · Lo que hay hoy

| Agente | Qué hace | Dueño | Datos personales | Última vez usado | Próxima revisión |
|---|---|---|---|---|---|
| `[...]` | `[...]` | `[nombre]` | `[no o sí]` | `[fecha]` | `[fecha]` |

## 3 · Reglas de esta capa

1. **Un agente, un dueño, con nombre.** «El departamento» no responde de nada.
2. **Un propósito por agente.** El que hace de todo no se puede acotar ni auditar.
3. **Se da de alta antes de usarse.**
4. **Si toca datos de personas, se anota aquí, se rellena su hoja y se avisa a quien lleve protección de datos.** También «solo para probar». La hoja es `formatos/uso-con-datos.md` y dice dónde queda cada dato, cuánto tiempo y quién lo borra.
5. **La fecha de último uso se mira en la herramienta, no se pregunta.** Un agente que nadie usa se da de baja.
6. **Baja de verdad.** Se retiran accesos y credenciales y se escribe la fecha. Un agente apagado que conserva sus llaves sigue conectado.

## 4 · Lo que aquí no está resuelto

**La mayoría de los agentes no tienen identidad propia.** Actúan con las credenciales de una persona, así que en los registros del sistema todo aparece hecho por ella. Algunos fabricantes ya venden identidad por agente en sus planes de empresa. Si la organización tiene uno, se usa. Si no, esto es lo que hay que asumir.

- Quien presta sus credenciales carga con lo que se haga con ellas. Que lo sepa y lo acepte por escrito.
- El rastro dice **qué** se hizo y no **quién** lo decidió. Donde haya dinero o derechos de una persona, ahí no se pone todavía un agente.
- Una cuenta aparte para el agente, con lo mínimo, es mejor que la de una persona, aunque no sea una identidad de verdad.

---

*Capa 3 · registro · v0.4 · Dueño, `[nombre, de la dirección o responsable de IA]`.*
