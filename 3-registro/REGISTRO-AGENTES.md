# Registro — qué agentes tenemos y de quién son

Un agente sin dueño con nombre no es un agente: es algo que pasa en la organización.

Esta capa es la que más se salta y la que primero se echa de menos. Cuando alguien pregunta —una auditoría, un cliente, un juez, o el que sustituya al que lo montó— la pregunta nunca es «¿qué modelo usan?». Es **«¿quién responde de esto y qué podía hacer?»**.

---

## 1 · Ficha por agente

Se copia una por cada agente en funcionamiento. Un agente que no tiene ficha, no está autorizado.

```
Nombre:            [cómo lo llamamos aquí]
Qué hace:          [una frase; si necesita tres, son tres agentes]
Dueño:             [persona, con nombre y puesto — no un departamento]
Quién lo usa:      [personas o equipo]
Qué alcanza:       [sistemas, carpetas, buzones, datos]
Qué NO puede:      [los límites concretos de este, no los generales]
Decide o propone:  [propone / decide dentro de estos límites: ...]
Datos personales:  [no / sí — y entonces: qué datos y con qué base]
Alta:              [fecha]     Revisión:  [fecha de la próxima]
Baja:              [fecha, cuando toque, y qué se hizo con lo suyo]
```

## 2 · Lo que hay hoy

| Agente | Qué hace | Dueño | Datos personales | Próxima revisión |
|---|---|---|---|---|
| `[...]` | `[...]` | `[nombre]` | `[no/sí]` | `[fecha]` |

## 3 · Reglas de esta capa

1. **Un agente, un dueño, con nombre.** «El departamento» no responde de nada: responde una persona.
2. **Un propósito por agente.** El que hace de todo no se puede auditar ni acotar; se parte.
3. **Dado de alta antes de usarse.** Un agente que lleva meses funcionando y aparece en el registro después, dice de la organización algo peor que no tenerlo.
4. **Si toca datos de personas, se anota aquí y se avisa a quien lleve protección de datos.** Sin excepción, aunque sea «solo para probar».
5. **Baja de verdad:** se retiran accesos y credenciales, y se escribe la fecha. Un agente «apagado» que conserva sus llaves sigue conectado.

## 4 · Lo que aquí no está resuelto

Se dice y no se disimula: **hoy no hay una forma sencilla de que cada agente tenga identidad propia** en la mayoría de herramientas de una organización mediana. Los agentes actúan con las credenciales de una persona, así que en el registro del sistema todo aparece hecho por ella.

Consecuencias que hay que asumir mientras dure:

- Quien presta sus credenciales carga con lo que se haga con ellas. Que lo sepa y lo acepte por escrito.
- El rastro dice **qué** se hizo, no **quién** lo decidió. Si eso no basta para el caso —porque hay dinero o derechos de por medio—, ahí no se pone un agente todavía.

Esta sección se reescribe cuando cambie, y va a cambiar: es la pieza más movida de todo el arnés.

---

*Capa 3 · identidad y registro · v0.1 · Dueño: `[rol — comité, responsable de IA o dirección]`. Es la única capa que exige que exista alguien nombrado antes de escribir la primera línea.*
