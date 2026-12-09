import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowDown, ArrowRight, ArrowUpRight, AudioLines, BadgeCheck, CheckCircle2, CircleHelp, Download, FileVideo2, Gauge, Globe2, LockKeyhole, Play, ShieldCheck, Smartphone, Sparkles, Video } from 'lucide-react';
import DownloadTool from '@/components/download-tool';
import GlassCard from '@/components/glass-card';
import FAQAccordion from '@/components/faq-accordion';
import AdSlot from '@/components/ad-slot';
import Reveal from '@/components/reveal';
import { faqs } from '@/lib/faqs';
import { absoluteUrl, SITE_DESCRIPTION, SITE_NAME } from '@/lib/site';

export const metadata: Metadata = {
  title: 'TikTok Video Downloader — Download TikTok Videos in HD',
  description: 'Download public TikTok videos in HD, without watermark when the source provides it. Paste a TikTok link, preview the video, and save MP4 or audio directly to your device.',
  alternates: { canonical: '/' },
  openGraph: { title: 'TikSave Pro — TikTok Video Downloader', description: SITE_DESCRIPTION, url: absoluteUrl('/') },
};

const features = [
  { icon: Video, tag: 'VIDEO', title: 'TikTok video downloader', text: 'Download available public TikTok videos as MP4 and keep a copy on your phone, tablet, or computer.' },
  { icon: Sparkles, tag: 'NO WATERMARK', title: 'Clean video option', text: 'Choose the HD no-watermark option when the provider makes that version available for the post.' },
  { icon: AudioLines, tag: 'MP3 AUDIO', title: 'Extract audio', text: 'Save the available sound as an MP3 file for personal reference or an edit you are authorized to make.' },
  { icon: Gauge, tag: 'FAST FLOW', title: 'Simple link to download', text: 'Paste a public TikTok URL, fetch its details, then choose the file format. No complicated steps.' },
  { icon: Smartphone, tag: 'ALL DEVICES', title: 'Works on mobile & desktop', text: 'Use your browser on Android, iPhone, Windows, Mac, or tablet. No app installation required.' },
  { icon: ShieldCheck, tag: 'PRIVACY', title: 'No TikTok login needed', text: 'We do not ask for your TikTok password. Private and login-protected videos are not supported.' },
];
const steps = [
  { icon: Globe2, n: '01', title: 'Copy TikTok link', text: 'Open the public TikTok video, tap Share, and copy its link.' },
  { icon: Play, n: '02', title: 'Paste & preview', text: 'Paste the URL above and tap Fetch Video to load available video details.' },
  { icon: Download, n: '03', title: 'Download video', text: 'Choose HD MP4, standard MP4, or MP3 audio when available.' },
];
const webApplicationJsonLd = {
  '@context': 'https://schema.org', '@type': 'WebApplication', name: SITE_NAME, url: absoluteUrl('/'), applicationCategory: 'MultimediaApplication', operatingSystem: 'Any', browserRequirements: 'Requires JavaScript and a modern browser', description: SITE_DESCRIPTION, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, featureList: ['TikTok video downloader', 'HD MP4 download', 'Available no-watermark video option', 'MP3 audio extraction'],
};
const faqJsonLd = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(item => ({ '@type': 'Question', name: item.question, acceptedAnswer: { '@type': 'Answer', text: item.answer } })) };

export default function HomePage() {
  return <>
    <section className="hero-stage relative isolate overflow-hidden">
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0 -z-10" />
      <div aria-hidden="true" className="hero-orb hero-orb-a pointer-events-none absolute -z-10" />
      <div aria-hidden="true" className="hero-orb hero-orb-b pointer-events-none absolute -z-10" />
      <div aria-hidden="true" className="hero-orb hero-orb-c pointer-events-none absolute -z-10" />
      <div className="container-shell relative pb-20 pt-16 sm:pb-28 sm:pt-24 lg:pt-28">
        <div className="mx-auto max-w-5xl text-center">
          <div className="hero-pill mx-auto inline-flex items-center gap-2 rounded-full px-4 py-2 text-[11px] font-bold uppercase tracking-[.18em]">
            <span className="live-dot" /> Free online TikTok downloader
          </div>
          <h1 className="hero-title mx-auto mt-8 max-w-5xl font-display text-[clamp(2.75rem,8.5vw,6.8rem)] font-extrabold leading-[.96] tracking-[-.07em] text-white">
            TikTok Video<br className="hidden sm:block" /> <span className="hero-gradient">Downloader.</span>
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-base leading-7 text-zinc-300 sm:text-lg sm:leading-8">
            Download TikTok videos in HD, with no watermark when available. Paste a video link, preview it, and save MP4 or audio directly to your device.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs font-medium text-zinc-300 sm:text-sm">
            <span className="inline-flex items-center gap-2"><CheckCircle2 size={16} className="text-cyan-300" /> HD video options</span>
            <span className="inline-flex items-center gap-2"><CheckCircle2 size={16} className="text-cyan-300" /> No app required</span>
            <span className="inline-flex items-center gap-2"><CheckCircle2 size={16} className="text-cyan-300" /> No TikTok login</span>
          </div>
        </div>

        <div className="relative mx-auto mt-14 max-w-4xl sm:mt-16">
          <div className="tool-halo absolute -inset-2 rounded-[32px]" />
          <div className="tool-frame glass relative rounded-[30px] p-3 sm:p-6">
            <div className="mb-5 flex items-center justify-between px-1 sm:px-2">
              <div className="flex items-center gap-3">
                <span className="tool-icon grid h-10 w-10 place-items-center rounded-2xl"><Download size={19} /></span>
                <div className="text-left"><p className="text-sm font-bold tracking-wide text-white">TikTok video downloader</p><p className="text-[11px] text-zinc-400">Paste your video URL below</p></div>
              </div>
              <span className="status-chip inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[10px] font-bold tracking-wider"><span className="live-dot" /> ONLINE</span>
            </div>
            <DownloadTool />
            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-white/[.09] pt-4 text-[10px] font-semibold uppercase tracking-[.12em] text-zinc-500">
              <span className="inline-flex items-center gap-1.5"><LockKeyhole size={12} /> No account login</span>
              <span className="inline-flex items-center gap-1.5"><FileVideo2 size={12} /> MP4 video</span>
              <span className="inline-flex items-center gap-1.5"><AudioLines size={12} /> MP3 audio</span>
            </div>
          </div>
          <div className="tool-float tool-float-left pointer-events-none absolute -bottom-8 left-[5%] hidden items-center gap-2 rounded-2xl px-4 py-3 sm:flex"><span className="grid h-8 w-8 place-items-center rounded-xl bg-cyan-300/10 text-cyan-200"><FileVideo2 size={16}/></span><span className="text-xs font-semibold text-zinc-200">HD video</span></div>
          <div className="tool-float tool-float-right pointer-events-none absolute -right-2 top-16 hidden items-center gap-2 rounded-2xl px-4 py-3 sm:flex"><span className="grid h-8 w-8 place-items-center rounded-xl bg-rose-300/10 text-rose-200"><AudioLines size={16}/></span><span className="text-xs font-semibold text-zinc-200">MP3 audio</span></div>
        </div>
        <p className="mx-auto mt-8 max-w-2xl text-center text-[11px] leading-5 text-zinc-500">Only download videos you own or have permission to save. Private videos are not supported. TikSave Pro is an independent service and is not affiliated with TikTok.</p>
        <div className="mt-10 flex justify-center"><a href="#features" className="group inline-flex items-center gap-2 text-xs font-semibold text-zinc-400 transition hover:text-cyan-200">Explore features <ArrowDown size={14} className="transition group-hover:translate-y-1" /></a></div>
      </div>
    </section>

    <div className="container-shell py-7"><AdSlot size="leaderboard" /></div>

    <section id="features" className="section-space">
      <div className="container-shell">
        <div className="mx-auto max-w-3xl text-center"><p className="eyebrow">Everything you need</p><h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-[-.05em] text-white sm:text-5xl">A better way to download TikTok videos.</h2><p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base">One clean downloader for video, audio, and everyday devices. No extra software or confusing workflow.</p></div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => <Reveal key={feature.tag} delay={(index % 3) * .06}><GlassCard variant="medium" className="feature-card group relative h-full overflow-hidden rounded-[25px] p-6 sm:p-7">
            <div className="feature-card-glow absolute -right-16 -top-16 h-44 w-44 rounded-full blur-3xl" />
            <div className="relative flex items-center justify-between"><span className="feature-icon grid h-12 w-12 place-items-center rounded-2xl"><feature.icon size={22}/></span><span className="feature-tag rounded-full px-2.5 py-1 text-[9px] font-extrabold tracking-[.16em]">{feature.tag}</span></div>
            <h3 className="relative mt-8 font-display text-xl font-bold tracking-tight text-white">{feature.title}</h3><p className="relative mt-3 text-sm leading-7 text-zinc-400">{feature.text}</p>
            <div className="feature-rule relative mt-7 h-px w-full" />
          </GlassCard></Reveal>)}
        </div>
      </div>
    </section>

    <section id="how-it-works" className="workflow-section relative overflow-hidden border-y border-white/[.07] py-20 sm:py-28">
      <div className="workflow-glow pointer-events-none absolute left-1/2 top-0 h-80 w-[50rem] -translate-x-1/2 rounded-full blur-[110px]" />
      <div className="container-shell relative">
        <div className="mx-auto max-w-2xl text-center"><p className="eyebrow">How it works</p><h2 className="mt-4 font-display text-3xl font-bold tracking-[-.05em] text-white sm:text-5xl">Three steps. One video.</h2><p className="mt-4 text-sm leading-7 text-zinc-400">Get your TikTok video from a public link to your device in a few simple steps.</p></div>
        <div className="relative mt-14 grid gap-5 md:grid-cols-3">
          <div aria-hidden="true" className="workflow-line absolute left-[16%] right-[16%] top-9 hidden h-px md:block" />
          {steps.map(step => <Reveal key={step.n}><article className="step-card relative rounded-[25px] p-7 text-center"><span className="step-number relative z-10 mx-auto grid h-[70px] w-[70px] place-items-center rounded-[23px]"><step.icon size={25}/></span><span className="mt-5 block text-[10px] font-extrabold tracking-[.2em] text-cyan-200/70">STEP {step.n}</span><h3 className="mt-2 font-display text-lg font-bold text-white">{step.title}</h3><p className="mt-3 text-sm leading-7 text-zinc-400">{step.text}</p></article></Reveal>)}
        </div>
        <div className="mt-10 text-center"><Link href="/#download-tool" className="gradient-button inline-flex min-h-12 items-center gap-2 rounded-xl px-6 text-sm">Download a TikTok video <ArrowUpRight size={16}/></Link></div>
      </div>
    </section>

    <div className="container-shell py-8"><AdSlot size="rectangle" /></div>

    <section className="section-space">
      <div className="container-shell">
        <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-start">
          <div><p className="eyebrow inline-flex items-center gap-2"><CircleHelp size={15}/> Help center</p><h2 className="mt-4 font-display text-3xl font-bold tracking-[-.05em] text-white sm:text-4xl">Frequently asked questions.</h2><p className="mt-4 max-w-sm text-sm leading-7 text-zinc-400">Learn how TikTok video downloads work, which formats are available, and what to know before saving a video.</p><Link href="/about" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-cyan-200 transition hover:text-white">About TikSave Pro <ArrowRight size={16}/></Link></div>
          <div className="faq-shell rounded-[25px] p-3 sm:p-5"><FAQAccordion /></div>
        </div>
      </div>
    </section>

    <section className="container-shell pb-20 sm:pb-28">
      <div className="final-cta relative overflow-hidden rounded-[30px] px-7 py-12 sm:px-12 sm:py-16">
        <div className="final-cta-orb pointer-events-none absolute -right-20 -top-36 h-96 w-96 rounded-full blur-[100px]" />
        <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center"><div><p className="eyebrow">Ready when you are</p><h2 className="mt-4 max-w-xl font-display text-3xl font-bold tracking-[-.05em] text-white sm:text-4xl">Your TikTok video is one link away.</h2><p className="mt-4 max-w-lg text-sm leading-7 text-zinc-400">Paste a public TikTok video URL and check the available download formats.</p></div><Link href="/#download-tool" className="gradient-button inline-flex min-h-12 items-center gap-3 rounded-xl px-5 text-sm">Start downloading <ArrowUpRight size={17}/></Link></div>
      </div>
    </section>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webApplicationJsonLd) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
  </>;
}
