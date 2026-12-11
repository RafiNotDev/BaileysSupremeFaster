/**
 * Contoh kirim sound sticker (stiker bersuara) — fitur terbaru WhatsApp.
 *
 * Sound sticker = field 134 `soundStickerMessage` (FutureProofMessage) yang
 * membungkus Message berisi stickerMessage (webp) + audioMessage (OGG/Opus).
 * Penerima dengan app versi baru melihat stiker yang memutar audio saat diklik.
 *
 * Siapkan:
 *   - stiker.webp (animasi webp idealnya, ≤512x512)
 *   - suara.ogg   (OGG/Opus, ~10 detik seperti WhatsApp resmi)
 *
 * Jalankan: node Workshop/audio-sticker.js <jid> <stiker.webp> <suara.ogg>
 */
import makeWASocket, { useMultiFileAuthState } from '../Core/index.js';

const [jid, stickerFile, audioFile] = process.argv.slice(2);
if (!jid || !stickerFile || !audioFile) {
    console.error('pakai: node Workshop/audio-sticker.js <jid> <stiker.webp> <suara.ogg>');
    process.exit(1);
}

const { state, saveCreds } = await useMultiFileAuthState('./auth');
const sock = makeWASocket({ auth: state, printQRInTerminal: true });
sock.ev.on('creds.update', saveCreds);

sock.ev.on('connection.update', async ({ connection }) => {
    if (connection !== 'open') return;

    // Kirim sound sticker — upload sticker + audio dilakukan otomatis.
    const msg = await sock.sendAudioSticker(jid, stickerFile, audioFile, {
        caption: undefined
    });
    console.log('✅ sound sticker terkirim:', msg.key.id);

    // Menerima sound sticker: pesan masuk di-unwrap otomatis oleh
    // normalizeMessageContent menjadi stickerMessage, dengan audio embedded:
    sock.ev.on('messages.upsert', async ({ messages }) => {
        for (const m of messages) {
            const stiker = m.message?.stickerMessage;
            if (stiker?.audioMessage) {
                console.log('🎵 sound sticker diterima! audio', stiker.audioMessage.seconds, 'detik');
                // unduh audionya seperti media biasa:
                // const buf = await downloadMediaMessage(m, 'buffer');
            }
        }
    });

    process.exit(0);
});
