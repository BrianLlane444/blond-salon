"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/about", label: "Our people" },
  { href: "/products", label: "Products" },
  { href: "/book", label: "Arrange a visit" },
];

export function Navigation() {
  const pathname = usePathname();
  return (
    <nav aria-label="Main navigation">
      {links.map(({ href, label }) => (
        <Link key={href} href={href} className={href === "/book" ? "nav-visit" : undefined}
          aria-current={pathname === href ? "page" : undefined}>
          {label}{href === "/book" && <span aria-hidden="true">↗</span>}
        </Link>
      ))}
    </nav>
  );
}
