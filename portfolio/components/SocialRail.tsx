import { site } from "@/lib/site";
import { SocialIcon } from "./Icons";

/** Fixed column of social links on the left edge (wide screens only). */
export default function SocialRail() {
  return (
    <nav className="rail" aria-label="Social profiles">
      {site.socials.map((s) => (
        <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
          <SocialIcon name={s.label} />
        </a>
      ))}
    </nav>
  );
}
