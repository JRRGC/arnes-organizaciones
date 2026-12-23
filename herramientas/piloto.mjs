#!/usr/bin/env node
// La cuenta de si compensa. Una sola tarea, medida sin IA y con IA.
//   node herramientas/piloto.mjs piloto            el piloto de la casa
//   node herramientas/piloto.mjs piloto/ejemplo    el ejemplo inventado del libro
// Separa tres cosas que se confunden, el tiempo ahorrado, las horas que quedan libres y el dinero.
// Los umbrales para seguir o dejarlo son un criterio, no una norma. Se cambian si hay otros mejores.
import { readFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const MINIMO = 4 // veces de cada lado. Mínimo práctico para que la media diga algo, no una prueba estadística

function tabla(ruta) {
  const [cab, ...filas] = readFileSync(ruta, 'utf8').replace(/^\uFEFF/, '').split(/\r?\n/).filter((l) => l.trim())
  const campos = cab.split(';').map((c) => c.trim().toLowerCase())
  return filas.map((l) => Object.fromEntries(l.split(';').map((v, i) => [campos[i], v.trim()])))
}
const numero = (v, que) => {
  const t = String(v ?? '')
  if (t.startsWith('[')) throw new Error('rellena antes lo que está entre corchetes en condiciones.csv')
  const n = Number(t.replace(',', '.'))
  if (t === '' || Number.isNaN(n)) throw new Error(`falta un número en ${que}`)
  return n
}
const media = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length
const r1 = (x) => String(Math.round(x * 10) / 10).replace('.', ',')

export function cuenta(carpeta) {
  const c = Object.fromEntries(tabla(join(carpeta, 'condiciones.csv')).map((f) => [f.dato, f.valor]))
  const filas = tabla(join(carpeta, 'medicion.csv'))
  const rara = filas.find((f) => !/^(s[ií]|no)$/i.test(f.con_ia ?? ''))
  if (rara) throw new Error(`con_ia tiene que ser «si» o «no» en la fila de ${rara.fecha}`)
  const campo = (f, k) => numero(k === 'minutos_hacer' ? f[k] : f[k] || 0, `${k}, en la fila de ${f.fecha}`)
  const vez = (f) => campo(f, 'minutos_hacer') + campo(f, 'minutos_revisar')
  const sin = filas.filter((f) => /^no$/i.test(f.con_ia)), con = filas.filter((f) => !/^no$/i.test(f.con_ia))
  const r = { tarea: c.tarea, sin: sin.length, con: con.length }
  for (const k of ['veces_al_mes', 'valor_hora', 'mantenimiento_min_mes', 'costes_mes', 'montaje_horas']) r[k] = numero(c[k], k)
  if (!sin.length || !con.length) return { ...r, completo: false }
  r.antes = media(sin.map(vez))
  r.hacer = media(con.map((f) => campo(f, 'minutos_hacer')))
  r.revisar = media(con.map((f) => campo(f, 'minutos_revisar')))
  r.ahorro = r.antes - r.hacer - r.revisar
  r.horas = (r.ahorro * r.veces_al_mes - r.mantenimiento_min_mes) / 60
  r.dinero = r.horas * r.valor_hora - r.costes_mes
  r.meses = r.dinero > 0 ? (r.montaje_horas * r.valor_hora) / r.dinero : null
  r.erroresSin = sin.reduce((s, f) => s + campo(f, 'errores_fuera'), 0)
  r.erroresCon = con.reduce((s, f) => s + campo(f, 'errores_fuera'), 0)
  return { ...r, completo: true }
}

export function veredicto(r) {
  if (!r.completo || r.sin < MINIMO || r.con < MINIMO) return `Faltan datos. Hacen falta ${MINIMO} veces sin IA y ${MINIMO} con IA, y hay ${r.sin} y ${r.con}.`
  if (r.erroresCon / r.con > r.erroresSin / r.sin) return 'Para. Salen más errores fuera que antes, y eso no lo compensa ningún ahorro.'
  if (r.dinero <= 0) return 'No compensa en esta tarea. Cambia de tarea o quita piezas, y apúntalo como resultado.'
  return 'Compensa con estos datos. Sigue y vuelve a medir el mes que viene.'
}

if (process.argv[1]?.endsWith('piloto.mjs')) {
  const carpeta = process.argv[2] ?? 'piloto'
  if (!['condiciones.csv', 'medicion.csv'].every((f) => existsSync(join(carpeta, f)))) {
    console.error('Uso: node herramientas/piloto.mjs piloto\nLa carpeta necesita condiciones.csv y medicion.csv.')
    process.exit(2)
  }
  try {
    const r = cuenta(carpeta)
    console.log(`Tarea. ${r.tarea}`)
    console.log(`Medidas. ${r.sin} veces sin IA y ${r.con} con IA`)
    if (r.completo) {
      console.log(`Antes. ${r1(r.antes)} min por vez, revisión incluida`)
      console.log(`Ahora. ${r1(r.hacer + r.revisar)} min por vez, ${r1(r.hacer)} haciendo y ${r1(r.revisar)} revisando`)
      console.log(`Capacidad. ${r1(r.horas)} h libres al mes, tras ${r.mantenimiento_min_mes} min de mantenimiento`)
      console.log(`Dinero. ${Math.round(r.dinero)} € al mes, a ${r.valor_hora} €/h y con ${r.costes_mes} € de cuotas`)
      if (r.meses !== null) console.log(`Montaje. ${r.montaje_horas} h, que se pagan en ${r1(r.meses)} meses`)
      console.log(`Errores que salieron fuera. ${r.erroresSin} de ${r.sin} antes y ${r.erroresCon} de ${r.con} ahora`)
      console.log('El dinero solo es dinero si esas horas se facturan o evitan un gasto.')
    }
    console.log(veredicto(r))
  } catch (e) {
    console.error(`No puedo hacer la cuenta, ${e.message}.`)
    process.exit(2)
  }
}
