# React Sticker (sAve haeuin)

> **FREE. Jangan diperjualbelikan, jangan hapus credits.**
> Boleh dipakai, dimodifikasi, dan dibagikan gratis. Kalau diubah, tambahkan namamu tanpa menghapus credit lama.
> Support dll : t.me/heikaeunl
> credit by haeuin// jangan hapus credit
> Diport dari ReactSticker (noxXza).

Bot menempelkan reaksi berupa stiker ke chat yang kamu reply.

## Fitur
Prefix `/` di bawah hanya contoh; prefix otomatis mengikuti sistem botmu.

| Perintah | Akses | Alias |
|---|---|---|
| `/reactsticker 10` (reply chat, 1-50) | semua | reactstc, reactstiker, rstc, stcreact, stickerreact, stikerreact, reaksistiker, reakstiker, reactstickers |
| `/addstc` (reply stiker) | owner | addstiker, addsticker, tambahstc, tambahstiker, addreactstc, addreactsticker, savestc, simpanstc, addrstc |
| `/delstc 2` (hapus dari yang terlama) | owner | delstiker, delsticker, hapusstc, hapusstiker, delrstc, removestc, rmstc, deletestc |
| `/clearstc` | owner | clearstiker, clearsticker, resetstc, kosongkanstc, hapussemuastc, clearrstc, bersihstc, wipestc |

## Struktur
```
lib/reactstc.js         penyimpanan & gaya teks
plugins/sticker/*.js    4 perintah
contoh/handler.js       untuk bot tanpa sistem plugin
database/               dibuat otomatis
```

## Syarat
- Node.js 20.19 atau lebih baru
- Baileys yang sama dengan Lain Experimental. Di `package.json`:
  `"@whiskeysockets/baileys": "npm:@itsliaaa/baileys@latest"`, lalu `npm install`

## Pasang
**Bot berstruktur Lain** (`lib/` + `plugins/`): salin folder `lib` dan `plugins`, lalu restart.

**Bot lain (CommonJS)**: salin `lib`, `plugins`, `contoh`, lalu panggil di event pesan:
```js
const reactstc = require('./contoh/handler')
sock.ev.on('messages.upsert', ({ messages, type }) => {
  if (type !== 'notify') return
  for (const msg of messages) reactstc(sock, msg, { prefix: PREFIX_BOTMU, owners: ['628xxx'] })
})
```
Bot ESM: muat dengan `import reactstc from './contoh/handler.js'` dan pastikan ketiga folder punya `package.json` berisi `{"type":"commonjs"}`.

## Biar ga error
- `Cannot find module '../../lib/reactstc'`: posisi folder berubah; ikuti struktur di atas.
- Alias bentrok: hapus file react stiker lama atau alias yang dobel.
- Stiker terkirim biasa, tidak menempel: Baileys-mu tidak mendukung; pakai yang di bagian Syarat.
- Stiker tidak muncul/rusak: data stiker lama bisa kedaluwarsa; `/clearstc` lalu tambah lagi.
- Owner ditolak: isi nomor format `628xxx`; di grup ber-LID, cek dari akun bot atau tambahkan angka LID ke `owners`.
- Jangan turunkan jeda 500 ms atau batas 50; spam reaksi berisiko membuat nomor diblokir.

---
**FREE. Jangan diperjualbelikan, jangan hapus credits. Support dll : t.me/heikaeunl**
