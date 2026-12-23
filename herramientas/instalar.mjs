#!/usr/bin/env node
// Monta el arnés en una carpeta de trabajo nueva, con el candado puesto en Claude Code y en Codex.
//   node herramientas/instalar.mjs ../nuestra-carpeta
// No pisa nada. Si la carpeta existe y tiene algo dentro, para.
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ORIGEN = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const destino = process.argv[2] && resolve(process.argv[2])
const parar = (m) => { console.error(m); process.exit(2) }

if (!destino) parar('Di dónde. Por ejemplo, node herramientas/instalar.mjs ../nuestra-carpeta')
if (!existsSync(join(ORIGEN, '1-instrucciones', 'ORGANIZACION.md'))) parar('Esto se lanza desde la carpeta descargada, no desde una ya montada.')
if (!relative(ORIGEN, destino).match(/^\.\.|^[a-z]:/i)) parar('Elige una carpeta fuera de la descargada.')
if (existsSync(destino) && readdirSync(destino).length) parar(`${destino} no está vacía. No la toco.`)

const hacia = (a) => { const r = join(destino, a); mkdirSync(dirname(r), { recursive: true }); return r }
const copia = (de, a = de) => cpSync(join(ORIGEN, de), hacia(a), { recursive: true })
const escribe = (a, texto) => writeFileSync(hacia(a), texto)

for (const f of ['INSTALAR.md', 'ACTA.md', 'DOSSIER.md', 'VIGENCIAS.md', '2-politica', '3-registro', 'memoria', 'piloto', 'formatos']) copia(f)
for (const f of ['1-instrucciones/equipo-EJEMPLO.md', '1-instrucciones/agente-EJEMPLO.md', 'herramientas/comprobar.mjs', 'herramientas/piloto.mjs']) copia(f)

// Las instrucciones se escriben una vez, en AGENTS.md. CLAUDE.md solo apunta a ellas.
copia('1-instrucciones/ORGANIZACION.md', 'AGENTS.md')
escribe('CLAUDE.md', '@AGENTS.md\n')
copia('2-politica/candado/claude-settings.json', '.claude/settings.json')
copia('2-politica/candado/codex-hooks.json', '.codex/hooks.json')
copia('2-politica/candado/codex-config.toml', '.codex/config.toml')

// El verificador, en el formato de cada herramienta.
const verificador = readFileSync(join(ORIGEN, '1-instrucciones/verificador.md'), 'utf8').replace(/\r\n/g, '\n')
const [, cabecera, cuerpo] = verificador.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
const campo = (c) => JSON.stringify(cabecera.match(new RegExp(`^${c}: (.*)$`, 'm'))[1].trim())
escribe('.claude/agents/verificador.md', verificador)
escribe('.codex/agents/verificador.toml', `name = ${campo('name')}\ndescription = ${campo('description')}\ndeveloper_instructions = '''\n${cuerpo.trim()}\n'''\n`)

escribe('trabajo/LEEME.md', 'Aquí se trabaja. La IA lee y escribe en esta carpeta.\n')
escribe('aprobado/LEEME.md', 'Aquí está lo que ya aprobó una persona, con su nombre en memoria/DECISIONES.md. La IA lo lee y no lo cambia. Lo pone aquí una persona, a mano.\n')

console.log(`Montado en ${destino}`)
console.log('Falta lo que no puede hacer un programa.')
console.log('  1. Abre esa carpeta en Claude Code o en Codex y acepta que confías en ella. En Codex, además, aprueba el candado con /hooks.')
console.log('  2. Escribe «lee INSTALAR.md y empieza».')
