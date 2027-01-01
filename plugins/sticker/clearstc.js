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
  name: 'clearstc',
  command: ['clearstc', 'clearstiker', 'clearsticker', 'resetstc', 'kosongkanstc', 'hapussemuastc', 'clearrstc', 'bersihstc', 'wipestc'],
  category: 'sticker',
  desc: 'Hapus semua stiker di database',
  usage: '',
  owner: true,
  run: async (ctx) => {
    if (!ctx.isOwner) return rs.reply(ctx, 'Ditolak', 'Khusus owner')
    const list = rs.list()
    const total = list.length
    list.length = 0
    rs.save()
    return rs.reply(ctx, 'Database dikosongkan', `Dihapus : ${total}`)
  }
}
