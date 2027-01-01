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
  name: 'delstc',
  command: ['delstc', 'delstiker', 'delsticker', 'hapusstc', 'hapusstiker', 'delrstc', 'removestc', 'rmstc', 'deletestc'],
  category: 'sticker',
  desc: 'Hapus stiker dari urutan paling awal',
  usage: '<jumlah>',
  owner: true,
  run: async (ctx) => {
    if (!ctx.isOwner) return rs.reply(ctx, 'Ditolak', 'Khusus owner')
    const list = rs.list()
    const n = parseInt(ctx.args[0])
    if (!(n >= 1 && n <= list.length)) return rs.reply(ctx, 'Format', `${ctx.prefix}${ctx.command} jumlah`, `Total : ${list.length}`)
    list.splice(0, n)
    rs.save()
    return rs.reply(ctx, 'Stiker dihapus', `Dihapus : ${n}`, `Sisa : ${list.length}`)
  }
}
