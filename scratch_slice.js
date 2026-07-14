const { Jimp } = require('jimp');
const fs = require('fs');
const path = require('path');

const assetsDir = 'E:\\grumble\\assets';

async function run() {
  const files = fs.readdirSync(assetsDir).filter(f => f.startsWith('Gemini_') && f.endsWith('.png'));
  console.log(`Original assets dimensions:`);
  for (const f of files) {
    const imgPath = path.join(assetsDir, f);
    const img = await Jimp.read(imgPath);
    console.log(`- ${f}: width=${img.bitmap.width}, height=${img.bitmap.height}`);
  }
}

run();
