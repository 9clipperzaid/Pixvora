import { site } from "@/lib/site";

/**
 * Primary logo, from the Figma file "Pixvora Studio — Logo" (component "05 Primary logo — dark"):
 * the crop-P mark, then "pixvora" (Plus Jakarta Sans Bold) and "studio" (Medium, warm grey).
 * Proportions follow the design: mark 84, gap 20, type 44 (scaled through --logo-h).
 */
export default function Logo({ showWord = true }: { showWord?: boolean }) {
  return (
    <span className="brand">
      {/* eslint-disable-next-line @next/next/no-img-element -- tiny static SVG, no optimisation needed */}
      <img src="/brand/mark-dark.svg" alt="" width={84} height={84} className="brand__mark" />
      {showWord && (
        <span className="brand__word" aria-hidden="true">
          pixvora<span> studio</span>
        </span>
      )}
      <span className="sr-only">{site.name}</span>
    </span>
  );
}
