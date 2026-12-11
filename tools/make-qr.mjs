// Generează codul QR pentru pagina de donație.
// Utilizare:  node tools/make-qr.mjs https://adresa-paginii
// Rezultat:   print/qr-donatie.svg, print/qr-donatie.png, print/qr-donatie-auriu.png
//             și actualizează codul QR din print/card-qr.html
import QRCode from 'qrcode';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const url = process.argv[2];
if (!url || !/^https?:\/\//.test(url)) {
  console.error('Dați adresa paginii, ex: node tools/make-qr.mjs https://exemplu.ro');
  process.exit(1);
}

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'print');
mkdirSync(out, { recursive: true });

// Corecție de erori „H” (30%): codul rămâne lizibil chiar dacă e puțin pătat sau îndoit.
const base = { errorCorrectionLevel: 'H', margin: 4 };

// 1. Negru pe alb: cel mai sigur la scanare, pentru tipografie
const svgBlack = await QRCode.toString(url, { ...base, type: 'svg', color: { dark: '#000000', light: '#ffffff' } });
writeFileSync(join(out, 'qr-donatie.svg'), svgBlack);
await QRCode.toFile(join(out, 'qr-donatie.png'), url, { ...base, width: 2400, color: { dark: '#000000', light: '#ffffff' } });

// 2. Bleumarin pe crem, potrivit cu afișul (contrast mare, se scanează bine)
await QRCode.toFile(join(out, 'qr-donatie-auriu.png'), url, { ...base, width: 2400, color: { dark: '#0a0e18', light: '#f3ead8' } });

// 3. Pune codul în cardul de tipărit
const cardPath = join(out, 'card-qr.html');
const svgCard = await QRCode.toString(url, { ...base, margin: 2, type: 'svg', color: { dark: '#0a0e18', light: '#f3ead8' } });
try {
  const card = readFileSync(cardPath, 'utf8')
    .replace(/<!--QR-->[\s\S]*?<!--\/QR-->/, `<!--QR-->${svgCard}<!--/QR-->`)
    .replace(/<!--URL-->[\s\S]*?<!--\/URL-->/, `<!--URL-->${url.replace(/^https?:\/\//, '').replace(/\/$/, '')}<!--/URL-->`);
  writeFileSync(cardPath, card);
} catch { /* cardul nu există încă */ }

console.log('QR generat pentru:', url);
