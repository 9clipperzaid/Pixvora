import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="logo" aria-label="Pixvora home">
      <span className="logo__mark" aria-hidden>
        <span />
      </span>
      Pixvora
    </Link>
  );
}
