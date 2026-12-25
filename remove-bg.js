const Jimp = require('jimp');

(async () => {
    const img = await Jimp.read('./logo.jpg');
    const { width, height } = img.bitmap;

    const hex = (x, y) => {
        const c = Jimp.intToRGBA(img.getPixelColor(Math.round(x), Math.round(y)));
        return '#' + [c.r, c.g, c.b].map(v => v.toString(16).padStart(2, '0')).join('').toUpperCase();
    };
    const bg = Jimp.intToRGBA(img.getPixelColor(2, 2));
    const colors = {
        background: hex(2, 2),
        purple: hex(width * 0.34, height * 0.52),
        cyan: hex(width * 0.70, height * 0.27),
        white: hex(width * 0.33, height * 0.42)
    };
    console.log('BRAND_COLORS=' + JSON.stringify(colors));

    img.scan(0, 0, width, height, function (x, y, idx) {
        const r = this.bitmap.data[idx];
        const g = this.bitmap.data[idx + 1];
        const b = this.bitmap.data[idx + 2];
        const d = Math.sqrt((r - bg.r) ** 2 + (g - bg.g) ** 2 + (b - bg.b) ** 2);
        if (d < 45) {
            this.bitmap.data[idx + 3] = 0;
        } else if (d < 95) {
            const t = (d - 45) / 50;
            this.bitmap.data[idx + 3] = Math.round(this.bitmap.data[idx + 3] * t);
        }
    });

    let minX = width, minY = height, maxX = 0, maxY = 0;
    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            const a = img.bitmap.data[(y * width + x) * 4 + 3];
            if (a > 20) {
                if (x < minX) minX = x;
                if (x > maxX) maxX = x;
                if (y < minY) minY = y;
                if (y > maxY) maxY = y;
            }
        }
    }
    const pad = 8;
    minX = Math.max(0, minX - pad);
    minY = Math.max(0, minY - pad);
    maxX = Math.min(width - 1, maxX + pad);
    maxY = Math.min(height - 1, maxY + pad);
    img.crop(minX, minY, maxX - minX + 1, maxY - minY + 1);

    await img.writeAsync('./logo-transparent.png');
    console.log('LOGO_SIZE=' + img.bitmap.width + 'x' + img.bitmap.height);
    console.log('DONE');
})();