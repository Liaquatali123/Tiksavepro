'use client';
import Link from 'next/link';
import { ArrowUpRight, Download, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';

const links = [
  { href: '/', label: 'Home' },
  { href: '/#features', label: 'Features' },
  { href: '/#how-it-works', label: 'How it works' },
  { href: '/blog', label: 'Guides' },
  { href: '/about', label: 'About' },
];

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) { if (event.key === 'Escape') setOpen(false); }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return <div className="relative lg:hidden">
    <button type="button" aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} onClick={() => setOpen(value => !value)} className="mobile-menu-button grid h-11 w-11 place-items-center rounded-xl">
      {open ? <X size={20}/> : <Menu size={20}/>}
    </button>
    {open && <>
      <button type="button" aria-label="Close navigation menu" onClick={() => setOpen(false)} className="fixed inset-0 z-40 cursor-default bg-black/50 backdrop-blur-sm"/>
      <nav id="mobile-navigation" aria-label="Mobile navigation" className="mobile-menu glass absolute right-0 top-14 z-50 grid min-w-[min(19rem,calc(100vw-28px))] gap-1 rounded-2xl p-2 shadow-2xl">
        {links.map(link => <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="mobile-menu-link rounded-xl px-4 py-3 text-sm font-semibold">{link.label}</Link>)}
        <Link href="/#download-tool" onClick={() => setOpen(false)} className="gradient-button mt-1 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-4 text-sm"><Download size={16}/> Download video <ArrowUpRight size={15}/></Link>
      </nav>
    </>}
  </div>;
}
