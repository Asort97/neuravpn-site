# Interface Assets

The native ripple interaction in `assets/js/ui-motion.js` adapts Magic UI's
Ripple Button. Dialog entry uses its Blur Fade pattern with blur disabled and
shorter timing. React, Tailwind and Motion are not bundled into this vanilla site.

Source: https://github.com/magicuidesign/magicui

MIT License

Copyright (c) Magic UI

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

Inter and JetBrains Mono subsets are self-hosted from Google Fonts. Their SIL
Open Font Licenses are included in `assets/fonts/Inter-LICENSE.txt` and
`assets/fonts/JetBrainsMono-LICENSE.txt`.

# Fonts

Self-hosted WOFF2 subsets in `assets/fonts/`, from Google Fonts, under the
SIL Open Font License 1.1:

- Tenor Sans (Denis Masharov) — landing display face. License: `assets/fonts/TenorSans-OFL.txt`.
- Caveat (The Caveat Project Authors) — landing margin notes. License: `assets/fonts/Caveat-OFL.txt`.
- Inter and JetBrains Mono — see their license files in the same folder.

# QR Code Generator

`assets/vendor/qrcode-generator.js` is an unmodified copy of `dist/qrcode.js`
from the npm package qrcode-generator 2.0.4. It draws the subscription QR in the
cabinet locally; no QR service is contacted.

Source: https://github.com/kazuhikoarase/qrcode-generator

MIT License. Copyright (c) 2009 Kazuhiko Arase. The MIT terms are the same as
quoted above. "QR Code" is a registered trademark of DENSO WAVE INCORPORATED.
