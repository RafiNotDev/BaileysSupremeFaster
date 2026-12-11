/**
 * Contoh panggilan suara keluar dengan #rafibaileys VoIP.
 *
 * Persyaratan:
 *   1. `npm i @roamhq/wrtc`      — transport WebRTC ke media relay WhatsApp
 *   2. `ffmpeg` tersedia di PATH — decoding audio untuk playlist
 *   3. Sudah pairing (folder auth ada) atau scan QR pertama kali
 *
 * Jalankan: node Workshop/voip-call.js 628xxxxxxxxxx ./lagu.mp3
 */
import makeWASocket, {
    useMultiFileAuthState,
    makeVoipClient,
    CallState
} from '../Core/index.js';

const number = process.argv[2];
if (!number) {
    console.error('pakai: node Workshop/voip-call.js <nomor> [audioFile]');
    process.exit(1);
}
const audioFile = process.argv[3]; // opsional; default "silence"

const { state, saveCreds } = await useMultiFileAuthState('./auth');
const sock = makeWASocket({
    auth: state,
    printQRInTerminal: true,
    markOnlineOnConnect: false
});

sock.ev.on('creds.update', saveCreds);

sock.ev.on('connection.update', async ({ connection }) => {
    if (connection !== 'open') return;

    // Buat VoIP client di atas socket yang sudah login (tanpa pairing kedua)
    const voip = await makeVoipClient(sock, {
        debug: false,
        ffmpegPath: process.env.FFMPEG_PATH || 'ffmpeg'
    });

    // Event global
    voip.on('incoming-call', (call) => {
        console.log('📞 panggilan masuk dari', call?.from ?? 'tidak diketahui');
        // auto tolak:  voip.rejectCall(call.id, call.from)
    });

    // Tarik antrean lagu: track pertama diputar, sisanya enqueue
    const call = await voip.call(number, {
        video: false,                 // set true untuk panggilan video
        screenShare: false,           // set true untuk berbagi layar (implisit video)
        audioSource: audioFile || 'silence',
        playlist: audioFile ? [audioFile] : undefined,
        endWhenQueueEmpty: true,      // hangup otomatis saat antrean kosong
        durationMs: 5 * 60 * 1000     // pengaman: hangup maksimal 5 menit
    });

    call.on('ringing', () => console.log('⏳ berdering...'));
    call.on('connected', () => {
        console.log('✅ terhubung');
        // Antrean bisa diatur kapan saja saat call aktif:
        //   call.enqueue('./lagu-lain.mp3')   // tambah track
        //   call.skip()                       // lewati track sekarang
        //   call.queued()                     // jumlah track tersisa
        //   call.nowPlaying()                 // track yang sedang diputar
        //   call.mute(true)                   // mute mic
        //   call.startScreenShare()           // mulai berbagi layar (call video)
        //   call.stopScreenShare()
    });
    call.on('track', (t) => console.log('▶️  memutar:', t));
    call.on('trackend', (t) => console.log('⏭️  selesai:', t));
    call.on('idle', () => console.log('💤 antrean kosong'));
    call.on('audio', (pcm) => {
        // PCM Float32 16kHz mono dari lawan bicara (mis. untuk transkripsi)
        void pcm;
    });
    call.on('ended', (reason) => {
        console.log('🔴 call berakhir:', reason);
        process.exit(0);
    });

    await call.waitForEnd();
});
