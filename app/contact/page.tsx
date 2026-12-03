import type { Metadata } from "next";
import { Camera, LifeBuoy, Briefcase } from "lucide-react";
import ContactForm from "./ContactForm";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <div className="container">
      <header className="page-head">
        <span className="eyebrow">Contact</span>
        <h1>Get in touch</h1>
        <p className="lead">Questions about licensing, want to join as a contributor, or need a team plan? Send us a message.</p>
      </header>

      <div className="contact">
        <div className="contact__info">
          <div className="contact__item">
            <Camera size={22} aria-hidden />
            <div><h3>Contributors</h3><p>Tell us about your photography and share a link to your portfolio.</p></div>
          </div>
          <div className="contact__item">
            <Briefcase size={22} aria-hidden />
            <div><h3>Teams &amp; licensing</h3><p>Ask about team seats, extended licenses and invoice billing.</p></div>
          </div>
          <div className="contact__item">
            <LifeBuoy size={22} aria-hidden />
            <div><h3>Support</h3><p>Trouble with downloads or your account? We&apos;re happy to help.</p></div>
          </div>
        </div>
        <ContactForm />
      </div>
    </div>
  );
}
