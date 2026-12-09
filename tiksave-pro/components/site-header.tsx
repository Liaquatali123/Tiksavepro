'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowUpRight, Download, Play } from 'lucide-react';
import MobileNav from '@/components/mobile-nav';

const links = [
  { href: '/#features', label: 'Features' },
  { href: '/#how-it-works', label: 'How it works' },
  { href: '/blog', label: 'Guides' },
  { href: '/about', label: 'About' },
];

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY > 18);
    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollState);
  }, []);

  return <header className={`site-header sticky top-0 z-40 ${scrolled ? 'is-scrolled' : 'is-at-top'}`}>
    <div className="container-shell flex h-[72px] items-center justify-between gap-4">
      <Link href="/" aria-label="TikSave Pro home" className="brand-mark inline-flex items-center gap-3 rounded-lg">
        <span className="brand-symbol grid h-10 w-10 place-items-center rounded-[14px]"><span className="relative"><Play size={17} fill="currentColor" strokeWidth={1.5}/><Download size={10} className="absolute -bottom-2 -right-2 rounded-full bg-[#111722]"/></span></span>
        <span className="font-display text-[19px] font-extrabold tracking-[-.04em] text-white">TikSave<span className="brand-accent">Pro</span><span className="mt-[-2px] block text-[8px] font-bold uppercase tracking-[.22em] text-zinc-500">TikTok video downloader</span></span>
      </Link>
      <nav aria-label="Main navigation" className="hidden items-center gap-8 lg:flex">
        {links.map(link => <Link key={link.href} href={link.href} className="nav-link text-[13px] font-semibold">{link.label}</Link>)}
      </nav>
      <div className="hidden lg:block"><Link href="/#download-tool" className="header-cta inline-flex min-h-11 items-center gap-2 rounded-xl px-4 text-[13px] font-bold"><Download size={15}/> Download video <ArrowUpRight size={14}/></Link></div>
      <MobileNav />
    </div>
  </header>;
}
