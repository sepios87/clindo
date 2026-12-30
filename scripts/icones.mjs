/** Fabrique les icônes et l'image de partage à partir du logo et de la maison. À relancer si le logo change. */
import { readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const FOND = '#E6EDE6';
const logo = await readFile('public/icone.svg');

const icone = async (taille, marge = 0, fond = '#0000') =>
  sharp(logo, { density: 900 })
    .resize(taille - 2 * marge, taille - 2 * marge, { background: fond, fit: 'contain' })
    .extend({ background: fond, bottom: marge, left: marge, right: marge, top: marge })
    .flatten(fond === '#0000' ? false : { background: fond })
    .png()
    .toBuffer();

const [petite, apple, moyenne, grande] = await Promise.all([
  icone(32),
  icone(180, 22, '#FFFFFF'),
  icone(192),
  icone(512),
]);

// Un fichier .ico qui contient un PNG de 32 pixels, lu par tous les navigateurs.
const entete = Buffer.alloc(22);
entete.writeUInt16LE(1, 2);
entete.writeUInt16LE(1, 4);
entete.writeUInt8(32, 6);
entete.writeUInt8(32, 7);
entete.writeUInt16LE(1, 10);
entete.writeUInt16LE(32, 12);
entete.writeUInt32LE(petite.length, 14);
entete.writeUInt32LE(22, 18);

const maison = await sharp('src/assets/scenes/maison-jour.webp').resize({ height: 560 }).png().toBuffer();
const partage = sharp({ create: { background: FOND, channels: 3, height: 630, width: 1200 } })
  .composite([{ gravity: 'south', input: maison }])
  .jpeg({ mozjpeg: true, quality: 84 });

await Promise.all([
  writeFile('public/favicon.ico', Buffer.concat([entete, petite])),
  writeFile('public/icone-180.png', apple),
  writeFile('public/icone-192.png', moyenne),
  writeFile('public/icone-512.png', grande),
  partage.toFile('public/partage.jpg'),
]);
