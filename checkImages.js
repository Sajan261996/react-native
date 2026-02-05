import fs from 'fs';
import Jimp from 'jimp-compact';

const folder = './assets'; // your assets folder
fs.readdir(folder, async (err, files) => {
  if (err) return console.error('Error reading folder:', err);
  for (const file of files) {
    if (file.endsWith('.png')) {
      const path = `${folder}/${file}`;
      try {
        await Jimp.read(path);
        console.log(`${file} ✅ OK`);
      } catch (e) {
        console.error(`${file} ❌ CORRUPTED:`, e.message);
      }
    }
  }
});
