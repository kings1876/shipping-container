// Makes the -480/-640/-800 WebP variants (and logo-400) that SafeImage, HeroImage and the guide <img>s put in srcset.
// Run after adding any photo to public/images (or public/images/guides): node scripts/make-image-variants.cjs
// Existing variants are skipped; delete them first to regenerate.
const sharp = require('sharp'), fs = require('fs'), path = require('path');
const WIDTHS = [480, 640, 800];
(async () => {
  let made = 0;
  for (const dir of ['public/images', 'public/images/guides']) {
    for (const f of fs.readdirSync(dir)) {
      if (!f.endsWith('.webp') || /-(480|640|800)\.webp$/.test(f)) continue;
      for (const w of WIDTHS) {
        const out = path.join(dir, f.replace(/\.webp$/, `-${w}.webp`));
        if (fs.existsSync(out)) continue;
        await sharp(path.join(dir, f)).resize({ width: w, withoutEnlargement: true }).webp({ quality: 68, effort: 5 }).toFile(out);
        made++;
      }
    }
  }
  console.log('variants made:', made);
})();
