'use client';
import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { faqs } from '@/lib/faqs';

export default function FAQAccordion() {
  const [open, setOpen] = useState<number | null>(0);
  const reduceMotion = useReducedMotion();
  return <div className="glass overflow-hidden rounded-2xl divide-y divide-white/10">
    {faqs.map((item, index) => <div key={item.question}>
      <h3><button id={`faq-question-${index}`} aria-expanded={open === index} aria-controls={`faq-answer-${index}`} onClick={() => setOpen(open === index ? null : index)} className="flex min-h-[64px] w-full items-center justify-between gap-5 px-5 py-4 text-left font-semibold text-zinc-100 transition-colors hover:bg-white/[.035] md:px-6">{item.question}<ChevronDown aria-hidden="true" size={18} className={`living-icon shrink-0 text-cyan-300 transition-transform ${open === index ? 'rotate-180' : ''}`} /></button></h3>
      <AnimatePresence initial={false}>
        {open === index && <motion.div key="answer" id={`faq-answer-${index}`} role="region" aria-labelledby={`faq-question-${index}`} initial={reduceMotion ? false : { height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={reduceMotion ? undefined : { height: 0, opacity: 0 }} transition={{ duration: reduceMotion ? 0 : .22, ease: 'easeOut' }} className="overflow-hidden">
          <div className="px-5 pb-5 text-sm leading-7 text-zinc-400 md:px-6">{item.answer}</div>
        </motion.div>}
      </AnimatePresence>
    </div>)}
  </div>;
}
