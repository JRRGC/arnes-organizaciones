# El piloto

Sirve para saber si una tarea compensa con IA, con los números de la organización. Una sola tarea, que se pueda medir al menos cuatro veces sin IA y cuatro con ella. Cuatro es un mínimo práctico para que la media diga algo. No garantiza ningún resultado estadístico.

1. Rellena `condiciones.csv`, lo que está entre corchetes.
2. Mide primero sin IA. Una fila por vez en `medicion.csv`, con `con_ia` en `no`. Si esto se salta, después no hay con qué comparar.
3. Mide con IA, con `con_ia` en `si`. En `minutos_revisar` va lo que tarda la persona en revisar lo que hizo la IA, que es donde se va el tiempo.
4. `errores_dentro` son los que se encuentran al revisar. `errores_fuera`, los que llegan al cliente o al ciudadano.
5. Ejecuta `node herramientas/piloto.mjs piloto`. Si faltan filas de un lado, lo dice.

Decide antes de empezar qué resultado haría dejarlo, y escríbelo en `memoria/DECISIONES.md`. Después de ver los números siempre hay una razón para seguir.

`ejemplo/` trae datos inventados. Los ficheros se abren con una hoja de cálculo. Al guardar, deja CSV separado por punto y coma.
