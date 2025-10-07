"use client";

import Container from "@/components/ui/container";
import { Mail, Phone, Linkedin } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/75 backdrop-blur border-b border-black/5">
      {/* gradient line */}
      <div className="h-0.5 w-full bg-gradient-to-r from-purple-600 via-fuchsia-500 to-purple-600"></div>
      <Container className="py-3 flex items-center justify-between">
        <div className="font-serif text-xl tracking-wide">MK Bhavyasree</div>
        <nav className="hidden sm:flex items-center gap-6 text-sm text-neutral-700">
          <a className="link" href="#experience">
            Experience
          </a>
          <a className="link" href="#curation">
            Curation
          </a>
          <a className="link" href="#skills">
            Skills
          </a>
          <a className="link" href="#workshops">
            Workshops
          </a>
        </nav>
        <div className="flex items-center gap-3 text-neutral-700">
          <a
            className="hover:text-purple-700"
            href="tel:+918848179682"
            aria-label="Phone"
          >
            <Phone size={18} />
          </a>
          <a
            className="hover:text-purple-700"
            href="mailto:mkbhavyasree@seed.edu.in"
            aria-label="Email"
          >
            <Mail size={18} />
          </a>
          <a
            className="hover:text-purple-700"
            href="https://www.linkedin.com"
            target="_blank"
            aria-label="LinkedIn"
          >
            <Linkedin size={18} />
          </a>
        </div>
      </Container>
    </header>
  );
}
