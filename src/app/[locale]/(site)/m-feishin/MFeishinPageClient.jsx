'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { useTheme } from 'next-themes';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  CircleAlert,
  CircleCheck,
  Code2,
  Download,
  Github,
  Heart,
  Mic2,
  Music2,
  Server,
  Smartphone,
  Sparkles,
  Tv,
  Wrench,
} from 'lucide-react';
import Button from '@/app/[locale]/(site)/sections/ui/Button';
import MFeishinSignature from './MFeishinSignature';

const REPO_URL = 'https://github.com/Zannael/m-feishin';
const RELEASES_URL = `${REPO_URL}/releases`;

const DARK_THEME = {
  surface: '#0E0F0C',
  card: '#181A15',
  active: '#22251E',
  seed: '#9BC53D',
  accent: '#6FB2F0',
  ink: '#F4F7EE',
  muted: '#CDD3C4',
  subtle: '#8F9686',
  onSeed: '#0E0F0C',
};

const LIGHT_THEME = {
  surface: '#F6F8F1',
  card: '#FFFFFF',
  active: '#ECF0E3',
  seed: '#4D7A0F',
  accent: '#0063A3',
  ink: '#111310',
  muted: '#3D4237',
  subtle: '#626A59',
  onSeed: '#FFFFFF',
};

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 55, damping: 18 },
  },
};

function MCard({ children, className = '', style = {} }) {
  return (
    <div
      className={`rounded-3xl border p-6 ${className}`}
      style={{
        backgroundColor: 'var(--mfeishin-card)',
        borderColor: 'var(--mfeishin-card-border)',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export default function MFeishinPageClient() {
  const t = useTranslations('MFeishin');
  const { resolvedTheme } = useTheme();
  const reduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState('layers');
  const [selectedLayer, setSelectedLayer] = useState(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = !mounted || resolvedTheme === 'dark';
  const C = isDark ? DARK_THEME : LIGHT_THEME;
  const cardBorder = isDark ? 'rgba(244,247,238,0.14)' : 'rgba(17,19,16,0.14)';

  const capabilities = [
    {
      id: 'servers',
      icon: <Server size={28} style={{ color: C.seed }} />,
      title: t('capabilities.servers.title'),
      desc: t('capabilities.servers.desc'),
    },
    {
      id: 'playback',
      icon: <Music2 size={28} style={{ color: C.accent }} />,
      title: t('capabilities.playback.title'),
      desc: t('capabilities.playback.desc'),
    },
    {
      id: 'lyrics',
      icon: <Mic2 size={28} style={{ color: C.seed }} />,
      title: t('capabilities.lyrics.title'),
      desc: t('capabilities.lyrics.desc'),
    },
    {
      id: 'tv',
      icon: <Tv size={28} style={{ color: C.accent }} />,
      title: t('capabilities.tv.title'),
      desc: t('capabilities.tv.desc'),
    },
  ];

  const layers = [0, 1, 2, 3, 4].map((index) => ({
    id: `layer-${index}`,
    badge: t(`explorer.layers.${index}.badge`),
    title: t(`explorer.layers.${index}.title`),
    path: t(`explorer.layers.${index}.path`),
    summary: t(`explorer.layers.${index}.summary`),
    contract: t(`explorer.layers.${index}.contract`),
  }));

  const portMap = [0, 1, 2, 3, 4, 5, 6, 7].map((index) => ({
    from: t(`explorer.port.${index}.from`),
    to: t(`explorer.port.${index}.to`),
  }));

  const signals = [0, 1, 2, 3].map((index) => ({
    name: t(`explorer.signals.${index}.name`),
    value: t(`explorer.signals.${index}.value`),
    note: t(`explorer.signals.${index}.note`),
  }));

  const platforms = [
    { id: 'phone', icon: Smartphone, accent: C.seed },
    { id: 'tv', icon: Tv, accent: C.accent },
    { id: 'build', icon: Code2, accent: C.seed },
  ];

  const faq = [0, 1, 2, 3].map((index) => ({
    question: t(`faq.${index}.question`),
    answer: t(`faq.${index}.answer`),
  }));

  return (
    <main
      className="min-h-screen pt-32 pb-20 overflow-x-hidden"
      style={{
        backgroundColor: C.surface,
        color: C.ink,
        '--mfeishin-card': C.card,
        '--mfeishin-card-border': cardBorder,
      }}
    >
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 mt-5 lg:mt-16">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-center">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: -24 }}
            animate={reduceMotion ? undefined : { opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-bold uppercase tracking-widest mb-6"
              style={{ backgroundColor: `${C.seed}1A`, color: C.seed }}
            >
              <Music2 size={14} className={reduceMotion ? '' : 'animate-pulse'} aria-hidden="true" />
              <span>{t('badge')}</span>
            </div>

            <div className="flex items-center gap-4 mb-5">
              <div
                className="relative h-16 w-16 md:h-20 md:w-20 rounded-2xl overflow-hidden border shrink-0"
                style={{ borderColor: `${C.seed}66`, backgroundColor: '#FFFFFF' }}
              >
                <Image
                  src="/m-feishin/logo.webp"
                  alt="m-feishin logo"
                  fill
                  sizes="(min-width: 768px) 80px, 64px"
                  className="object-contain scale-125"
                  priority
                />
              </div>
              <h1 className="font-display text-6xl md:text-8xl font-bold leading-[0.9]" style={{ color: C.ink }}>
                m-feishin
              </h1>
            </div>

            <p className="text-2xl md:text-3xl font-display font-bold mb-5" style={{ color: C.seed }}>
              {t('tagline')}
            </p>

            <p className="text-xl leading-relaxed max-w-2xl mb-4" style={{ color: C.muted }}>
              {t('description')}
            </p>

            <p className="text-base md:text-lg leading-relaxed max-w-2xl mb-8" style={{ color: C.subtle }}>
              {t('supporting')}
            </p>

            <div className="flex flex-wrap gap-3 mb-8">
              {[t('chips.0'), t('chips.1'), t('chips.2'), t('chips.3')].map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-[0.16em]"
                  style={{ borderColor: `${C.seed}55`, backgroundColor: `${C.seed}12`, color: C.muted }}
                >
                  {chip}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-4 mt-8">
              <a href={RELEASES_URL} target="_blank" rel="noopener noreferrer">
                <Button
                  variant="primary"
                  className="px-7 py-4 text-base gap-2"
                  style={{ backgroundColor: C.seed, color: C.onSeed, borderColor: C.ink }}
                >
                  <Download size={18} aria-hidden="true" />
                  {t('cta_release')}
                </Button>
              </a>
              <a
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full font-display font-bold uppercase tracking-wide transition-all duration-200 border-2 hover:opacity-85 focus:outline-none focus:ring-2"
                style={{ backgroundColor: C.card, color: C.ink, borderColor: cardBorder }}
              >
                <Github size={18} aria-hidden="true" />
                {t('cta_repo')}
              </a>
              <a
                href="#architecture"
                className="inline-flex items-center justify-center px-7 py-4 rounded-full font-display font-bold uppercase tracking-wide transition-all duration-200 border-2 hover:opacity-85 focus:outline-none focus:ring-2"
                style={{ backgroundColor: 'transparent', color: C.ink, borderColor: cardBorder }}
              >
                {t('cta_architecture')}
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.92 }}
            animate={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <MFeishinSignature />
            <MCard className="relative overflow-hidden backdrop-blur-xl">
              <div className="absolute -top-24 -right-24 w-48 h-48 rounded-full blur-3xl" style={{ backgroundColor: `${C.seed}24` }} />
              <div className="absolute -bottom-24 -left-24 w-52 h-52 rounded-full blur-3xl" style={{ backgroundColor: `${C.accent}22` }} />

              <div className="relative space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs uppercase tracking-[0.2em] font-bold" style={{ color: C.subtle }}>
                    {t('heroCard.label')}
                  </p>
                  <span
                    className="rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider"
                    style={{ backgroundColor: `${C.seed}18`, color: C.seed }}
                  >
                    {t('heroCard.status')}
                  </span>
                </div>

                <div className="rounded-2xl border p-4" style={{ borderColor: cardBorder, backgroundColor: C.active }}>
                  <p className="font-display text-2xl font-bold mb-1" style={{ color: C.ink }}>
                    {t('heroCard.serversTitle')}
                  </p>
                  <p className="text-sm leading-relaxed" style={{ color: C.muted }}>{t('heroCard.serversDesc')}</p>
                </div>

                <div className="rounded-2xl border p-4" style={{ borderColor: cardBorder, backgroundColor: C.active }}>
                  <p className="font-display text-2xl font-bold mb-1" style={{ color: C.ink }}>
                    {t('heroCard.loopTitle')}
                  </p>
                  <p className="text-sm leading-relaxed" style={{ color: C.muted }}>{t('heroCard.loopDesc')}</p>
                </div>

                <div className="rounded-2xl border p-4 space-y-2" style={{ borderColor: cardBorder, backgroundColor: C.active }}>
                  {[0, 1, 2].map((index) => (
                    <p key={index} className="text-sm flex items-start gap-2" style={{ color: C.muted }}>
                      <CircleCheck size={15} className="mt-0.5 shrink-0" style={{ color: C.seed }} aria-hidden="true" />
                      <span>{t(`heroCard.verified.${index}`)}</span>
                    </p>
                  ))}
                </div>
              </div>
            </MCard>
          </motion.div>
        </div>
      </section>

      {/* Capabilities */}
      <section id="architecture" className="max-w-6xl mx-auto px-4 mt-24 scroll-mt-28">
        <div className="max-w-3xl mb-10">
          <p className="text-xs uppercase tracking-[0.2em] font-bold mb-3" style={{ color: C.seed }}>{t('capabilitiesLabel')}</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4" style={{ color: C.ink }}>{t('capabilitiesTitle')}</h2>
          <p className="text-lg leading-relaxed" style={{ color: C.muted }}>{t('capabilitiesSubtitle')}</p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, margin: '-80px' }}
          className="grid md:grid-cols-2 gap-6"
        >
          {capabilities.map((entry) => (
            <motion.div key={entry.id} variants={reduceMotion ? undefined : item}>
              <MCard className="h-full group">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300"
                  style={{ backgroundColor: C.active }}
                >
                  {entry.icon}
                </div>
                <h3 className="font-display text-3xl font-bold mb-3" style={{ color: C.ink }}>{entry.title}</h3>
                <p className="leading-relaxed" style={{ color: C.muted }}>{entry.desc}</p>
              </MCard>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Interactive Explorer */}
      <section className="max-w-6xl mx-auto px-4 mt-16">
        <MCard className="p-6 md:p-10 relative overflow-hidden">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-8">
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.2em] font-bold mb-2" style={{ color: C.accent }}>
                {t('explorer.eyebrow')}
              </p>
              <h2 className="font-display text-3xl md:text-5xl font-bold mb-3" style={{ color: C.ink }}>
                {t('explorer.title')}
              </h2>
              <p className="leading-relaxed" style={{ color: C.muted }}>
                {t('explorer.description')}
              </p>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label={t('explorer.title')}>
              {[
                { id: 'layers', label: t('explorer.tabs.layers') },
                { id: 'port', label: t('explorer.tabs.port') },
                { id: 'playback', label: t('explorer.tabs.playback') },
              ].map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className="cursor-pointer rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all"
                    style={{
                      backgroundColor: active ? C.seed : C.active,
                      color: active ? C.onSeed : C.ink,
                      borderColor: active ? C.seed : cardBorder,
                    }}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {activeTab === 'layers' && (
            <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr] items-start">
              <div className="space-y-2.5">
                {layers.map((layer, index) => {
                  const active = selectedLayer === index;
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => setSelectedLayer(index)}
                      className="cursor-pointer w-full text-left rounded-2xl border p-4 transition-all"
                      style={{
                        backgroundColor: active ? C.active : 'transparent',
                        borderColor: active ? C.seed : cardBorder,
                      }}
                    >
                      <div className="flex items-center justify-between gap-3 mb-1">
                        <span className="font-mono text-xs font-bold uppercase tracking-widest" style={{ color: active ? C.seed : C.subtle }}>
                          {layer.badge}
                        </span>
                        <span className="font-mono text-xs truncate" style={{ color: C.accent }}>
                          {layer.path}
                        </span>
                      </div>
                      <p className="font-display text-xl font-bold" style={{ color: C.ink }}>
                        {layer.title}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-2xl border p-6 md:p-7" style={{ backgroundColor: C.active, borderColor: cardBorder }}>
                <p className="font-mono text-xs font-bold uppercase tracking-widest mb-2 break-words" style={{ color: C.seed }}>
                  {layers[selectedLayer].badge} · {layers[selectedLayer].path}
                </p>
                <h3 className="font-display text-3xl font-bold mb-4" style={{ color: C.ink }}>
                  {layers[selectedLayer].title}
                </h3>
                <p className="text-base leading-relaxed mb-6" style={{ color: C.muted }}>
                  {layers[selectedLayer].summary}
                </p>
                <div className="rounded-xl border p-4" style={{ backgroundColor: C.card, borderColor: cardBorder }}>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] mb-1.5" style={{ color: C.accent }}>
                    {t('explorer.contractLabel')}
                  </p>
                  <p className="text-sm leading-relaxed" style={{ color: C.muted }}>
                    {layers[selectedLayer].contract}
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'port' && (
            <div className="space-y-5">
              <div className="grid gap-3 md:grid-cols-2">
                {portMap.map((row) => (
                  <div
                    key={row.from}
                    className="flex items-center gap-3 rounded-2xl border p-4"
                    style={{ backgroundColor: C.active, borderColor: cardBorder }}
                  >
                    <span className="flex-1 font-mono text-xs md:text-sm" style={{ color: C.subtle }}>{row.from}</span>
                    <ArrowRight size={16} className="shrink-0" style={{ color: C.seed }} aria-hidden="true" />
                    <span className="flex-1 font-display text-base md:text-lg font-bold" style={{ color: C.ink }}>{row.to}</span>
                  </div>
                ))}
              </div>
              <div className="rounded-xl border p-4 font-mono text-xs leading-relaxed" style={{ backgroundColor: C.active, borderColor: cardBorder, color: C.muted }}>
                {t('explorer.portNote')}
              </div>
            </div>
          )}

          {activeTab === 'playback' && (
            <div className="space-y-5">
              <p className="leading-relaxed max-w-4xl" style={{ color: C.muted }}>
                {t('explorer.playbackIntro')}
              </p>
              <div className="grid gap-4 md:grid-cols-2">
                {signals.map((signal) => (
                  <div
                    key={signal.name}
                    className="rounded-2xl border p-5"
                    style={{ backgroundColor: C.active, borderColor: cardBorder }}
                  >
                    <div className="flex items-baseline justify-between gap-3 mb-2">
                      <h3 className="font-display text-2xl font-bold" style={{ color: C.ink }}>
                        {signal.name}
                      </h3>
                      <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-full whitespace-nowrap" style={{ backgroundColor: `${C.seed}20`, color: C.seed }}>
                        {signal.value}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed" style={{ color: C.muted }}>
                      {signal.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </MCard>
      </section>

      {/* Built so far & Known limits */}
      <section className="max-w-6xl mx-auto px-4 mt-16 grid gap-6 lg:grid-cols-[1fr_1fr]">
        <MCard className="h-full">
          <div className="flex items-center gap-3 mb-4" style={{ color: C.seed }}>
            <Wrench size={20} aria-hidden="true" />
            <p className="text-xs uppercase tracking-[0.2em] font-bold">{t('foundationsLabel')}</p>
          </div>
          <h2 className="font-display text-4xl font-bold mb-4" style={{ color: C.ink }}>{t('foundationsTitle')}</h2>
          <p className="leading-relaxed mb-5" style={{ color: C.muted }}>{t('foundationsDescription')}</p>
          <div className="space-y-3">
            {[0, 1, 2, 3].map((index) => (
              <div key={index} className="flex items-start gap-3 rounded-xl border p-4" style={{ borderColor: cardBorder, backgroundColor: C.active }}>
                <CheckCircle2 size={18} className="mt-0.5 shrink-0" style={{ color: C.seed }} aria-hidden="true" />
                <p className="leading-relaxed text-sm" style={{ color: C.muted }}>{t(`foundationsItems.${index}`)}</p>
              </div>
            ))}
          </div>
        </MCard>

        <MCard className="h-full">
          <div className="flex items-center gap-3 mb-4" style={{ color: C.accent }}>
            <CircleAlert size={20} aria-hidden="true" />
            <p className="text-xs uppercase tracking-[0.2em] font-bold">{t('limitsLabel')}</p>
          </div>
          <h2 className="font-display text-4xl font-bold mb-4" style={{ color: C.ink }}>{t('limitsTitle')}</h2>
          <p className="leading-relaxed mb-5" style={{ color: C.muted }}>{t('limitsDescription')}</p>
          <div className="space-y-3">
            {[0, 1, 2, 3].map((index) => (
              <div key={index} className="flex items-start gap-3 rounded-xl border p-4" style={{ borderColor: cardBorder, backgroundColor: C.active }}>
                <CircleAlert size={18} className="mt-0.5 shrink-0" style={{ color: C.accent }} aria-hidden="true" />
                <p className="leading-relaxed text-sm" style={{ color: C.muted }}>{t(`limitsItems.${index}`)}</p>
              </div>
            ))}
          </div>
        </MCard>
      </section>

      {/* Platforms */}
      <section className="max-w-6xl mx-auto px-4 mt-16">
        <div className="max-w-3xl mb-10">
          <p className="text-xs uppercase tracking-[0.2em] font-bold mb-3" style={{ color: C.accent }}>{t('platformsLabel')}</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4" style={{ color: C.ink }}>{t('platformsTitle')}</h2>
          <p className="text-lg leading-relaxed" style={{ color: C.muted }}>{t('platformsSubtitle')}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {platforms.map(({ id, icon: Icon, accent }) => (
            <MCard key={id} className="h-full">
              <div className="flex items-center justify-between gap-3 mb-5">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ backgroundColor: C.active }}>
                  <Icon size={24} style={{ color: accent }} aria-hidden="true" />
                </div>
                <span
                  className="rounded-full px-3 py-1 font-mono text-[11px] font-bold uppercase"
                  style={{ backgroundColor: `${accent}1A`, color: accent }}
                >
                  {t(`platforms.${id}.status`)}
                </span>
              </div>
              <h3 className="font-display text-2xl md:text-3xl font-bold mb-2" style={{ color: C.ink }}>
                {t(`platforms.${id}.title`)}
              </h3>
              <p className="text-sm font-mono mb-3" style={{ color: C.subtle }}>
                {t(`platforms.${id}.targets`)}
              </p>
              <p className="leading-relaxed text-sm" style={{ color: C.muted }}>
                {t(`platforms.${id}.desc`)}
              </p>
            </MCard>
          ))}
        </div>
      </section>

      {/* Credits & FAQ */}
      <section className="max-w-6xl mx-auto px-4 mt-16">
        <MCard className="p-8 md:p-10">
          <div className="flex items-center gap-3 mb-4" style={{ color: C.seed }}>
            <Heart size={20} aria-hidden="true" />
            <p className="text-xs uppercase tracking-[0.2em] font-bold">{t('creditsLabel')}</p>
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4" style={{ color: C.ink }}>{t('creditsTitle')}</h2>
          <p className="leading-relaxed mb-6 max-w-4xl" style={{ color: C.muted }}>{t('creditsDescription')}</p>

          <div className="border-t pt-8 mt-8" style={{ borderColor: cardBorder }}>
            <div className="max-w-3xl mb-8">
              <div className="flex items-center gap-3 mb-3" style={{ color: C.accent }}>
                <Sparkles size={16} aria-hidden="true" />
                <p className="text-xs uppercase tracking-[0.2em] font-bold">{t('faqLabel')}</p>
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-4" style={{ color: C.ink }}>{t('faqTitle')}</h2>
              <p className="text-lg leading-relaxed" style={{ color: C.muted }}>{t('faqSubtitle')}</p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {faq.map((entry) => (
                <div key={entry.question} className="rounded-2xl border p-5" style={{ borderColor: cardBorder, backgroundColor: C.active }}>
                  <h3 className="font-display text-2xl font-bold mb-3" style={{ color: C.ink }}>{entry.question}</h3>
                  <p className="leading-relaxed" style={{ color: C.muted }}>{entry.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </MCard>
      </section>

      {/* Footer Banner */}
      <section className="max-w-6xl mx-auto px-4 mt-16">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: false }}
          className="rounded-3xl border-2 p-8 md:p-10"
          style={{
            borderColor: `${C.seed}70`,
            background: `linear-gradient(125deg, ${C.seed} 0%, ${isDark ? '#181A15' : '#DCE8C4'} 100%)`,
            color: isDark ? '#F4F7EE' : '#111310',
          }}
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-3">{t('footer.title')}</h2>
          <p className="text-lg max-w-3xl" style={{ opacity: 0.9 }}>{t('footer.desc')}</p>
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-bold uppercase tracking-wide mt-6 text-sm hover:opacity-80 transition-opacity"
          >
            <Github size={16} aria-hidden="true" />
            {t('footer.link_repo')}
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </motion.div>
      </section>
    </main>
  );
}
