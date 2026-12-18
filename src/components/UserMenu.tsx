"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type MenuLink = { label: string; href: string };

type UserMenuProps = {
  links?: MenuLink[];
};

const DEFAULT_LINKS: MenuLink[] = [
  { label: "Home", href: "/" },
  { label: "Browse stays", href: "/catalog" },
];

const UserMenu = ({ links = DEFAULT_LINKS }: UserMenuProps) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="true"
        aria-label="Open menu"
        className="flex items-center gap-2 rounded-full border border-neutral-200 py-1.5 pl-3 pr-1.5 hover:shadow-md"
      >
        <span aria-hidden="true" className="text-sm leading-none">☰</span>
        <span
          aria-hidden="true"
          className="grid h-7 w-7 place-items-center rounded-full bg-neutral-500 text-xs text-white"
        >
          👤
        </span>
      </button>
      {open && (
        <ul className="absolute right-0 z-30 mt-2 w-48 overflow-hidden rounded-xl bg-white py-2 shadow-lg ring-1 ring-black/5">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className="block px-4 py-2.5 text-sm hover:bg-neutral-100"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default UserMenu;
