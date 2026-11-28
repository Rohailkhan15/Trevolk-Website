"use client";

import { usePathname } from "next/navigation";

/* Header "Let's talk" button. Jumps to the Get in touch section on Home and About, which both have one. */
export default function NavCta() {
  const pathname = usePathname();
  const href = pathname === "/" || pathname === "/about" ? "#contact" : "/#contact";
  return (
    <a href={href} className="btn-amber ml-1 inline-flex shrink-0 items-center whitespace-nowrap px-3 py-2 text-[14px]! sm:ml-3 sm:px-5 sm:py-2.5 sm:text-[15px]!">
      Let&apos;s talk
    </a>
  );
}
