export * from "../Microcode/index.js";
export * from "./System/index.js";
export * from "./Hardware/index.js";
export * from "./RAM/index.js";
export * from "./Firmware/index.js";
export * from "./DataBus/index.js";
export * from "./Diagnostics/index.js";
export * from "./Network/index.js";
export * from "./Display/index.js";
export * from "./Display/extras.js";
export { makeWASocket };
export default makeWASocket;
// VoIP calling stack (voice call, group call, video, screen share, audio playlist)
export { VoipClient, ActiveCall, CallState, makeVoipClient, AudioFeeder, VideoFeeder, VIDEO_FORMAT_I420 } from "./Multimedia/index.js";
import makeWASocket from './CPU/index.js';
//# sourceMappingURL=index.d.ts.map
/** RafiBot specialized message engine (runtime export alias of Dugong). */
export declare class RafiHandSome {
  constructor(waUploadToServer: any, relayMessageFn: any, config: any, sock: any);
  detectType(content: any): string | null;
  handlePayment(content: any, quoted?: any): Promise<any>;
  handleProduct(content: any, jid?: any, quoted?: any): Promise<any>;
  handleInteractive(content: any, jid?: any, quoted?: any): Promise<any>;
  handleInteractiveButtons(content: any, jid?: any, quoted?: any): Promise<any>;
  handleCarousel(content: any, jid?: any, quoted?: any): Promise<any>;
  handleAlbum(content: any, jid?: any, quoted?: any): Promise<any>;
  handleEvent(content: any, jid?: any, quoted?: any): Promise<any>;
  handlePollResult(content: any, jid?: any, quoted?: any): Promise<any>;
  handleGroupStory(content: any, jid?: any, quoted?: any): Promise<any>;
  sendStatusWhatsApp(content: any, jid?: any, options?: any): Promise<any>;
}
export { RafiHandSome as Dugong };
