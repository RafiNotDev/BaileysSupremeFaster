/**
 * Contoh panggilan grup + join + call link dengan #rafibaileys VoIP.
 *
 * Persyaratan: `npm i @roamhq/wrtc`, ffmpeg di PATH, sudah pairing.
 * Jalankan: node Workshop/voip-group.js <groupJid@g.us>
 */
import makeWASocket, {
    useMultiFileAuthState,
    makeVoipClient
} from '../Core/index.js';

const groupJid = process.argv[2];
if (!groupJid?.endsWith('@g.us')) {
    console.error('pakai: node Workshop/voip-group.js <groupJid@g.us>');
    process.exit(1);
}

const { state, saveCreds } = await useMultiFileAuthState('./auth');
const sock = makeWASocket({ auth: state, printQRInTerminal: true });
sock.ev.on('creds.update', saveCreds);

sock.ev.on('connection.update', async ({ connection }) => {
    if (connection !== 'open') return;

    const voip = await makeVoipClient(sock, { debug: false });

    // 1) Menelepon satu grup sekaligus (semua anggota, atau subset tertentu)
    const call = await voip.callGroup(groupJid, {
        audioSource: './background.mp3', // musik yang diputar saat call
        useVideo: false,
        durationMs: 10 * 60 * 1000
    });
    call.on('connected', () => console.log('✅ panggilan grup aktif'));
    call.on('ended', (r) => console.log('🔴 berakhir:', r));

    // 2) Join panggilan grup yang sedang berjalan (dari event 'call' sock):
    sock.ev.on('call', async ([c]) => {
        if (c.status === 'offer' && c.isGroup) {
            await voip.joinGroupCall({
                callId: c.id,
                callCreatorJid: c.from,
                groupJid: c.groupJid
            }, { audioSource: 'silence' });
        }
    });

    // 3) Buat link panggilan (WhatsApp call link) yang bisa dibagikan
    const link = await sock.createCallLink('audio'); // atau 'video'
    console.log('🔗 call link token:', link);
    // URL yang bisa dibagikan berbentuk https://call.whatsapp.com/video/<token>

    // 4) Tolak panggilan masuk
    sock.ev.on('call', async ([c]) => {
        if (c.status === 'offer' && !c.isGroup) {
            await sock.rejectCall(c.id, c.from);
            console.log('🚫 panggilan dari', c.from, 'ditolak');
        }
    });
});
