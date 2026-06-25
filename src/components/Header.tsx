"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { telHref } from "@/lib/site";

const links = [
  { href: "/what-we-do", label: "What We Do" },
  { href: "/about", label: "About Us" },
  { href: "/blog", label: "Blog" },
  { href: "/become-el", label: "Become EL" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`hdr${scrolled ? " scrolled" : ""}`}>
      <nav className="nav">
        <Link href="/" className="logo">
          El<span className="dot">.</span>
        </Link>
        <div className={`nav-links${open ? " open" : ""}`}>
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={pathname.startsWith(l.href) ? "active" : ""}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          <a href={telHref} className="nav-cta" onClick={() => setOpen(false)}>
            Talk to an Expert
          </a>
        </div>
        <button
          className="burger"
          aria-label="Menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span /><span /><span />
        </button>
      </nav>
    </header>
  );
}
