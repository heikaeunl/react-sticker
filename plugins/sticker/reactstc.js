/*
 * REACT STICKER (sAve haeuin) - FREE / GRATIS
 * Jangan diperjualbelikan, jangan hapus credits.
 * Boleh dipakai, dimodifikasi, dan dibagikan gratis dengan credit tetap ada.
 * Support dll : t.me/heikaeunl
 * credit by haeuin// jangan hapus credit
 */
'use strict'
const rs = require('../../lib/reactstc')

const MAX = 50 // batas per perintah
const GAP = 500 // jeda antar reaksi (ms), jangan dikecilkan
const busy = new Set()

module.exports = {
  name: 'reactstc',
  command: ['reactstc', 'reactsticker', 'reactstiker', 'rstc', 'stcreact', 'stickerreact', 'stikerreact', 'reaksistiker', 'reakstiker', 'reactstickers'],
  category: 'sticker',
  desc: 'Reaksi stiker ke chat yang di-reply',
  usage: '<jumlah>',
  owner: false,
  run: async (ctx) => {
    const { sock, from, quoted: q } = ctx
    const stickers = rs.list()
    const n = parseInt(ctx.args[0])
    if (!q) return rs.reply(ctx, 'Gagal', 'Reply chat yang mau di-react')
    if (!stickers.length) return rs.reply(ctx, 'Gagal', 'Database kosong', `Owner: ${ctx.prefix}addstc`)
    if (!(n >= 1 && n <= MAX)) return rs.reply(ctx, 'Format', `${ctx.prefix}${ctx.command} 1-${MAX}`)
    if (busy.has(from)) return rs.reply(ctx, 'Sabar', 'Reaksi sebelumnya belum selesai')
    const key = { remoteJid: q.key.remoteJid, fromMe: !!q.key.fromMe, id: q.key.id }
    if (ctx.isGroup && !key.fromMe && q.key.participant) key.participant = q.key.participant
    busy.add(from)
    try {
      for (let i = 0; i < n; i++) {
        await sock.relayMessage(from, {
          messageContextInfo: { messageAssociation: { associationType: 11, parentMessageKey: key } },
          stickerMessage: stickers[i % stickers.length]
        }, {})
        await new Promise((ok) => setTimeout(ok, GAP))
      }
    } finally { busy.delete(from) }
  }
}
