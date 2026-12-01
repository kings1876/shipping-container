/** Every photo in public/images has -480 and -800 variants next to it, so phones don't download the 1376px+ original. */
export function imageSrcSet(src: string, fullWidth: number): string | undefined {
  if (!src.startsWith('/images/') || !src.endsWith('.webp') || /-(480|640|800)\.webp$/.test(src)) return undefined;
  const base = src.slice(0, -'.webp'.length);
  return `${base}-480.webp 480w, ${base}-640.webp 640w, ${base}-800.webp 800w, ${src} ${fullWidth}w`;
}
