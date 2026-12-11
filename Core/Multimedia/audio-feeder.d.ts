/**
 * VoIP calling stack for @kelvdra/baileys.
 *
 * Derives from ShellTear's `baileys-caller`, which first showed that the WhatsApp Web
 * VoIP WASM engine can be driven from Node. Video calls, screen share, playlists,
 */
export declare class AudioFeeder {
    constructor(sampleRate: number, channels: number, framesPerChunk: number, onChunk: (chunk: Float32Array) => void, source?: string, hooks?: {
        onTrackStart?: (track: string) => void;
        onTrackEnd?: (track: string) => void;
        onIdle?: () => void;
        ffmpegPath?: string;
    });
    readonly queuedChunks: number;
    droppedChunks: number;
    underflowChunks: number;
    rebuffers: number;
    bytesProduced: number;
    chunksEmitted: number;
    readonly playlistLength: number;
    readonly currentTrack: string | null;
    readonly idle: boolean;
    tracksPlayed: number;
    enqueue(source: string | string[]): number;
    clearPlaylist(): void;
    skip(): boolean;
    start(playlist?: string[]): void;
    stop(): void;
}
export default AudioFeeder;
