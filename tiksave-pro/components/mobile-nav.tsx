'use client';
import Link from 'next/link';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';

const links = [
  { href: '/', label: 'Home' },
  { href: '/#audio', label: 'Features' },
  { href: '/blog', label: 'Creator Blog' },
  { href: '/#how-it-works', label: 'How It Works' },
];

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return <div className="relative md:hidden">
    <button type="button" aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} onClick={() => setOpen(value => !value)} className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[.035] text-zinc-100 transition hover:bg-white/10">
      {open ? <X size={20} /> : <Menu size={20} />}
    </button>
    {open && <>
      <button type="button" aria-label="Close navigation menu" onClick={() => setOpen(false)} className="fixed inset-0 z-40 cursor-default bg-black/35 backdrop-blur-[2px]" />
      <nav id="mobile-navigation" aria-label="Mobile navigation" className="glass absolute right-0 top-14 z-50 grid min-w-[min(18rem,calc(100vw-28px))] gap-1 rounded-2xl p-2 shadow-2xl">
        {links.map(link => <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 text-sm font-medium text-zinc-200 transition hover:bg-white/[.07] hover:text-white">{link.label}</Link>)}
        <Link href="/#download-tool" onClick={() => setOpen(false)} className="gradient-button mt-1 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm">Save a video <ArrowUpRight size={15} /></Link>
      </nav>
    </>}
  </div>;
}
