// For trusted local SVGs with relative JPEG/PNG paths and single-line text.
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const sharp = require('sharp');

const photos = new Map();
const sizes = new Map([
  ['1920x1040', '窓上'],
  ['1972x1368', '窓横'],
  ['1920x1080', 'サイネージ'],
]);

function decodeXml(value) {
  const entities = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };
  return value.replace(/&(amp|lt|gt|quot|apos|#\d+|#x[\da-fA-F]+);/g, (_, key) =>
    entities[key] ?? String.fromCodePoint(Number(key.slice(1).replace(/^x/, '0x'))));
}

function embedImages(file, id) {
  // A buffer has no base URI, so librsvg needs the photo bytes inline.
  return fs.readFileSync(file, 'utf8').replace(/<image\b[^>]*>/g, tag => {
    const attr = tag.match(/\s(?:xlink:)?href\s*=\s*(["'])(.*?)\1/);
    const href = decodeXml(attr?.[2] ?? '');
    if (/[:\\]/.test(href) || path.isAbsolute(href) || !/\.(jpe?g|png)$/i.test(href)) {
      throw new Error(`${file}: use a relative JPEG or PNG path in image href (${href})`);
    }
    const bytes = fs.readFileSync(path.resolve(path.dirname(file), href));
    const key = createHash('sha256').update(bytes).digest('hex');
    if (!photos.has(key)) photos.set(key, new Set());
    photos.get(key).add(id);
    const type = /\.png$/i.test(href) ? 'png' : 'jpeg';
    return tag.replace(attr[0], ` href="data:image/${type};base64,${bytes.toString('base64')}"`);
  });
}

async function main() {
  const [source, output, flag, value, ...extra] = process.argv.slice(2);
  const maxWidth = flag === undefined ? Infinity : Number(value);
  if (!source || !output || extra.length || (flag !== undefined &&
      (flag !== '--width' || !/^[1-9]\d*$/.test(value) || !Number.isSafeInteger(maxWidth)))) {
    throw new Error('Usage: node scripts/proof.cjs <svg-dir> <new-output-dir> [--width 1024]');
  }
  const files = fs.readdirSync(source).filter(f => /\.svg$/i.test(f)).sort();
  if (!files.length) throw new Error(`No SVGs in ${source}`);
  // Keep earlier proofs available for side-by-side comparisons.
  fs.mkdirSync(output);
  const columns = Math.min(3, files.length);
  const cellWidth = 460;
  const cellHeight = 350;
  const layers = [];
  const copy = [];
  for (const [index, file] of files.entries()) {
    const id = path.parse(file).name;
    const svg = embedImages(path.join(source, file), id);
    const lines = [...svg.matchAll(/<text\b[^>]*>([^<]*)<\/text>/g)].map(m => decodeXml(m[1]));
    if (lines.length !== (svg.match(/<text\b/g) || []).length || lines.some(line => /[\r\n]/.test(line))) {
      throw new Error(`${file}: use one line of plain text per text element`);
    }
    const render = sharp(Buffer.from(svg));
    const { width, height } = await render.metadata();
    const size = `${width}x${height}`;
    const format = sizes.get(size) ?? size;
    copy.push([id + '　' + format, ...lines].join('\n'));
    const full = await render.png().toBuffer();
    const png = width > maxWidth ? await sharp(full).resize(maxWidth).png().toBuffer() : full;
    fs.writeFileSync(path.join(output, file), svg);
    fs.writeFileSync(path.join(output, id + '.png'), png, { flag: 'wx' });

    const left = (index % columns) * cellWidth + 10;
    const top = Math.floor(index / columns) * cellHeight + 6;
    const label = id.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
    layers.push({ left, top, input: Buffer.from(
      `<svg xmlns="http://www.w3.org/2000/svg" width="440" height="24"><text x="0" y="18" font-family="Noto Sans JP" font-size="15">${label}　${format}</text></svg>`) });
    const thumb = await sharp(png).resize(440, 310, { fit: 'inside' }).png().toBuffer();
    layers.push({ left, top: top + 27, input: thumb });
  }
  for (const ids of photos.values()) {
    if (ids.size > 1) copy.push('同一画像あり　' + [...ids].join(' / '));
  }
  fs.writeFileSync(path.join(output, 'copy.txt'), copy.join('\n\n') + '\n');
  await sharp({ create: {
    width: columns * cellWidth, height: Math.ceil(files.length / columns) * cellHeight,
    channels: 3, background: '#e4e5e7',
  }}).composite(layers).jpeg({ quality: 90 }).toFile(path.join(output, 'contact-sheet.jpg'));
  console.log(`${files.length} ads, ${photos.size} distinct images → ${output}`);
}

main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
