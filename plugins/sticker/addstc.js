/*
 * REACT STICKER (sAve haeuin) - FREE / GRATIS
 * Jangan diperjualbelikan, jangan hapus credits.
 * Boleh dipakai, dimodifikasi, dan dibagikan gratis dengan credit tetap ada.
 * Support dll : t.me/heikaeunl
 * credit by haeuin// jangan hapus credit
 */
'use strict'
const rs = require('../../lib/reactstc')

module.exports = {
  name: 'addstc',
  command: ['addstc', 'addstiker', 'addsticker', 'tambahstc', 'tambahstiker', 'addreactstc', 'addreactsticker', 'savestc', 'simpanstc', 'addrstc'],
  category: 'sticker',
  desc: 'Tambah stiker ke database',
  usage: 'reply stiker',
  owner: true,
  run: async (ctx) => {
    if (!ctx.isOwner) return rs.reply(ctx, 'Ditolak', 'Khusus owner')
    const raw = ctx.quoted?.content?.stickerMessage
    if (!raw) return rs.reply(ctx, 'Gagal', 'Reply stikernya dulu')
    const s = rs.pick(raw)
    if (!s.mediaKey || !s.directPath) return rs.reply(ctx, 'Gagal', 'Data stiker tidak lengkap')
    const list = rs.list()
    if (list.some((x) => x.fileSha256 === s.fileSha256)) return rs.reply(ctx, 'Gagal', 'Stiker sudah ada')
    list.push(s)
    rs.save()
    return rs.reply(ctx, 'Stiker ditambahkan', `Total : ${list.length}`)
  }
}
