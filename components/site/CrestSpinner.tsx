/**
 * The 3D school crest, turning on the spot. The motion is a strip of 36 frames rendered
 * in Blender (public/crest-spin.webp), moved with a CSS transform so it stays smooth
 * while the page is loading. Until the strip has downloaded, a tiny crest embedded in
 * globals.css turns in its place; CREST_READY_SCRIPT (run in the root layout) swaps them.
 * Reduced-motion visitors see it turn at half speed.
 */
export const CREST_READY_SCRIPT = `(function(i){i.src="/crest-spin.webp";i.decode().then(function(){document.documentElement.dataset.crest="ready"},function(){})})(new Image())`;

export default function CrestSpinner({ size = 112, label = "Loading" }: { size?: number; label?: string }) {
  return (
    <div role="status" className="overflow-hidden" style={{ width: size, height: size }}>
      <div aria-hidden="true" className="crest-still h-full w-full" />
      <div aria-hidden="true" className="crest-spin h-full" style={{ width: size * 36 }} />
      <span className="sr-only">{label}</span>
    </div>
  );
}
