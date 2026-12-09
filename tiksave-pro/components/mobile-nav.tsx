'use client';

import Link from 'next/link';
import { ArrowUpRight, Download, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const links = [
  { href: '/', label: 'Home' },
  { href: '/#features', label: 'Features' },
  { href: '/#how-it-works', label: 'How it works' },
  { href: '/blog', label: 'Guides' },
  { href: '/about', label: 'About' },
];

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false);
    }
    function onPointerDown(event: PointerEvent) {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) {
        setOpen(false);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="mobile-nav-root relative z-50 lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-haspopup="true"
        aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        data-menu-open={open ? 'true' : 'false'}
        onClick={() => setOpen(value => !value)}
        className="mobile-menu-button grid h-[42px] w-[42px] min-h-[42px] min-w-[42px] max-h-[42px] max-w-[42px] shrink-0 place-items-center rounded-[14px]"
      >
        {open ? <X size={19} strokeWidth={2.2} aria-hidden="true" /> : <Menu size={19} strokeWidth={2.2} aria-hidden="true" />}
      </button>

      {open && (
        <>
          <button
            type="button"
            tabIndex={-1}
            aria-label="Close navigation menu"
            onClick={() => setOpen(false)}
            className="mobile-menu-backdrop fixed inset-0 z-40 cursor-default"
          />
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="mobile-menu glass absolute right-0 top-[calc(100%+10px)] z-[60] grid w-[min(19rem,calc(100vw-28px))] gap-1 rounded-2xl p-2.5"
          >
            {links.map(link => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="mobile-menu-link flex min-h-11 items-center rounded-xl px-4 py-2.5 text-sm font-semibold"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/#download-tool"
              onClick={() => setOpen(false)}
              className="gradient-button mt-1 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold"
            >
              <Download size={15} aria-hidden="true" /> Download video <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </nav>
        </>
      )}
    </div>
  );
}
