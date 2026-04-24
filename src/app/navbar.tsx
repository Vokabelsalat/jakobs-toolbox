"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAVBAR_HEIGHT = 52;

export default function Navbar() {
  const pathname = usePathname();

  const linkStyle = (href: string) => ({
    textDecoration: pathname === href ? "underline" : "none",
  });

  return (
    <nav
      style={{
        zIndex: 1000,
        height: `${NAVBAR_HEIGHT}px`,
        display: "flex",
        gap: "12px",
        alignItems: "center",
        padding: "12px",
        background: "var(--background)",
        borderBottom: "1px solid rgba(127, 127, 127, 0.25)",
      }}
    >
      <Link href="/" style={{ ...linkStyle("/"), fontWeight: 700 }}>
        Jakob&apos;s Toolbox
      </Link>
      <Link href="/table" style={linkStyle("/table")}>
        Data Table
      </Link>
    </nav>
  );
}

export { NAVBAR_HEIGHT };
