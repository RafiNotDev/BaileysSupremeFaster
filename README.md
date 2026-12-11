# RafiBot-Baileys-Faster

<div align="center">

### RafiBot Library
**Struktur Baileys WhatsApp yang dikembangkan oleh Rafi Xway Developer**

`FAST • LIGHTWEIGHT • MODULAR • ESM`

**Welcome To**  
**RafiBot Library**  
Sebuah Struktur Baileys WhatsApp  
Yang Dikembangkan Oleh Seorang Developer  
**=> Rafi Xway Developer <=**

</div>

---

## Daftar Isi

- [Tentang Library](#tentang-library)
- [Persyaratan dan Instalasi](#persyaratan-dan-instalasi)
- [Peta Struktur Komputer](#peta-struktur-komputer)
- [Import dan Export Utama](#import-dan-export-utama)
- [Koneksi WhatsApp](#koneksi-whatsapp)
- [Pairing Code](#pairing-code)
- [Mengirim Pesan](#mengirim-pesan)
- [Media dan File](#media-dan-file)
- [Grup, Kontak, Chat, dan Komunitas](#grup-kontak-chat-dan-komunitas)
- [Pesan Interaktif dan iRich](#pesan-interaktif-dan-airich)
- [RafiHandSome Message Engine](#rafihandsome-message-engine)
- [HTML App dan HTML Artifact](#html-app-dan-html-artifact)
- [VoIP dan Group Call](#voip-dan-group-call)
- [Store dan Sinkronisasi](#store-dan-sinkronisasi)
- [Autentikasi dan Keamanan](#autentikasi-dan-keamanan)
- [Event yang Tersedia](#event-yang-tersedia)
- [Contoh Handler Bot](#contoh-handler-bot)
- [Contoh Menjalankan Bot](#contoh-menjalankan-bot)
- [Katalog Modul dan Fitur](#katalog-modul-dan-fitur)
- [Catatan Performa](#catatan-performa)
- [Keamanan Sesi](#keamanan-sesi)
- [Lisensi dan Kredit](#lisensi-dan-kredit)

## Tentang Library

**RafiBot-Baileys-Faster** adalah paket WhatsApp Web API berbasis ESM. Paket ini menyediakan socket WhatsApp multi-device, pengelolaan autentikasi, pengiriman dan penerimaan pesan, utilitas media, grup, komunitas, sinkronisasi, penyimpanan, pesan interaktif/iRich, serta modul panggilan real-time.

Dokumentasi ini mengikuti modul dan export yang benar-benar ada di source tree. Fitur yang membutuhkan layanan WhatsApp, kredensial valid, atau dependency opsional tetap bergantung pada lingkungan saat dijalankan.

## Persyaratan dan Instalasi

- Node.js **20.0.0 atau lebih baru**.
- npm atau Yarn.
- Koneksi internet untuk mengakses WhatsApp Web.

Instalasi dari folder proyek:

```bash
npm install
```

Instalasi sebagai dependency lokal dari proyek bot:

```bash
npm install ./RafiBot/Library
```

Paket bernama `@rafibot/library` dan menggunakan ESM (`"type": "module"`).

## Peta Struktur Komputer

Nama direktori internal memakai analogi komponen komputer. Jalur import antar-modul sudah disesuaikan dengan nama baru.

```text
RafiBot/
└── Library/
    ├── Core/                  # Kernel / pusat operasi library
    │   ├── CPU/               # Socket, koneksi, alur pesan dan engine
    │   │   ├── Client/         # Transport WebSocket dan tipe client
    │   │   ├── RafiHandSome.js # Engine pesan khusus RafiBot
    │   │   ├── messages-send.js
    │   │   ├── messages-recv.js
    │   │   ├── groups.js
    │   │   ├── communities.js
    │   │   ├── chats.js
    │   │   ├── business.js
    │   │   └── newsletter.js
    │   ├── Firmware/           # Konfigurasi dan konstanta default
    │   ├── CyberSecurity/     # Signal protocol, enkripsi, LID mapping
    │   ├── RAM/               # In-memory store dan repository
    │   ├── Hardware/          # Tipe data, event, pesan, socket
    │   ├── System/            # Utilitas, auth, media, crypto, parser
    │   ├── DataBus/           # Encoder, decoder, JID, binary node
    │   ├── Diagnostics/       # WAM dan binary diagnostics
    │   ├── Network/           # USync, kontak, device, LID protocol
    │   ├── Display/           # MessageBuilder, Button, Carousel, AIRich
    │   └── Multimedia/        # VoIP, audio/video feeder, relay
    ├── Microcode/             # Definisi dan implementasi WAProto
    ├── Workshop/              # Contoh pemakaian
    ├── engine-requirements.js
    ├── package.json
    ├── LICENSE
    ├── NOTICE.md
    └── README.md
```

### Arti direktori

| Direktori | Peran |
|---|---|
| `Core/CPU` | Socket WhatsApp, lifecycle koneksi, kirim/terima pesan, grup, komunitas, newsletter, bisnis. |
| `Core/Firmware` | Versi protokol, konstanta dan konfigurasi default. |
| `Core/CyberSecurity` | Signal, sesi kriptografi, sender key dan pemetaan LID. |
| `Core/RAM` | In-memory store, ordered dictionary, object repository. |
| `Core/Hardware` | Definisi tipe autentikasi, chat, kontak, pesan, grup, event, call dan socket. |
| `Core/System` | Auth state, media, pemrosesan pesan, retry, preview link, crypto, event buffer dan utilitas. |
| `Core/DataBus` | Binary node WhatsApp, encode/decode dan utilitas JID. |
| `Core/Diagnostics` | Encoding dan metadata WAM. |
| `Core/Network` | USync user/query dan protokol device, contact, status, username, LID, bot profile. |
| `Core/Display` | Builder tombol, carousel, AIRich, HTML dan widget. |
| `Core/Multimedia` | VoIP, signaling, relay transport, audio feeder dan video feeder. |
| `Microcode` | Protobuf WhatsApp. |
| `Workshop` | Contoh source yang disertakan. |

## Import dan Export Utama

```js
import makeWASocket, {
  useMultiFileAuthState,
  fetchLatestBaileysVersion,
  DisconnectReason,
  makeInMemoryStore,
  jidNormalizedUser,
  downloadMediaMessage,
  generateWAMessage,
  proto,
  RafiHandSome,
  Dugong,
  MessageBuilder,
  AIRich,
  Button,
  ButtonV2,
  Carousel,
  VoipClient,
  makeVoipClient
} from '@rafibot/library'
```

`makeWASocket` adalah default export. Export tambahan diekspor dari entry point `Core/index.js`, termasuk WAProto, utilitas, tipe, store, konfigurasi, binary, USync, MessageBuilder, dan VoIP.

## Koneksi WhatsApp

```js
import makeWASocket, {
  useMultiFileAuthState,
  fetchLatestBaileysVersion,
  DisconnectReason
} from '@rafibot/library'
import pino from 'pino'

const { state, saveCreds } = await useMultiFileAuthState('./session')
const { version } = await fetchLatestBaileysVersion()

const conn = makeWASocket({
  version,
  auth: state,
  logger: pino({ level: 'silent' }),
  browser: ['RafiBot', 'Chrome', '1.0.0'],
  printQRInTerminal: false
})

conn.ev.on('creds.update', saveCreds)
conn.ev.on('connection.update', ({ connection, lastDisconnect }) => {
  if (connection === 'connecting') console.log('Menghubungkan...')
  if (connection === 'open') console.log('RafiBot terhubung!')
  if (connection === 'close') {
    const code = lastDisconnect?.error?.output?.statusCode
    if (code === DisconnectReason.loggedOut) {
      console.log('Sesi logout. Pairing ulang diperlukan.')
    } else {
      console.log('Koneksi terputus. Jalankan mekanisme reconnect aplikasi.')
    }
  }
})
```

## Pairing Code

Gunakan pairing code saat kredensial belum terdaftar. Nomor ditulis dengan kode negara tanpa tanda `+` atau spasi.

```js
import readline from 'node:readline/promises'
import { stdin as input, stdout as output } from 'node:process'

const rl = readline.createInterface({ input, output })
if (!state.creds.registered) {
  const phone = await rl.question('Nomor WhatsApp (contoh 62812xxxx): ')
  const code = await conn.requestPairingCode(phone.replace(/\D/g, ''))
  console.log('PAIRING CODE:', code)
}
rl.close()
```

## Mengirim Pesan

### Teks biasa

```js
await conn.sendMessage('6281234567890@s.whatsapp.net', {
  text: 'Halo dari RafiBot Library!'
})
```

### Reply / quoted

```js
await conn.sendMessage(jid, {
  text: 'Ini balasan pesan.'
}, {
  quoted: message
})
```

### Mention

```js
await conn.sendMessage(jid, {
  text: 'Halo @6281234567890',
  mentions: ['6281234567890@s.whatsapp.net']
})
```

### Forward pesan

```js
await conn.sendMessage(targetJid, {
  forward: message,
  force: true
})
```

### Reaksi

```js
await conn.sendMessage(jid, {
  react: { text: '👍', key: message.key }
})
```

### Polling

```js
await conn.sendMessage(jid, {
  poll: {
    name: 'Pilih menu',
    values: ['Menu A', 'Menu B', 'Menu C'],
    selectableCount: 1
  }
})
```

## Media dan File

### Gambar, video, audio, sticker, dokumen

```js
await conn.sendMessage(jid, {
  image: { url: 'https://example.com/photo.jpg' },
  caption: 'Foto dari RafiBot'
})

await conn.sendMessage(jid, {
  video: { url: 'https://example.com/video.mp4' },
  caption: 'Video'
})

await conn.sendMessage(jid, {
  audio: { url: './audio.mp3' },
  mimetype: 'audio/mpeg',
  ptt: false
})

await conn.sendMessage(jid, {
  document: { url: './report.pdf' },
  mimetype: 'application/pdf',
  fileName: 'report.pdf'
})

await conn.sendMessage(jid, {
  sticker: { url: './sticker.webp' }
})
```

### Download media

```js
import { downloadMediaMessage } from '@rafibot/library'
import fs from 'node:fs'

const buffer = await downloadMediaMessage(message, 'buffer', {})
fs.writeFileSync('./download.bin', buffer)
```

Library juga menyertakan utilitas media untuk persiapan upload, download, pemrosesan pesan media, optional media dan metadata.

## Grup, Kontak, Chat, dan Komunitas

Modul socket menyediakan operasi grup, chat, komunitas, bisnis, dan newsletter. Contoh pemanggilan umum (pastikan nama fungsi tersedia pada versi yang terpasang dan ikuti tipe di `Core/Hardware`):

```js
const metadata = await conn.groupMetadata(groupJid)
console.log(metadata.subject, metadata.participants.length)

await conn.groupUpdateSubject(groupJid, 'Nama Grup Baru')
await conn.groupParticipantsUpdate(groupJid, [userJid], 'add')

const groups = await conn.groupFetchAllParticipating()
console.log(Object.keys(groups))
```

Kemampuan yang ditangani modul terkait mencakup metadata dan peserta grup, pengaturan grup, operasi peserta, chat, kontak, komunitas, newsletter, serta fitur bisnis yang diekspor melalui socket.

## Pesan Interaktif dan AIRich

Modul `Core/Display` mengekspor `MessageBuilder`, `MB`, `Button`, `ButtonV2`, `Carousel`, `AIRich`, `Toolkit`, serta error khusus validasi dan target. `extras.js` menyediakan primitive/layout iRich, HTML primitive, metadata sumber, embedded screen/tab, file artifact, A2UI/Bloks widget dan helper pembentuk section.

### Import builder

```js
import {
  MessageBuilder,
  MB,
  Button,
  ButtonV2,
  Carousel,
  AIRich,
  Toolkit
} from '@rafibot/library'

console.log(MessageBuilder.VERSION)
```

### AIRich

```js
import { AIRich } from '@rafibot/library'

// Gunakan builder AIRich sesuai API class pada versi source ini.
// API method dan validasi terdefinisi di Core/Display/index.js
// beserta deklarasi TypeScript yang menyertainya.
const rich = new AIRich(conn)
  .addText('Halo! Ini pesan AIRich dari RafiBot.')
  .addCode('js', "console.log('RafiBot')")

await rich.send(jid)
```

### HTML App dalam pesan

```js
import { sendHtmlApp } from '@rafibot/library'

const html = `
<!doctype html>
<html lang="id">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body><h1>Welcome RafiBot</h1><p>HTML App WhatsApp</p></body>
</html>`

await sendHtmlApp(conn, jid, html, {
  title: 'RafiBot HTML App',
  label: 'Buka aplikasi',
  guard: 'warn'
})
```

### HTML sebagai dokumen / artifact

```js
import {
  sendHtmlDocument,
  sendHtmlArtifact
} from '@rafibot/library'

await sendHtmlDocument(conn, jid, '<h1>Dokumen HTML</h1>', {
  fileName: 'rafibot.html',
  caption: 'File HTML'
})

await sendHtmlArtifact(conn, jid, '<h1>Artifact</h1>', {
  fileName: 'artifact.html',
  title: 'RafiBot Artifact'
})
```

### AIRich / A2UI / Bloks helper

Helper yang tersedia pada `Core/Display/extras.js` meliputi:

- Section: `dividerSection`, `spacerSection`, `imageSection`, `taskSection`, `latexSection`, `thinkingSection`, `progressSection`.
- HTML: `htmlSection`, `sendHtmlApp`, `sendHtmlDocument`, `prepareFileArtifact`, `sendHtmlArtifact`, `fileSection`, `fileLinkSection`, `htmlMedia`, `scrollControls`, `autoHeight`.
- Embedded UI: `embeddedTab`, `embeddedScreen`, `footerActionSection`.
- A2UI: `a2uiText`, `a2uiImage`, `a2uiColumn`, `a2uiRow`, `a2uiSurface`, `a2uiWidget`, `sendA2UI`.
- Bloks: `bloksSection`, `bloksWidget`, `sendBloksWidget`, `decodeBloksWidget`.
- Decoder: `decodeAIRich`, `readRichMessage`.
- Metadata/konstanta: `AI_RICH_LAYOUTS`, `AI_RICH_PRIMITIVES`, `AI_RICH_RESPONSE_KEYS`, `SourceProvider`, `TaskStatus`, `ThinkingIcon`, `ImagineType`, `ImagineStatus`, `DividerType`, `FooterActionType`, `AddonActionType` dan konstanta pendukung.

### Method AIRich yang tersedia

Builder AIRich menerima socket pada constructor (`new AIRich(conn)`). Method konten yang diimplementasikan meliputi `addText`, `addFOAText`, `addCode`, `addTable`, `addSource`, `addReels`, `addImage`, `addVideo`, `addProduct`, `addPost`, `addMetadata`, `addTip`, `addWidget`, `addFooterAction`, dan `addSuggest`. Pengaturan/operasi respons mencakup `addEmbeddedScreen`, `setBotMetadata`, `addFooterSection`, `clearFooterSections`, `setResponseMeta`, `setResponseId`, `refreshResponseId`, `setBotResponseId`, `refreshBotResponseId`, `createAlert`, `build`, `buildEdit`, `sendEdit`, `send`, `hasId`, `getIds`, `peek`, dan `assignId`.

```js
import { AIRich } from '@rafibot/library'

const rich = new AIRich(conn, { dynamic: true })
  .addText('Ringkasan hasil pencarian')
  .addCode('javascript', "console.log('Hello RafiBot')")
  .addTip('Informasi tambahan')

await rich.send(jid)
```

`Button` menyediakan pengaturan title/subtitle/body/footer, media, buttons, rows, sections, selection, reply, call, reminder, address, location, URL, copy action, `build`, dan `send`. `ButtonV2` menyediakan button/raw button, thumbnail/media, `build`, dan `send`. `Carousel` menyediakan `addCard`, `build`, dan `send`. Seluruh builder membutuhkan socket saat dibuat.

Import helper tambahan:

```js
import {
  dividerSection,
  imageSection,
  taskSection,
  htmlSection,
  embeddedScreen,
  a2uiText,
  a2uiImage,
  a2uiSurface,
  sendA2UI,
  sendBloksWidget,
  decodeAIRich,
  readRichMessage
} from '@rafibot/library'
```

## RafiHandSome Message Engine

File engine bernama `Core/CPU/RafiHandSome.js`. Untuk kompatibilitas, export lama `Dugong` tetap tersedia dan alias `RafiHandSome` juga diekspor.

Engine ini memiliki deteksi dan handler untuk tipe konten khusus berikut:

| Tipe | Fungsi internal |
|---|---|
| Payment request | `handlePayment` |
| Product message | `handleProduct` |
| Interactive message | `handleInteractive` |
| Interactive buttons | `handleInteractiveButtons` |
| Carousel | `handleCarousel` |
| Album | `handleAlbum` |
| Event | `handleEvent` |
| Poll result | `handlePollResult` |
| Group story/status | `handleGroupStory` |
| Status WhatsApp | `sendStatusWhatsApp` |

Engine juga memiliki `detectType` untuk mengenali tipe payload tersebut. Implementasi ini dipakai oleh alur socket pengiriman pesan; bukan class handler bot berbasis command.

```js
import { RafiHandSome, Dugong } from '@rafibot/library'

// RafiHandSome adalah alias dari class Dugong untuk kompatibilitas.
console.log(RafiHandSome === Dugong)
```

## VoIP dan Group Call

Modul `Core/Multimedia` mengekspor `VoipClient`, `ActiveCall`, `CallState`, `makeVoipClient`, `AudioFeeder`, `VideoFeeder`, dan `VIDEO_FORMAT_I420`. Modul ini juga berisi signaling, relay transport, worker bootstrap, dan WASM engine.

Contoh pemanggilan suara dan playlist dari contoh yang disertakan:

```js
import { makeVoipClient } from '@rafibot/library'

const voip = await makeVoipClient(conn, {
  debug: false,
  ffmpegPath: process.env.FFMPEG_PATH || 'ffmpeg'
})

const call = await voip.call('6281234567890', {
  video: false,
  screenShare: false,
  audioSource: './lagu.mp3',
  playlist: ['./lagu.mp3'],
  endWhenQueueEmpty: true,
  durationMs: 5 * 60 * 1000
})

call.on('ringing', () => console.log('Berdering'))
call.on('connected', () => console.log('Terhubung'))
call.on('track', track => console.log('Memutar:', track))
call.on('ended', reason => console.log('Selesai:', reason))
```

### Group call dan call link

```js
const groupCall = await voip.callGroup('120363000000000000@g.us', {
  audioSource: './background.mp3',
  useVideo: false,
  durationMs: 10 * 60 * 1000
})

// Join group call yang sedang berjalan (data call berasal dari event call).
await voip.joinGroupCall({
  callId: callInfo.id,
  callCreatorJid: callInfo.from,
  groupJid: callInfo.groupJid
}, { audioSource: 'silence' })

// Buat tautan panggilan WhatsApp audio atau video.
const callLink = await conn.createCallLink('audio')
console.log(callLink)
```

Objek call mendukung event `ringing`, `connected`, `track`, `trackend`, `idle`, `audio`, dan `ended`; contoh juga menunjukkan kontrol antrean seperti `enqueue`, `skip`, `queued`, `nowPlaying`, `mute`, `startScreenShare`, dan `stopScreenShare`. Untuk menolak panggilan, contoh menggunakan `conn.rejectCall(callId, callerJid)`.

Persyaratan dan catatan: contoh VoIP menyebut `@roamhq/wrtc`, FFmpeg pada PATH (untuk decode audio), sesi WhatsApp yang sudah pairing, dan dukungan runtime/media yang cocok. Group call memerlukan protokol WhatsApp dan konfigurasi valid; mengimpor modul saja tidak otomatis membuat bot bergabung ke panggilan. Lihat `Workshop/voip-call.js` serta `Workshop/voip-group.js` untuk alur utuh.

## Store dan Sinkronisasi

### In-memory store

```js
import { makeInMemoryStore } from '@rafibot/library'

const store = makeInMemoryStore({ logger: conn.logger })
store.bind(conn.ev)
```

Store menyediakan repository objek, ordered dictionary, dan penyimpanan memori untuk data event/chat sesuai implementasi modul.

### USync dan perangkat

Modul `Core/Network` menyediakan `USyncQuery`, `USyncUser`, dan protocol untuk device, contact, status, disappearing mode, username, bot profile, serta LID. Fungsi JID dan sinkronisasi lainnya diekspor dari entry point.

## Autentikasi dan Keamanan

Pilihan auth-state yang tersedia pada modul System:

- `useMultiFileAuthState` — menyimpan kredensial dan key dalam beberapa file.
- `useSingleFileAuthState` — penyimpanan auth dalam satu file.
- `useSQLiteAuthState` — penyimpanan berbasis SQLite (memerlukan dependency yang sesuai).

```js
import { useMultiFileAuthState } from '@rafibot/library'

const { state, saveCreds } = await useMultiFileAuthState('./session')
conn.ev.on('creds.update', saveCreds)
```

Lapisan keamanan juga mencakup implementasi Signal, group sender-key, key helper, Noise handler, crypto utilities, pre-key manager, LID mapping, dan validasi koneksi.

## Event yang Tersedia

Event utama dipancarkan melalui `conn.ev`. Nama event yang lazim digunakan:

| Event | Kegunaan |
|---|---|
| `connection.update` | Status koneksi, QR, pairing dan disconnect. |
| `creds.update` | Perubahan kredensial yang harus disimpan. |
| `messages.upsert` | Pesan baru yang diterima. |
| `messages.update` | Pembaruan status/isi pesan. |
| `messages.delete` | Penghapusan pesan. |
| `messages.reaction` | Reaksi pesan. |
| `groups.upsert` | Grup baru/terdeteksi. |
| `groups.update` | Perubahan metadata grup. |
| `group-participants.update` | Peserta masuk, keluar, promosi/demosi. |
| `chats.upsert` | Chat baru. |
| `chats.update` | Perubahan chat. |
| `contacts.upsert` | Kontak baru/terbarui. |
| `contacts.update` | Perubahan kontak. |

Nama dan payload event mengikuti deklarasi tipe pada `Core/Hardware/Events.js` dan versi protokol yang digunakan.

## Contoh Handler Bot

```js
conn.ev.on('messages.upsert', async ({ messages, type }) => {
  if (type !== 'notify') return

  for (const m of messages) {
    if (!m.message || m.key.fromMe) continue

    const jid = m.key.remoteJid
    const text =
      m.message.conversation ||
      m.message.extendedTextMessage?.text || ''

    if (text.trim().toLowerCase() === '.ping') {
      await conn.sendMessage(jid, {
        text: 'Pong! RafiBot aktif.'
      }, { quoted: m })
    }
  }
})
```

## Contoh Menjalankan Bot

Simpan sebagai `bot.js` pada proyek yang sudah memasang package dan dependency `pino`:

```js
import makeWASocket, {
  useMultiFileAuthState,
  fetchLatestBaileysVersion,
  DisconnectReason
} from '@rafibot/library'
import pino from 'pino'

const start = async () => {
  const { state, saveCreds } = await useMultiFileAuthState('./session')
  const { version } = await fetchLatestBaileysVersion()

  const conn = makeWASocket({
    version,
    auth: state,
    logger: pino({ level: 'silent' }),
    browser: ['RafiBot', 'Chrome', '1.0.0']
  })

  conn.ev.on('creds.update', saveCreds)
  conn.ev.on('connection.update', ({ connection, lastDisconnect }) => {
    if (connection === 'open') console.log('Welcome To RafiBot Library')
    if (connection === 'close') {
      const code = lastDisconnect?.error?.output?.statusCode
      if (code !== DisconnectReason.loggedOut) {
        setTimeout(start, 2000)
      } else {
        console.log('Logout: pairing ulang diperlukan.')
      }
    }
  })

  conn.ev.on('messages.upsert', async ({ messages, type }) => {
    if (type !== 'notify') return
    for (const m of messages) {
      if (!m.message || m.key.fromMe) continue
      const jid = m.key.remoteJid
      const body = m.message.conversation || m.message.extendedTextMessage?.text || ''
      if (body === '.ping') {
        await conn.sendMessage(jid, { text: 'Pong ⚡' }, { quoted: m })
      }
    }
  })
}

start().catch(console.error)
```

## Katalog Modul dan Fitur

Katalog ini merangkum cakupan source berdasarkan file dan export yang ada pada library.

### Socket / koneksi (`Core/CPU`)

- Pembuatan socket WhatsApp dan transport client/WebSocket.
- Alur pesan masuk dan keluar.
- Pengiriman teks, media, pesan terformat, dan payload khusus.
- Pengelolaan chat dan grup.
- Operasi komunitas, bisnis, dan newsletter.
- Engine RafiHandSome untuk payload payment, product, interactive, carousel, album, event, poll-result dan group story/status.

### Sistem pesan dan utilitas (`Core/System`)

- Generate, decode, normalize dan process pesan.
- Download/prepare media dan optional media.
- Auth state multi-file, single-file dan SQLite.
- Link preview dan browser utilities.
- Event buffer dan message retry manager.
- History sync, chat utilities dan identity-change handler.
- Noise, Signal, crypto, pre-key dan connection validation.
- Rich-message utilities, HTML app bridge dan stanza acknowledgement.
- Companion registration, sync action, reporting dan token utilities.

### Protokol dan data (`Core/DataBus`, `Microcode`)

- Binary node encoding/decoding.
- JID normalization dan JID helper.
- Tipe node dan generic binary utilities.
- WAProto message/protocol definitions.

### Keamanan (`Core/CyberSecurity`)

- Signal protocol dan libsignal integration.
- Group session builder, group cipher, sender-key record/state/message.
- Sender chain key dan sender message key.
- LID mapping.

### Penyimpanan (`Core/RAM`)

- In-memory store.
- Ordered dictionary.
- Object repository.

### Sinkronisasi (`Core/Network`)

- USync query dan user model.
- Device, contact, status, disappearing mode, username, bot profile dan LID protocols.

### Builder UI (`Core/Display`)

- Button dan ButtonV2.
- Carousel.
- AIRich dan Toolkit.
- HTML App, HTML document, HTML artifact dan media helper.
- Embedded screen dan tab.
- A2UI surface/widget serta Bloks widget.
- Section primitive, task/progress/thinking, image, LaTeX, divider dan spacer.
- Decoder AIRich dan Bloks.

### Multimedia (`Core/Multimedia`)

- VoIP client dan active call state.
- Call signaling.
- Relay transport.
- Audio feeder dan video feeder.
- WASM engine dan worker bootstrap.

### Diagnostik dan konfigurasi

- WAM encoding dan binary information.
- Default protocol version, konfigurasi koneksi, konstanta media dan timeout.
- TypeScript declaration untuk API dan payload.

> Catatan: katalog di atas adalah kelompok fitur/modul. Tidak semua fungsi internal merupakan API publik. Untuk signature lengkap dan parameter, gunakan file `.d.ts` yang berada di direktori modul terkait.

## Catatan Performa

- Gunakan logger `silent` atau level yang sesuai kebutuhan produksi.
- Hindari membuat banyak socket untuk satu akun.
- Gunakan satu instance store bila memang diperlukan.
- Jangan melakukan pekerjaan berat secara sinkron di callback event.
- Batasi concurrency untuk proses media dan tugas yang mahal.
- Gunakan auth-state persisten agar tidak pairing setiap restart.
- Simpan versi Node.js dan dependency sesuai `package.json`.

Library tidak menjanjikan angka latency tertentu; kecepatan aktual dipengaruhi jaringan, server WhatsApp, perangkat, dependency dan beban proses bot.

## Keamanan Sesi

- Jangan membagikan folder `session`.
- Jangan commit kredensial, pairing code, atau token ke Git.
- Gunakan `.gitignore` untuk folder sesi dan file rahasia.
- Logout dengan benar sebelum memindahkan sesi ke perangkat lain.
- Jalankan bot hanya pada server/perangkat yang kamu percaya.

## Lisensi dan Kredit

- Project: **RafiBot-Baileys-Faster**
- Library identity: **RafiBot/Library**
- Developer: **Rafi Xway Developer**
- Lisensi: lihat file `LICENSE` dan atribusi dependency pada `NOTICE.md`.

Terima kasih telah menggunakan dan mengembangkan RafiBot Library.

<div align="center">

**RafiBot Library — Built with dedication by Rafi Xway Developer.**

</div>
