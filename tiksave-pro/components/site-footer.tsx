import Link from 'next/link';
import { ArrowUpRight, AudioLines, Download, Play, ShieldCheck } from 'lucide-react';

export default function SiteFooter() {
  return <footer className="site-footer">
    <div className="container-shell grid gap-10 py-12 md:grid-cols-[1.35fr_.8fr_.8fr] md:py-16">
      <div>
        <Link href="/" className="brand-mark inline-flex items-center gap-3"><span className="brand-symbol grid h-10 w-10 place-items-center rounded-[14px]"><Play size={18} fill="currentColor"/></span><span className="font-display text-lg font-extrabold text-white">TikSave<span className="brand-accent">Pro</span></span></Link>
        <p className="mt-4 max-w-sm text-sm leading-7 text-zinc-400">A simple online TikTok video downloader. Save available public videos in MP4 or audio in MP3 format, right from your browser.</p>
        <div className="mt-5 flex flex-wrap gap-2"><span className="footer-chip"><Download size={12}/> MP4 Video</span><span className="footer-chip"><AudioLines size={12}/> MP3 Audio</span><span className="footer-chip"><ShieldCheck size={12}/> No login</span></div>
      </div>
      <div><h2 className="text-sm font-bold text-white">TikSave Pro</h2><ul className="mt-4 space-y-3 text-sm text-zinc-400"><li><Link className="footer-link" href="/">TikTok Downloader</Link></li><li><Link className="footer-link" href="/#features">Features</Link></li><li><Link className="footer-link" href="/#how-it-works">How it works</Link></li><li><Link className="footer-link" href="/about">About us</Link></li><li><Link className="footer-link" href="/blog">Video guides</Link></li></ul></div>
      <div><h2 className="text-sm font-bold text-white">Information</h2><ul className="mt-4 space-y-3 text-sm text-zinc-400"><li><Link className="footer-link" href="/contact">Contact</Link></li><li><Link className="footer-link" href="/privacy-policy">Privacy policy</Link></li><li><Link className="footer-link" href="/terms">Terms of service</Link></li><li><Link className="footer-link" href="/dmca">Copyright / DMCA</Link></li></ul></div>
      <div className="footer-bottom border-t border-white/[.08] pt-6 text-xs leading-6 text-zinc-500 md:col-span-3"><div className="flex flex-col justify-between gap-3 sm:flex-row"><span>© {new Date().getFullYear()} TikSave Pro. All rights reserved.</span><Link href="/#download-tool" className="inline-flex items-center gap-1 font-semibold text-cyan-200">Back to downloader <ArrowUpRight size={13}/></Link></div><p className="mt-2 max-w-4xl">TikSave Pro is an independent service and is not affiliated with, endorsed by, or sponsored by TikTok or ByteDance. Only download content you own or have permission to save. Trademarks belong to their respective owners.</p></div>
    </div>
  </footer>;
}
