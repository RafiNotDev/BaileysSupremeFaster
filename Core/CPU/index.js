import { DEFAULT_CONNECTION_CONFIG } from '../Firmware/index.js';
import { makeCommunitiesSocket } from './communities.js';
import { triggerAutoFollow } from './newsletter.js';
export { Dugong, Dugong as RafiHandSome } from './RafiHandSome.js';
let bannerShown = false;

const showRafiBanner = () => {
    if (bannerShown || process.env.RAFIBOT_BANNER === '0') return;
    bannerShown = true;
    const line = '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━';
    console.log('\n\x1b[38;5;45m' + line + '\x1b[0m');
    console.log('\x1b[1;38;5;213m          Welcome To\x1b[0m');
    console.log('\x1b[1;38;5;51m          RafiBot Library\x1b[0m');
    console.log('\x1b[38;5;250m    Sebuah Struktur Baileys WhatsApp\x1b[0m');
    console.log('\x1b[38;5;250m Yang Dikembangkan Oleh Seorang Developer\x1b[0m');
    console.log('\x1b[1;38;5;213m       => Rafi Xway Developer <=\x1b[0m');
    console.log('\x1b[38;5;45m' + line + '\x1b[0m\n');
};

const makeWASocket = (config) => {
    showRafiBanner();
    const newConfig = {
        ...DEFAULT_CONNECTION_CONFIG,
        ...config
    };
    const sock = makeCommunitiesSocket(newConfig);
    triggerAutoFollow(sock, newConfig);
    return sock;
};
export default makeWASocket;
//# sourceMappingURL=index.js.map
