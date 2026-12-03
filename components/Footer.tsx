import Link from "next/link";
import Logo from "./Logo";
import { CATEGORIES } from "@/lib/photos";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Logo />
            <p>High-resolution photos you can use anywhere. Free to download, simple to license.</p>
          </div>
          <div>
            <h3>Explore</h3>
            <ul>
              {CATEGORIES.map((c) => (
                <li key={c}>
                  <Link href={`/explore?category=${c}`}>{c}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Company</h3>
            <ul>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/pricing">Pricing</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3>Creators</h3>
            <ul>
              <li><Link href="/contact">Become a contributor</Link></li>
              <li><Link href="/pricing#faq">License FAQ</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} Pixvora. All rights reserved.</span>
          <span>Sample images via Lorem Picsum</span>
        </div>
      </div>
    </footer>
  );
}
