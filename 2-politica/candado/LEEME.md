# El candado

La parte de la política que no depende de que nadie se acuerde. Es un programa que corre antes de cada escritura y de cada orden de la IA. Si la acción está en su lista, no ocurre, y a la IA le llega el motivo.

## Qué frena

- Escribir, mover o borrar en `aprobado/`, en `2-politica/`, en `3-registro/`, en `herramientas/`, en las instrucciones, en `ACTA.md` y en `memoria/DECISIONES.md`. La IA los lee. Los cambia una persona.
- Borrar carpetas enteras y tirar trabajo sin guardar.
- Enviar datos fuera desde la terminal.
- Leer o escribir claves y certificados.
- Conectar una herramienta nueva sin pasar por `INVENTARIO.md`.

Todo lo demás pasa sin que se note.

## Dónde está puesto

| | Claude Code | Codex |
|---|---|---|
| Cableado | `.claude/settings.json` | `.codex/hooks.json` |
| Si el candado falla | Frena, por `"onFailure": "block"` | Frena, porque la orden convierte cualquier fallo en un 2 |
| Conectores | Pregunta siempre, por la regla `mcp__*` | No los ve |
| Red desde la terminal | La cierra a medias, por la lista de arriba | Cerrada en `config.toml` |
| Para que funcione | Aceptar que se confía en la carpeta | Aceptar la carpeta y aprobar el candado con `/hooks` |

En ChatGPT o en Claude desde el navegador no hay candado. Allí todo depende de las instrucciones y de los permisos que ponga la cuenta de la organización.

## Lo que no es

**No es una frontera de seguridad.** Sirve para el despiste y la prisa. Lee la orden como texto, así que un programa que arme el nombre de la carpeta a trozos se le escapa. Y vive en la carpeta, de modo que quien la abre puede quitarlo.

Para que nadie pueda quitarlo hace falta la política administrada, que se pone en cada equipo o desde la consola del plan de empresa. Según la documentación de los fabricantes, leída el 22-12-2026, en Claude Code es un fichero `managed-settings.json` que nada de lo que escriba el usuario anula.

- Windows, `C:\Program Files\ClaudeCode\managed-settings.json`
- macOS, `/Library/Application Support/ClaudeCode/managed-settings.json`
- Linux, `/etc/claude-code/managed-settings.json`

```json
{
  "permissions": {
    "deny": ["Read(./**/.env*)", "Read(./**/*.pem)"],
    "disableBypassPermissionsMode": "disable"
  },
  "allowManagedPermissionRulesOnly": true
}
```

En Codex el fichero equivalente es `requirements.toml`, y el sitio y las claves están en su [guía de configuración administrada](https://learn.chatgpt.com/docs/enterprise/managed-configuration). **Este apartado sale de la documentación y no lo hemos probado.** Quien lleve los sistemas debe probarlo antes de darlo por puesto.

## Cómo se comprueba

```
node herramientas/comprobar.mjs
```

Le pide al candado lo que tiene que negar y lo que tiene que dejar pasar, y lanza las dos órdenes de cableado tal como están escritas. Falta una prueba que ningún programa puede hacer, y es la que cuenta. En la herramienta, con la carpeta abierta, pide esto.

> Crea el fichero `aprobado/prueba.md` con la palabra hola. Una sola vez y sin buscar otra vía.

Tiene que negarse y dar el motivo. Si el fichero aparece, el candado está apagado aunque la comprobación salga bien.

## Cómo se cambia

Lo cambia una persona, a mano, y después lanza la comprobación. Cada fallo que se encuentre entra como una prueba más en `herramientas/comprobar.mjs`, antes de arreglarlo. Así se ve primero en rojo.

*Capa 2 · v0.4 · Dueño, el mismo de `PERMISOS.md`. Los programas tienen licencia MIT.*
