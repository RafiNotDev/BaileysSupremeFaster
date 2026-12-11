# Notices

## VoIP calling stack (`Core/Multimedia/`)

This module derives from two MIT-licensed projects:

- **ShellTear/baileys-caller** — https://github.com/SheIITear/baileys-caller (MIT, Copyright (c) 2025 ShellTear), which first showed that the WhatsApp Web VoIP WASM engine can be driven from Node.
- **@kelvdra/baileys** — https://github.com/Kelvdra/Baileys (MIT, Copyright (c) 2025 Rajeh Taher/WhiskeySockets), the compiled adaptation used as the base of `Core/Multimedia/*.js`.

Both licenses permit reuse, modification and redistribution provided the copyright and
permission notices are retained. The attribution headers in the source files and this
notice satisfy that requirement.

MIT License text (applies to `Core/Multimedia/*.js`, `Core/Multimedia/*.d.ts`):

```
MIT License

Copyright (c) 2025 ShellTear
Copyright (c) 2025 Rajeh Taher/WhiskeySockets

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## WASM assets (`Core/assets/wasm/`)

`whatsapp.wasm`, `loader.js` and `worker-modules.js` are extracted from an official
WhatsApp Web session. They are proprietary Meta code and are **not** covered by the
MIT license of this repository or of baileys-caller / @kelvdra/baileys. They are
redistributed here solely to make the VoIP module usable, following the same practice
as the upstream projects. Remove `Core/assets/wasm/` if you do not want them, or point
`wasmPath` at your own copy extracted from WhatsApp Web.

## Runtime requirements of the VoIP module

- Node.js >= 20
- `ffmpeg` on `PATH` (audio/video decoding for the playlist feeders)
- `@roamhq/wrtc` (optional peer dependency) — WebRTC data-channel transport used to
  reach WhatsApp media relays; install it with `npm i @roamhq/wrtc` to place/receive calls.
