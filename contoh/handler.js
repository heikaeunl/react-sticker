/*
 * REACT STICKER (sAve haeuin) - FREE / GRATIS
 * Jangan diperjualbelikan, jangan hapus credits.
 * Boleh dipakai, dimodifikasi, dan dibagikan gratis dengan credit tetap ada.
 * Support dll : t.me/heikaeunl
 * credit by haeuin// jangan hapus credit
 */
'use strict'
// Hanya untuk bot yang belum punya sistem plugin.
const plugins = ['reactstc', 'addstc', 'delstc', 'clearstc'].map((n) => require('../plugins/sticker/' + n))
const num = (j) => String(j || '').split(/[:@]/)[0]

// prefix: string/array milik sistem botmu. owners: ['628xxx']
module.exports = async function handle(sock, msg, { prefix = '.', owners = [] } = {}) {
  const m = msg.message?.ephemeralMessage?.message || msg.message
  const body = m?.conversation || m?.extendedTextMessage?.text || ''
  const used = [].concat(prefix).find((p) => body.startsWith(p))
  if (used === undefined) return
  const args = body.slice(used.length).trim().split(/\s+/)
  const command = args.shift().toLowerCase()
  const plugin = plugins.find((p) => p.command.includes(command))
  if (!plugin) return
  const from = msg.key.remoteJid
  const ci = m.extendedTextMessage?.contextInfo
  const me = [sock.user?.id, sock.user?.lid].map(num)
  const quoted = ci?.quotedMessage && {
    key: { remoteJid: from, id: ci.stanzaId, participant: ci.participant, fromMe: me.includes(num(ci.participant)) },
    content: ci.quotedMessage
  }
  const ids = [msg.key.participant, msg.key.participantAlt, msg.key.remoteJidAlt, from].map(num)
  const ctx = {
    sock, msg, from, args, command, prefix: used, quoted,
    isGroup: from.endsWith('@g.us'),
    isOwner: !!msg.key.fromMe || owners.some((o) => ids.includes(o)),
    reply: (text) => sock.sendMessage(from, { text }, { quoted: msg })
  }
  try { await plugin.run(ctx) } catch (e) {
    console.log('[REACTSTC]', e)
    await ctx.reply('Gagal: ' + e.message)
  }
}
