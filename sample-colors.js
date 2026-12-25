const Jimp = require('jimp');
(async () => {
    const img = await Jimp.read('./logo.jpg');
    const { width, height } = img.bitmap;
    const hex = (fx, fy) => {
        const c = Jimp.intToRGBA(img.getPixelColor(Math.round(width * fx), Math.round(height * fy)));
        return '#' + [c.r, c.g, c.b].map(v => v.toString(16).padStart(2, '0')).join('').toUpperCase();
    };
    const points = {
        'sq-topleft': hex(0.30, 0.22),
        'sq-left': hex(0.24, 0.50),
        'sq-bottomright': hex(0.78, 0.78),
        'sq-topright': hex(0.62, 0.20),
        'sparkle': hex(0.70, 0.27),
        'W-white': hex(0.50, 0.48),
        'bg': hex(0.03, 0.03)
    };
    console.log(JSON.stringify(points, null, 2));
})();