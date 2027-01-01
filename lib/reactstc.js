/*
 * REACT STICKER (sAve haeuin) - FREE / GRATIS
 * Jangan diperjualbelikan, jangan hapus credits.
 * Boleh dipakai, dimodifikasi, dan dibagikan gratis dengan credit tetap ada.
 * Support dll : t.me/heikaeunl
 * credit by haeuin// jangan hapus credit
 */
'use strict'
const fs = require('fs')
const path = require('path')

const FILE = path.join(__dirname, '..', 'database', 'reactstc.json')
const KEYS = ['url', 'fileSha256', 'fileEncSha256', 'mediaKey', 'mimetype', 'directPath', 'fileLength', 'mediaKeyTimestamp', 'isAnimated', 'isAvatar']
let data
function list() {
  if (!data) {
    try { data = JSON.parse(fs.readFileSync(FILE, 'utf8')) } catch (e) { if (e.code !== 'ENOENT') throw new Error('database/reactstc.json rusak, perbaiki atau hapus filenya.') }
    if (!Array.isArray(data)) data = []
  }
  return data
}
function save() {
  fs.mkdirSync(path.dirname(FILE), { recursive: true })
  fs.writeFileSync(FILE, JSON.stringify(list(), null, 2))
}
// bytes jadi base64, angka Long jadi string
function norm(v) {
  if (v == null || typeof v !== 'object') return typeof v === 'number' ? String(v) : v
  if (v instanceof Uint8Array) return Buffer.from(v).toString('base64')
  if (v.type === 'Buffer') return Buffer.from(v.data).toString('base64')
  if ('low' in v) return String((v.high >>> 0) * 4294967296 + (v.low >>> 0))
  return String(v)
}
const pick = (raw) => Object.fromEntries(KEYS.filter((k) => raw[k] !== undefined).map((k) => [k, norm(raw[k])]))

const bold = (t) => t.toUpperCase().replace(/[A-Z]/g, (c) => String.fromCodePoint(0x1d5d4 + c.charCodeAt(0) - 65))
const box = (title, lines) => `*⧉ ${bold(title)}*\n${lines.map((l) => `_₪ ${l}_`).join('\n')}`
const reply = (ctx, title, ...lines) => ctx.reply(box(title, lines))

module.exports = { list, save, pick, reply }
