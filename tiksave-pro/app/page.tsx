import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowDown, ArrowRight, AudioLines, BadgeCheck, Check, CheckCircle2, CloudDownload, FileVideo2, Fingerprint, FolderOpen, Gauge, LockKeyhole, MoveUpRight, Play, ScanLine, ShieldCheck, Sparkles, WandSparkles, Workflow } from 'lucide-react';
import DownloadTool from '@/components/download-tool';
import FAQAccordion from '@/components/faq-accordion';
import AdSlot from '@/components/ad-slot';
import Reveal from '@/components/reveal';
import { faqs } from '@/lib/faqs';
import { absoluteUrl, SITE_DESCRIPTION, SITE_NAME } from '@/lib/site';

export const metadata: Metadata = {
  title: 'TikTok Video Saver for Your Own Creator Archive',
  description: 'Back up public TikTok videos you created or are authorized to save. Get creator-friendly HD video and audio archive options in a simple browser workflow.',
  alternates: { canonical: '/' },
  openGraph: { title: 'TikSave Pro — Creator Backup Utility', description: SITE_DESCRIPTION, url: absoluteUrl('/') },
};

const features = [
  { icon: FileVideo2, number: '01', title: 'HD video archive', text: 'Save a high-quality copy of your own public creator posts when the source provider offers an HD file.', tone: 'cyan' },
  { icon: AudioLines, number: '02', title: 'Audio, separated', text: 'Keep an audio-only reference for editing, review, or your own production archive when available.', tone: 'pink' },
  { icon: Gauge, number: '03', title: 'No-fuss workflow', text: 'One public link, a clear preview, and the available formats. No confusing multi-step setup.', tone: 'violet' },
  { icon: Fingerprint, number: '04', title: 'Privacy-minded', text: 'No TikTok password or private account login is requested. Public post URLs only.', tone: 'blue' },
  { icon: FolderOpen, number: '05', title: 'Your archive, your files', text: 'Downloads go through your browser. TikSave Pro does not create a personal media library.', tone: 'amber' },
  { icon: ShieldCheck, number: '06', title: 'Rights-aware', text: 'Designed for work you own or have permission to save. A download is not a license to repost.', tone: 'green' },
];
const steps = [
  { n: '01', title: 'Drop your link', text: 'Copy a public TikTok post URL and paste it into the archive field.' },
  { n: '02', title: 'Check the preview', text: 'Review the creator and post details so you know you have the right video.' },
  { n: '03', title: 'Choose your file', text: 'Pick an available video or audio format and save it directly to your device.' },
];

const webApplicationJsonLd = {
  '@context': 'https://schema.org', '@type': 'WebApplication', name: SITE_NAME, url: absoluteUrl('/'), applicationCategory: 'MultimediaApplication', operatingSystem: 'Any', browserRequirements: 'Requires JavaScript and a modern browser', description: SITE_DESCRIPTION, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, featureList: ['Personal creator backup workflow', 'Public link metadata preview', 'Available video and audio archive formats'],
};
const faqJsonLd = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(item => ({ '@type': 'Question', name: item.question, acceptedAnswer: { '@type': 'Answer', text: item.answer } })) };

export default function HomePage() {
  return <>
    <section className="relative isolate overflow-hidden border-b border-white/[.07]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-[-26rem] h-[54rem] w-[70rem] -translate-x-1/2 rounded-full bg-cyan-400/[.11] blur-[130px]" />
        <div className="absolute -left-56 top-64 h-[34rem] w-[34rem] rounded-full bg-blue-600/[.13] blur-[120px]" />
        <div className="absolute -right-56 top-80 h-[34rem] w-[34rem] rounded-full bg-rose-500/[.12] blur-[120px]" />
        <div className="absolute inset-0 opacity-[.16] [background-image:linear-gradient(rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.08)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:linear-gradient(to_bottom,black,transparent_88%)]" />
      </div>

      <div className="container-shell relative pb-20 pt-16 sm:pb-28 sm:pt-24 lg:pt-28">
        <div className="mx-auto max-w-5xl text-center">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-cyan-200/20 bg-cyan-200/[.07] px-4 py-2 text-[11px] font-bold uppercase tracking-[.2em] text-cyan-100 shadow-[0_0_35px_rgba(34,211,238,.09)]">
            <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-300 opacity-60" /><span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-300" /></span>
            Creator archive · Free to use
          </div>
          <h1 className="mx-auto mt-8 max-w-5xl font-display text-[clamp(2.8rem,8vw,6.6rem)] font-extrabold leading-[.98] tracking-[-.065em] text-white">
            Your videos.<br className="hidden sm:block" /> <span className="bg-gradient-to-r from-cyan-200 via-sky-300 to-rose-300 bg-clip-text text-transparent">Your archive.</span>
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-base leading-7 text-zinc-300 sm:text-lg sm:leading-8">
            Keep a clean copy of the TikTok creations you own. Preview the post, choose an available format, and save it straight to your device.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs font-medium text-zinc-400 sm:text-sm">
            <span className="inline-flex items-center gap-2"><CheckCircle2 size={16} className="text-cyan-300" /> No TikTok login</span>
            <span className="inline-flex items-center gap-2"><CheckCircle2 size={16} className="text-cyan-300" /> Public links only</span>
            <span className="inline-flex items-center gap-2"><CheckCircle2 size={16} className="text-cyan-300" /> Browser downloads</span>
          </div>
        </div>

        <div className="relative mx-auto mt-14 max-w-4xl sm:mt-16">
          <div className="absolute -inset-[1px] rounded-[30px] bg-gradient-to-r from-cyan-300/60 via-blue-400/25 to-rose-400/60 opacity-70 blur-[1px]" />
          <div className="relative rounded-[29px] border border-white/10 bg-[#0b0f18]/90 p-3 shadow-[0_30px_100px_rgba(0,0,0,.55),0_0_70px_rgba(34,211,238,.08)] backdrop-blur-2xl sm:p-6">
            <div className="mb-4 flex items-center justify-between px-1 sm:px-2">
              <div className="flex items-center gap-2.5"><span className="grid h-8 w-8 place-items-center rounded-xl bg-cyan-300/10 text-cyan-200"><ScanLine size={17} /></span><div className="text-left"><p className="text-xs font-bold tracking-wide text-white">VIDEO ARCHIVE</p><p className="text-[10px] text-zinc-500">Paste a public post URL to begin</p></div></div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300/15 bg-emerald-300/[.06] px-2.5 py-1 text-[10px] font-semibold text-emerald-200"><span className="h-1.5 w-1.5 rounded-full bg-emerald-300" /> READY</span>
            </div>
            <DownloadTool />
            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-white/[.07] pt-4 text-[10px] font-medium uppercase tracking-[.12em] text-zinc-600">
              <span className="inline-flex items-center gap-1.5"><LockKeyhole size={12} /> No account access</span><span className="inline-flex items-center gap-1.5"><CloudDownload size={12} /> Direct to device</span><span className="inline-flex items-center gap-1.5"><BadgeCheck size={12} /> Rights-first use</span>
            </div>
          </div>
          <div className="pointer-events-none absolute -bottom-8 left-[8%] hidden h-16 w-16 rounded-2xl border border-cyan-200/15 bg-cyan-200/[.05] shadow-[0_0_45px_rgba(34,211,238,.12)] backdrop-blur-xl sm:block" />
          <div className="pointer-events-none absolute -right-5 top-16 hidden h-24 w-24 rounded-full border border-rose-200/10 bg-rose-300/[.04] blur-[1px] sm:block" />
        </div>
        <p className="mx-auto mt-8 max-w-2xl text-center text-[11px] leading-5 text-zinc-600">Only archive content you created or are authorized to save. Media is processed by a third-party provider; TikSave Pro does not store a personal media library.</p>
        <div className="mt-12 flex justify-center"><a href="#capabilities" className="group inline-flex items-center gap-2 text-xs font-semibold text-zinc-500 transition hover:text-cyan-200">Explore the toolkit <ArrowDown size={14} className="transition group-hover:translate-y-1" /></a></div>
      </div>
    </section>

    <div className="container-shell py-7"><AdSlot size="leaderboard" /></div>

    <section id="capabilities" className="section-space">
      <div className="container-shell">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div><p className="eyebrow">Everything in its place</p><h2 className="mt-4 max-w-2xl font-display text-3xl font-bold leading-tight tracking-[-.04em] text-white sm:text-5xl">A smarter home for<br className="hidden sm:block" /> your short-form work.</h2></div>
          <p className="max-w-md text-sm leading-7 text-zinc-400">A focused utility, not another complicated creator dashboard. Just the tools you need to keep your own work close.</p>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => <Reveal key={feature.number} delay={(index % 3) * .06}>
            <article className="group relative h-full overflow-hidden rounded-[24px] border border-white/[.085] bg-gradient-to-br from-white/[.065] to-white/[.018] p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-200/25 hover:shadow-[0_22px_65px_rgba(0,0,0,.28)] sm:p-7">
              <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-cyan-300/[.055] blur-3xl transition group-hover:bg-cyan-300/[.12]" />
              <div className="relative flex items-center justify-between"><span className="grid h-12 w-12 place-items-center rounded-2xl border border-cyan-200/15 bg-cyan-200/[.07] text-cyan-200 transition group-hover:scale-105"><feature.icon size={22} /></span><span className="font-display text-4xl font-black tracking-[-.06em] text-white/[.08]">{feature.number}</span></div>
              <h3 className="relative mt-9 font-display text-xl font-bold tracking-tight text-white">{feature.title}</h3><p className="relative mt-3 text-sm leading-7 text-zinc-400">{feature.text}</p>
              <div className="relative mt-7 h-px w-full bg-gradient-to-r from-cyan-200/25 via-white/5 to-transparent" />
            </article>
          </Reveal>)}
        </div>
      </div>
    </section>

    <section className="relative overflow-hidden border-y border-white/[.06] bg-[#0c1019]/80 py-20 sm:py-28">
      <div aria-hidden="true" className="absolute left-1/2 top-0 h-72 w-[46rem] -translate-x-1/2 rounded-full bg-blue-500/[.09] blur-[110px]" />
      <div className="container-shell relative">
        <div className="mx-auto max-w-2xl text-center"><p className="eyebrow">Three steps. No clutter.</p><h2 className="mt-4 font-display text-3xl font-bold tracking-[-.04em] text-white sm:text-5xl">From link to local file.</h2><p className="mt-4 text-sm leading-7 text-zinc-400">A straightforward flow that keeps you in control of what gets saved.</p></div>
        <div className="relative mt-14 grid gap-5 md:grid-cols-3">
          <div aria-hidden="true" className="absolute left-[16%] right-[16%] top-8 hidden h-px bg-gradient-to-r from-cyan-300/0 via-cyan-200/30 to-rose-300/0 md:block" />
          {steps.map((step, index) => <Reveal key={step.n} delay={index * .09}><article className="relative rounded-[24px] border border-white/[.08] bg-[#111722]/75 p-7 text-center shadow-[0_16px_55px_rgba(0,0,0,.18)] backdrop-blur-xl">
            <span className="relative z-10 mx-auto grid h-16 w-16 place-items-center rounded-2xl border border-cyan-200/20 bg-[#101c29] font-display text-xl font-extrabold text-cyan-100 shadow-[0_0_35px_rgba(34,211,238,.10)]">{step.n}</span>
            <h3 className="mt-7 font-display text-lg font-bold text-white">{step.title}</h3><p className="mt-3 text-sm leading-7 text-zinc-400">{step.text}</p>
          </article></Reveal>)}
        </div>
      </div>
    </section>

    <section className="container-shell py-8"><AdSlot size="rectangle" /></section>

    <section className="section-space">
      <div className="container-shell">
        <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-start">
          <div><p className="eyebrow">Need a little clarity?</p><h2 className="mt-4 font-display text-3xl font-bold tracking-[-.04em] text-white sm:text-4xl">Questions, answered.</h2><p className="mt-4 max-w-sm text-sm leading-7 text-zinc-400">A few important details about formats, privacy, and using creator content responsibly.</p><Link href="/about" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-cyan-200 transition hover:text-white">About TikSave Pro <ArrowRight size={16} /></Link></div>
          <div className="rounded-[24px] border border-white/[.08] bg-white/[.025] p-3 sm:p-5"><FAQAccordion /></div>
        </div>
      </div>
    </section>

    <section className="container-shell pb-20 sm:pb-28">
      <div className="relative overflow-hidden rounded-[30px] border border-white/10 bg-[#101722] px-7 py-12 sm:px-12 sm:py-16">
        <div className="absolute -right-20 -top-36 h-96 w-96 rounded-full bg-cyan-300/[.10] blur-[100px]" /><div className="absolute -bottom-40 left-1/3 h-80 w-80 rounded-full bg-rose-400/[.08] blur-[100px]" />
        <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center"><div><p className="eyebrow">Keep creating</p><h2 className="mt-4 max-w-xl font-display text-3xl font-bold tracking-[-.04em] text-white sm:text-4xl">Your next edit starts with a good archive.</h2><p className="mt-4 max-w-lg text-sm leading-7 text-zinc-400">Explore practical guides for a more reliable short-form production workflow.</p></div><Link href="/blog" className="inline-flex min-h-12 items-center gap-3 rounded-xl bg-white px-5 text-sm font-bold text-zinc-950 transition hover:bg-cyan-100">Explore creator guides <MoveUpRight size={17} /></Link></div>
      </div>
    </section>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webApplicationJsonLd) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
  </>;
}
