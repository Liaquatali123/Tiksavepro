import Link from 'next/link';
import { Archive, ArrowUpRight } from 'lucide-react';
import MobileNav from '@/components/mobile-nav';

const links = [
  { href: '/#audio', label: 'Features' },
  { href: '/blog', label: 'Creator Blog' },
  { href: '/#how-it-works', label: 'How It Works' },
];

export default function SiteHeader() {
  return <header className="site-header sticky top-0 z-40">
    <div className="container-shell flex h-[68px] items-center justify-between gap-4">
      <Link href="/" aria-label="TikSave Pro home" className="inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-offset-4">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-cyan-300 to-rose-500 text-zinc-950 shadow-[0_0_24px_rgba(103,237,242,.18)]"><Archive size={19} strokeWidth={2.5} /></span>
        <span className="font-display text-lg font-extrabold tracking-tight">TikSave <span className="text-cyan-300">Pro</span></span>
      </Link>
      <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
        {links.map(link => <Link key={link.href} href={link.href} className="nav-link text-sm font-medium">{link.label}</Link>)}
      </nav>
      <div className="hidden md:block">
        <Link href="/#download-tool" className="gradient-button inline-flex min-h-10 items-center gap-2 rounded-xl px-4 text-sm">Save a video <ArrowUpRight size={15} /></Link>
      </div>
      <MobileNav />
    </div>
  </header>;
}
