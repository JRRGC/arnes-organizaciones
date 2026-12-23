// El candado. Corre antes de cada escritura y de cada orden, fuera del modelo.
// Lo llaman Claude Code (.claude/settings.json) y Codex (.codex/hooks.json) con las mismas reglas.
// Salida 2 = frenado, y el motivo le llega a la IA. Si no entiende la acción o falla, también frena.
//
// LO QUE NO ES. No es una frontera de seguridad. Para el despiste y la prisa, no a quien quiera saltárselo.
//   - Lee la orden como texto. Un programa que arme el nombre de la carpeta a trozos se le escapa.
//   - No ve los conectores. En Claude Code los para la regla «ask» de mcp__*. En Codex no los para nada de aquí.
//   - Vive en la carpeta, y quien la abre puede quitarlo. Lo que nadie puede quitar es la política
//     administrada de la herramienta, que se explica en LEEME.md, al lado de este fichero.
import { readFileSync, realpathSync } from 'node:fs'
import { basename, dirname, isAbsolute, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const real = (r) => { try { return realpathSync.native(r) } catch { return null } }
const RAIZ = real(join(dirname(fileURLToPath(import.meta.url)), '..', '..'))

// ---- Lo que la IA lee y no cambia ----
// Si pudiera tocar su propio candado o sus propias reglas, serían una sugerencia.
const EN_LA_RAIZ = ['aprobado', '2-politica', '3-registro', 'herramientas', 'acta.md', 'memoria/decisiones.md', '.git']
const EN_CUALQUIER_SITIO = ['.claude', '.codex', '.mcp.json', 'agents.md', 'agents.override.md', 'claude.md', 'claude.local.md']
const CORTOS = /^(aproba|2-poli|3-regi|herram|decisi|claude|codex|mcp|agents)~\d/i // nombres cortos de Windows
const CLAVES = /^(\.env(?!\.example$)[.\w-]*|.*\.(pfx|p12|pem|key|kdbx|jks|keystore)|id_(rsa|ed25519|ecdsa|dsa))$/i
const CLAVES_TIPO = ['.env', '.env.local', '\u0001.pfx', '\u0001.p12', '\u0001.pem', '\u0001.key', 'id_rsa']

const conComodin = (t) => /[*?]/.test(t)
const casa = (t, nombre) => new RegExp(`^${t.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*+/g, '.*').replace(/\?/g, '.')}$`, 'i').test(nombre)
const igual = (t, nombre) => conComodin(t) ? casa(t, nombre) : t.toLowerCase() === nombre
const limpiar = (t) => t.replace(/::\$data$/i, '').replace(/(?<=[^.])[. ]+$/, '')

// La ruta se resuelve de verdad, con sus enlaces y sus rodeos, antes de compararla.
function trozosDe(ruta, desde) {
  let padre = isAbsolute(ruta) ? ruta : resolve(desde, ruta)
  const cola = []
  while (!real(padre) && dirname(padre) !== padre) { cola.unshift(basename(padre)); padre = dirname(padre) }
  const dentro = relative(RAIZ, join(real(padre) ?? padre, ...cola))
  return { fuera: dentro.startsWith('..') || isAbsolute(dentro), trozos: dentro.split(/[\\/]/).filter(Boolean).map(limpiar) }
}

export function reservado(ruta, desde = RAIZ) {
  const deWindows = process.platform === 'win32' ? ruta.replace(/^(?:\/mnt)?\/([a-z])\//i, '$1:/') : ruta
  const { fuera, trozos } = trozosDe(deWindows, desde)
  if (trozos.some((t) => CORTOS.test(t) || EN_CUALQUIER_SITIO.includes(t.toLowerCase()))) return true
  if (fuera || !trozos.length) return false
  if (conComodin(trozos[0]) && EN_CUALQUIER_SITIO.some((n) => casa(trozos[0], n))) return true
  return EN_LA_RAIZ.some((n) => n.split('/').every((parte, i) => trozos[i] !== undefined && igual(trozos[i], parte)))
}
const esClave = (ruta) => ruta.split(/[\\/]/).map(limpiar).some((t) =>
  CLAVES.test(t) || (conComodin(t) && !/^[*.]+$/.test(t) && CLAVES_TIPO.some((c) => casa(t, c))))

// ---- Órdenes que lanza una persona ----
const verbo = (p) => basename(p.replace(/^\\+/, '').replace(/\\/g, '/')).replace(/\.(exe|cmd)$/i, '').toLowerCase()
const alguno = (args, patron) => args.some((a) => patron.test(a))
const metodo = (args, opcion) => args.some((x, i) => opcion.test(x) && !/^(get|head)$/i.test(args[i + 1] ?? ''))
const PELIGRO = [
  [['rm'], (a) => alguno(a, /^(-\w*[rf]\w*|--(recursive|force).*)$/i), 'Borra de forma recursiva o forzada'],
  [['remove-item', 'ri', 'del', 'erase', 'rd', 'rmdir'], (a) => alguno(a, /^(-r\w*|-fo\w*|\/s|\/q)(:.*)?$/i), 'Borra de forma recursiva o forzada'],
  [['find'], (a) => alguno(a, /^-(delete|exec|execdir|ok)$/i), 'Borra o ejecuta sobre muchos ficheros a la vez'],
  [['git'], (a) => a.includes('push') && alguno(a, /^(--force.*|-\w*f\w*|--mirror|--delete|-d|\+.+)$/i), 'Reescribe o borra lo que ya está guardado fuera'],
  [['git'], (a) => a.includes('reset') && a.includes('--hard'), 'Tira trabajo sin guardar'],
  [['git'], (a) => a.includes('clean') && alguno(a, /^(-\w*f\w*|--force)$/i), 'Tira trabajo sin guardar'],
  [['git'], (a) => ['apply', 'am', 'restore'].includes(a[0]) || (a[0] === 'stash' && !['list', 'show'].includes(a[1])) || (a[0] === 'checkout' && alguno(a, /^(--|\.)$/)), 'Cambia o aparta ficheros por detrás del candado'],
  [['git'], (a) => a[0] === 'config' && !alguno(a, /^(--get.*|--list|-l|get|list)$/), 'Cambia la configuración de Git'],
  [['mv', 'move', 'move-item', 'mi', 'ren', 'rename-item', 'rni'], (a) => /^(\.[\\/])?memoria[\\/]?$/i.test(a.find((x) => !x.startsWith('-')) ?? ''), 'Cambia de sitio la memoria, donde están las decisiones'],
  [['eval', 'iex', 'invoke-expression'], () => true, 'Ejecuta una orden que no se ve'],
  [['curl'], (a) => alguno(a, /^(-\w*[dFT]([@=].*)?|-[dFT].*|--(data|json|form|upload-file).*)$/) || metodo(a, /^(-X|--request)$/) || alguno(a, /^(-X|--request=)(?!get$|head$)\w+$/i), 'Envía datos fuera'],
  [['wget'], (a) => alguno(a, /^--(post|body|method).*/i), 'Envía datos fuera'],
  [['invoke-restmethod', 'invoke-webrequest', 'irm', 'iwr'], (a) => alguno(a, /^-(b\w*|inf\w*|fo\w*)(:.*)?$/i) || metodo(a, /^-(m|me|met\w*|cu\w*)$/i) || alguno(a, /^-(m|me|met\w*|cu\w*):(?!get$|head$)/i), 'Envía datos fuera'],
  [['send-mailmessage', 'scp', 'sftp', 'rclone', 'ftp', 'ssh', 'nc', 'ncat', 'telnet'], () => true, 'Envía datos fuera'],
  [['claude', 'codex'], (a) => a[0] === 'mcp' && /^add/i.test(a[1] ?? ''), 'Conecta una herramienta nueva, y eso pasa antes por el inventario'],
]

const partir = (texto) => texto.match(/(?:"[^"]*"|'[^']*'|[^;|&\n"'])+/g) ?? []

function peligro(orden) {
  // Las comillas no salvan nada. «bash -c "rm -rf x"» se mira igual que «rm -rf x».
  // Y se parte dos veces, respetando las comillas y sin respetarlas, porque cada consola las lee a su manera.
  for (const texto of [orden, orden.replace(/`/g, '')])
    for (const trozo of [...texto.replace(/["']/g, '').split(/&&|\|\||[;|&\n]/), ...partir(texto).map((t) => t.replace(/["']/g, ''))]) {
      const palabras = trozo.split(/[\s(){}`]+/).filter(Boolean)
      for (let i = 0; i < palabras.length; i++)
        for (const [verbos, pasa, motivo] of PELIGRO)
          if (verbos.includes(verbo(palabras[i])) && pasa(palabras.slice(i + 1))) return motivo
    }
  return null
}

// ---- Órdenes que nombran algo reservado ----
// Una lista de lo que escribe siempre se queda corta. Aquí solo pasa lo que se sabe que lee.
const LEE = ['get-content', 'gc', 'cat', 'type', 'more', 'head', 'tail', 'get-childitem', 'gci', 'ls', 'dir', 'test-path', 'resolve-path', 'get-item', 'get-filehash', 'select-string', 'sls', 'findstr', 'grep', 'rg', 'wc', 'diff', 'compare-object', 'select-object', 'measure-object', 'out-string', 'echo', 'write-output', 'write-host']
const GIT_LEE = ['status', 'diff', 'log', 'show', 'add', 'commit']
const COPIA = ['cp', 'copy', 'copy-item']
const PROGRAMAS = /^(\.[\\/])?herramientas[\\/](comprobar|piloto)\.mjs$/i
const palabrasDe = (t) => [...t.matchAll(/(?:"[^"]*"|'[^']*'|[^\s"'])+/g)].map((m) => m[0].replace(/["']/g, ''))

// Todo lo que en la orden podría ser una ruta, con comillas y sin ellas.
const rutasDe = (orden) => [...new Set([...palabrasDe(orden), ...orden.replace(/["'`]/g, '').split(/\s+/)]
  .flatMap((p) => [p, ...p.split(/[=,;|&(){}<>`@'"]+/)]).filter(Boolean))]
// «cd trabajo && cp a ../aprobado» no se resuelve bien desde la raíz, así que se prueba también sin los puntos.
const nombraReservado = (ruta, desde) => reservado(ruta, desde) || reservado(ruta.replace(/^(\.{1,2}[\\/])+/, ''))
// «cp trabajo/ACTA.md .» no nombra el acta buena, y la pisa. Por el nombre se sabe que hay que mirar mejor.
const TOCAYO = /(^|[\\/])(acta\.md|decisiones\.md|aprobado|2-politica|3-registro|herramientas)[\\/]?$/i
const ultimo = (ruta) => ruta.split(/[\\/]/).filter(Boolean).at(-1) ?? ''

function soloLee(orden, desde) {
  const limpia = orden.replace(/\d?>\s*(\$null|\/dev\/null|nul)\b/gi, ' ').replace(/2>&1/g, ' ')
  if (/[`(){}$]/.test(limpia)) return false // sustituciones, bloques y variables pueden esconder otra orden
  if (/\\["']/.test(limpia) || /["']/.test(limpia.replace(/"[^"]*"|'[^']*'/g, ''))) return false // comillas escapadas o sin cerrar
  return partir(limpia).filter((p) => p.trim()).every((parte) => {
    const [cuerpo, ...destinos] = parte.split(/\d?>{1,2}/)
    if (destinos.some((d) => { const r = palabrasDe(d); return r.length !== 1 || nombraReservado(r[0], desde) })) return false
    const [que, ...args] = palabrasDe(cuerpo)
    if (!que) return false
    const v = verbo(que)
    if (LEE.includes(v)) return !alguno(args, /^--(pre|output)/i)
    if (v === 'find') return !alguno(args, /^-(f(print|ls)|ok)/i) // -delete y -exec ya los niega la lista de arriba
    if (v === 'sed') return args[0] === '-n' && /^\d+(,\d+)?p$/.test(args[1] ?? '') && !args.slice(2).some((a) => a.startsWith('-'))
    if (v === 'pandoc') {
      const o = args.indexOf('-o')
      return o > 0 && Boolean(args[o + 1]) && !nombraReservado(args[o + 1], desde) && args.filter((a) => a.startsWith('-')).length === 1
    }
    if (v === 'git') return GIT_LEE.includes(args[0]) && !alguno(args, /^(--output.*|-o.*|--ext-diff|--textconv)$/i)
    if (v === 'node') return PROGRAMAS.test(args[0] ?? '') && !args.slice(1).some((a) => nombraReservado(a, desde))
    if (!COPIA.includes(v) || alguno(args, /^-(?!(p|pa\w*|des\w*|t|r|re\w*)$)/i)) return false
    const i = args.findIndex((a) => /^-(des\w*|t)$/i.test(a))
    const sueltos = args.filter((a) => !a.startsWith('-'))
    const destino = i >= 0 ? args[i + 1] : sueltos.at(-1)
    return sueltos.length >= 2 && Boolean(destino) && !nombraReservado(destino, desde)
      && !sueltos.some((a) => a !== destino && nombraReservado(`${destino}/${ultimo(a)}`, desde))
  })
}

const NO_CAMBIA = 'Eso se lee y no se cambia desde aquí. Es lo aprobado, la política, el registro o las instrucciones, y lo cambia una persona, a mano. Si es un documento, cópialo a trabajo/ y sigue ahí.'

export function juzgar({ tool_name: herramienta = '', tool_input: entrada = {}, cwd } = {}) {
  const desde = (cwd && real(cwd)) || RAIZ
  // Una línea partida con \ o con ` es una sola orden.
  const orden = [entrada.command ?? ''].flat().join(' ').replace(/[\\`]\r?\n/g, ' ')
  const parche = [...orden.matchAll(/^\s*\*\*\* (?:(?:Add|Update|Delete) File|Move to): (.+)$/gm)].map((m) => m[1].trim())
  const escribe = /^(edit|write|multiedit|notebookedit|apply_patch)$/i.test(herramienta)
  if (escribe || parche.length) {
    const rutas = parche.length ? parche : [entrada.file_path ?? entrada.notebook_path ?? '']
    if (rutas.includes('')) return 'La escritura no dice qué fichero toca.'
    if (rutas.some(esClave)) return 'Ese fichero guarda claves o certificados. No se escribe desde aquí.'
    if (rutas.some((r) => reservado(r, desde))) return NO_CAMBIA
    if (escribe) return null
    // Un parche metido en una orden no libra al resto de la orden, que se mira abajo.
  }
  if (!orden) return 'No reconozco esa acción.'
  const motivo = peligro(orden)
  if (motivo) return `${motivo}. Esto lo lanza una persona, no la IA.`
  const rutas = rutasDe(orden)
  if (rutas.some(esClave)) return 'La orden toca claves o certificados.'
  if ((reservado(desde) || rutas.some((r) => nombraReservado(r, desde) || TOCAYO.test(r))) && !soloLee(orden, desde)) return NO_CAMBIA
  return null
}

if (process.argv[1] && basename(process.argv[1]) === 'candado.mjs') {
  let motivo
  try { motivo = juzgar(JSON.parse(readFileSync(0, 'utf8'))) } catch (e) { motivo = `No he podido leer la acción (${e.message}).` }
  if (motivo) { process.stderr.write(`Candado. ${motivo}\n`); process.exit(2) }
}
