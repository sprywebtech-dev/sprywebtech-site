/**
 * Generates the site artwork with Nano Banana Pro (Gemini 3 Pro Image) into src/assets/images/art/.
 *
 *   GEMINI_API_KEY=... node scripts/generate-images.mjs              every image
 *   GEMINI_API_KEY=... node scripts/generate-images.mjs hero orb     only these
 *
 * It overwrites the files of the same name, so no page needs editing: review with `npm run dev`, and
 * use `git checkout src/assets/images/art/` to go back. The key's Google project needs billing turned
 * on: the free tier allows 0 images for this model.
 */
import sharp from 'sharp';

const MODEL = 'gemini-3-pro-image';
const STYLE =
  ' Cinematic, premium 3D render. Palette strictly near-black navy (#05070f), royal blue, electric blue (#0652e9) and sky blue (#38b6ff) rim light, with tiny touches of white. High contrast, soft volumetric light. The subject is centred with generous dark space around it. No text, letters, logos, watermarks or people.';
const IMAGES = {
  hero: ['4:5', 'Realistic over-the-shoulder photo of a hand holding a smartphone in front of an open laptop on a desk, tilted at a dynamic angle, close-up. Both screens show the same modern website design with large photos and simple blocks, no readable words. A small plant in soft focus behind. Moody low-key lighting, the whole photo tinted as a duotone of near-black navy and electric blue.'],
  orb: ['1:1', 'A smooth organic liquid-glass blob, iridescent electric blue, with two very thin glowing orbit rings around it.'],
  webdesign: ['4:5', 'Three layered floating glass browser windows at an angle, showing abstract page layouts made only of plain coloured blocks.'],
  seo: ['4:5', 'Ascending translucent blue glass bars on a reflective floor, with a thin glowing line with small light nodes rising above them.'],
  managed: ['4:5', 'A translucent blue glass shield with a glowing check mark, in front of a small stack of dark server units.'],
  marketing: ['4:5', 'A bright glass sphere at the centre of glowing concentric orbit rings with small glass satellites, like customers drawn to a destination.'],
  hosting: ['4:5', 'A dark data-centre corridor with server racks and blue status lights, light mist, strong one-point perspective.'],
  apps: ['4:5', 'Three floating glass smartphones at staggered depth, screens made only of plain coloured blocks, joined by thin glowing lines.'],
  texture: ['16:9', 'Flowing silky smoke-like waves of deep blue light, very dark on the left half, soft and minimal wallpaper.'],
};

const key = process.env.GEMINI_API_KEY;
if (!key) throw new Error('Set GEMINI_API_KEY first.');
const names = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(IMAGES);

for (const name of names) {
  if (!IMAGES[name]) throw new Error(`Unknown image "${name}". Choose from: ${Object.keys(IMAGES).join(', ')}`);
  const [aspectRatio, prompt] = IMAGES[name];
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
    body: JSON.stringify({ contents: [{ parts: [{ text: prompt + STYLE }] }], generationConfig: { responseModalities: ['IMAGE'], imageConfig: { aspectRatio, imageSize: '2K' } } }),
  });
  const data = await res.json();
  const image = data.candidates?.[0]?.content?.parts?.find((p) => p.inlineData);
  if (!image) {
    console.error(`${name}: failed (${res.status}) ${data.error?.message?.split('\n')[0] ?? 'no image returned'}`);
    process.exitCode = 1;
    continue;
  }
  await sharp(Buffer.from(image.inlineData.data, 'base64')).resize({ width: aspectRatio === '16:9' ? 1920 : 1200, withoutEnlargement: true }).webp({ quality: 90 }).toFile(`src/assets/images/art/${name}.webp`);
  console.log(`${name}: saved`);
}
