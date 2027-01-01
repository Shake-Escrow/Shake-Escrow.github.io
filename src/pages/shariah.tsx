import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ExternalLink,
  FileCheck2,
  FlaskConical,
  HeartHandshake,
  Landmark,
  Lock,
  Scale,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { FaTelegramPlane } from 'react-icons/fa';
import { GoBrowser } from 'react-icons/go';
import Button from '../components/common/button';
import CopyAddressButton from '../components/common/copy-address-button';
import Section from '../components/common/section';
import SEO from '../components/common/seo';
import { GlossaryText } from '../components/common/glossary-text';
import TestnetSandboxSpotlight from '../components/sections/testnet-sandbox-spotlight';
import {
  BASE_MAINNET_CONTRACTS,
  SHARIAH_CHARITY_WALLETS,
  SHARIAH_SAFE_GOVERNANCE,
  TON_MAINNET_CONTRACTS,
} from '../config/lendingContracts';
import { useLocale } from '../context/LocaleContext';
import { useContent } from '../hooks/useContent';

const TELEGRAM_MINI_APP_URL = 'https://t.me/ShakeDefiBot/app';

const SHARIAH_JSON_LD: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Shake DeFi Shariah Finance — Digital Murabaha & Qard Hasan + Rahn',
  url: 'https://shakedefi.com/shariah',
  description:
    'AAOIFI-aligned Shariah-by-Design 0% Riba financing on Base Mainnet and TON Mainnet: 14 system-enforced controls, staged Digital Murabaha, Qard Hasan + Rahn, custom PDF execution certificates, AAOIFI FAS 28 GL exports, Bay al-Dayn par-only transfers, 4-Exhibit ML-DSA-87 audit dossiers, and optional Financier & Seller practice sandboxes.',
};

const Shariah: React.FC = () => {
  const { locale } = useLocale();
  const siteContent = useContent('sitecontent');
  const content = siteContent.shariah;
  const trust = siteContent.home.protocolTrust;

  const langParam = encodeURIComponent(locale);
  const webAppUrl = `https://app.shakedefi.com/?lang=${langParam}`;

  const baseMurabaha = BASE_MAINNET_CONTRACTS.primary[1];
  const baseQard = BASE_MAINNET_CONTRACTS.primary[0];
  const tonMurabaha = TON_MAINNET_CONTRACTS.primary[1];
  const tonQard = TON_MAINNET_CONTRACTS.primary[0];

  const layerIcons = [FileCheck2, ShieldCheck, Lock];

  return (
    <div className="pt-20 md:pt-24 bg-white text-secondary-dark font-body overflow-x-hidden">
      <SEO
        title={content.seo.title}
        description={content.seo.description}
        canonical="/shariah"
        jsonLd={SHARIAH_JSON_LD}
      />

      {/* ========================================================= */}
      {/* HERO & SHARIAH-BY-DESIGN CONTROLS + SANDBOX ACCESS        */}
      {/* ========================================================= */}
      <Section bgColor="bg-gradient-to-b from-[#f7f9fb] via-white to-white" className="pt-8 pb-12 md:pt-14 md:pb-16">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100/80 border border-emerald-200 px-4 py-1.5 font-body text-xs sm:text-sm font-semibold text-emerald-950 mb-5">
            <Scale size={15} className="text-emerald-800 shrink-0" aria-hidden="true" />
            <span><GlossaryText text={content.hero.badge} /></span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-secondary-dark leading-tight tracking-tight">
            {content.hero.headline}
          </h1>

          <p className="mt-5 mx-auto max-w-3xl font-body text-base sm:text-lg md:text-xl text-secondary leading-relaxed">
            <GlossaryText text={content.hero.subheadline} />
          </p>

          <div className="mt-8 flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4">
            <Link to="/marketplace?tab=murabaha" className="w-full sm:w-auto">
              <Button size="lg" fullWidth className="sm:w-auto min-h-[48px]">
                <span className="inline-flex items-center justify-center gap-2">
                  <Sparkles size={18} aria-hidden="true" />
                  <span>{content.hero.murabahaMarketCta}</span>
                </span>
              </Button>
            </Link>
            <a href={webAppUrl} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
              <Button variant="outline" size="lg" fullWidth className="sm:w-auto min-h-[48px]">
                <span className="inline-flex items-center justify-center gap-2">
                  <GoBrowser size={18} aria-hidden="true" />
                  <span>{content.hero.webAppCta}</span>
                </span>
              </Button>
            </a>
            <a href={TELEGRAM_MINI_APP_URL} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
              <Button variant="outline" size="lg" fullWidth className="sm:w-auto min-h-[48px]">
                <span className="inline-flex items-center justify-center gap-2">
                  <FaTelegramPlane size={18} aria-hidden="true" />
                  <span>{content.hero.telegramAppCta}</span>
                </span>
              </Button>
            </a>
          </div>
        </div>

        {/* Two stacked architectural cards: 14 System-Enforced Controls & Platform/Sandbox Access */}
        <div className="mt-10 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          <article className="rounded-3xl border-2 border-emerald-300/80 bg-emerald-50/70 p-6 sm:p-7 text-left shadow-xs">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-200/70 px-3 py-1 font-body text-xs font-semibold text-emerald-950">
              <ShieldCheck size={14} className="text-emerald-800" aria-hidden="true" />
              <span>{content.hero.controlsBadge}</span>
            </div>
            <h2 className="mt-4 font-display text-lg sm:text-xl text-secondary-dark leading-snug">
              {content.hero.controlsTitle}
            </h2>
            <p className="mt-3 font-body text-sm sm:text-base text-secondary leading-relaxed">
              <GlossaryText text={content.hero.controlsBody} />
            </p>
          </article>

          <article className="rounded-3xl border border-gray-200 bg-primary-light/60 p-6 sm:p-7 text-left shadow-xs flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 font-body text-xs font-semibold text-secondary-dark border border-gray-200">
                <Smartphone size={14} className="text-secondary-dark" aria-hidden="true" />
                <span>{content.hero.availabilityBadge}</span>
              </div>
              <h2 className="mt-4 font-display text-lg sm:text-xl text-secondary-dark leading-snug">
                {content.hero.availabilityTitle}
              </h2>
              <p className="mt-3 font-body text-sm sm:text-base text-secondary leading-relaxed">
                <GlossaryText text={content.hero.availabilityBody} />
              </p>
            </div>
            <div className="mt-5 space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold font-body text-secondary-dark">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 border border-gray-200">
                  <GoBrowser size={14} aria-hidden="true" />
                  <span>Web App</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 border border-gray-200">
                  <FaTelegramPlane size={13} aria-hidden="true" />
                  <span>Telegram Mini App</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 border border-gray-200">
                  <img src="/images/farcaster-logo.svg" alt="" className="h-3.5 w-3.5 object-contain" aria-hidden="true" />
                  <span>Farcaster</span>
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-gray-200/80">
                <a
                  href={webAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-secondary-dark px-3.5 py-1.5 font-body text-xs font-semibold text-accent hover:opacity-90 transition-opacity"
                >
                  <FlaskConical size={13} aria-hidden="true" />
                  <span>{content.hero.financierSandboxCta}</span>
                  <ExternalLink size={11} aria-hidden="true" />
                </a>
                <a
                  href={webAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 font-body text-xs font-semibold text-secondary-dark border border-emerald-400 hover:bg-emerald-50 transition-colors"
                >
                  <FlaskConical size={13} className="text-emerald-700" aria-hidden="true" />
                  <span>{content.hero.sellerSandboxCta}</span>
                  <ExternalLink size={11} aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
        </div>
      </Section>

      {/* ========================================================= */}
      {/* RESPONSIVE MODE COMPARISON TABLE                          */}
      {/* ========================================================= */}
      <Section id="comparison" bgColor="bg-primary-light" className="py-12 md:py-20 border-y border-gray-200/70">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 font-body text-xs sm:text-sm font-semibold text-secondary-dark border border-gray-200 mb-3">
              <span>{content.comparison.badge}</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-secondary-dark">
              {content.comparison.headline}
            </h2>
            <p className="mt-3 font-body text-base sm:text-lg text-secondary">
              <GlossaryText text={content.comparison.subhead} />
            </p>
          </div>

          <div
            tabIndex={0}
            role="region"
            aria-labelledby="shariah-comparison-caption"
            className="shariah-table-wrapper bg-white border border-gray-200 shadow-sm"
          >
            <table className="shariah-table text-left font-body text-sm">
              <caption id="shariah-comparison-caption" className="sr-only">
                {content.comparison.caption}
              </caption>
              <thead>
                <tr className="bg-secondary-dark text-white">
                  <th scope="col" className="px-5 py-4 font-display text-xs uppercase tracking-wider">
                    {content.comparison.headers.feature}
                  </th>
                  <th scope="col" className="px-5 py-4 font-display text-xs uppercase tracking-wider text-accent">
                    {content.comparison.headers.murabaha}
                  </th>
                  <th scope="col" className="px-5 py-4 font-display text-xs uppercase tracking-wider text-emerald-300">
                    {content.comparison.headers.qardHasan}
                  </th>
                  <th scope="col" className="px-5 py-4 font-display text-xs uppercase tracking-wider">
                    {content.comparison.headers.escrow}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {content.comparison.rows.map(
                  (row: {
                    feature: string;
                    murabaha: string;
                    qardHasan: string;
                    escrow: string;
                  }) => (
                    <tr key={row.feature} className="hover:bg-[#f7f9fb]/70 transition-colors">
                      <th
                        scope="row"
                        className="px-5 py-4 font-semibold text-secondary-dark bg-white border-r border-gray-100 whitespace-nowrap"
                      >
                        {row.feature}
                      </th>
                      <td
                        data-label={content.comparison.headers.murabaha}
                        className="px-5 py-4 text-secondary-dark bg-emerald-50/40"
                      >
                        <GlossaryText text={row.murabaha} exclude={['murabaha', 'qardHasan']} />
                      </td>
                      <td
                        data-label={content.comparison.headers.qardHasan}
                        className="px-5 py-4 text-secondary-dark bg-emerald-50/20"
                      >
                        <GlossaryText text={row.qardHasan} exclude={['murabaha', 'qardHasan']} />
                      </td>
                      <td
                        data-label={content.comparison.headers.escrow}
                        className="px-5 py-4 text-secondary"
                      >
                        <GlossaryText text={row.escrow} exclude={['murabaha', 'qardHasan']} />
                      </td>
                    </tr>
                  ),
                )}
              </tbody>
            </table>
          </div>
        </div>
      </Section>

      {/* ========================================================= */}
      {/* DIGITAL MURABAHA — COST-PLUS INSTALLMENT BUYING           */}
      {/* ========================================================= */}
      <Section id="murabaha" bgColor="bg-white" className="py-14 md:py-20">
        <div className="max-w-5xl mx-auto">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-accent/25 px-4 py-1.5 font-body text-xs sm:text-sm font-semibold text-secondary-dark mb-4">
              <Landmark size={15} aria-hidden="true" />
              <span>{content.murabaha.badge}</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-secondary-dark">
              <GlossaryText text={content.murabaha.headline} />
            </h2>
            <p className="mt-4 font-body text-base sm:text-lg text-secondary leading-relaxed">
              <GlossaryText text={content.murabaha.description} />
            </p>
          </div>

          {/* Anti Bay' al-'Inah Architecture Callout */}
          <div className="mt-8 rounded-3xl border-2 border-emerald-300 bg-emerald-50/60 p-6 sm:p-8 text-left">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-200/70 px-3 py-1 font-body text-xs font-semibold text-emerald-950">
              <CheckCircle2 size={14} aria-hidden="true" />
              <span><GlossaryText text={content.murabaha.antiInahBadge} /></span>
            </div>
            <h3 className="mt-3 font-display text-lg sm:text-xl text-secondary-dark">
              <GlossaryText text={content.murabaha.antiInahTitle} />
            </h3>
            <p className="mt-2 font-body text-sm sm:text-base text-secondary leading-relaxed">
              <GlossaryText text={content.murabaha.antiInahBody} />
            </p>
          </div>

          {/* 4-Step Flow */}
          <ol className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {content.murabaha.steps.map((step: { title: string; description: string }, index: number) => (
              <li
                key={step.title}
                className="rounded-3xl border border-gray-200/90 bg-white p-6 sm:p-7 shadow-xs text-left"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent font-display text-xl font-bold text-secondary-dark">
                  {index + 1}
                </span>
                <h3 className="mt-4 font-display text-lg sm:text-xl text-secondary-dark"><GlossaryText text={step.title} /></h3>
                <p className="mt-2.5 font-body text-sm sm:text-base text-secondary leading-relaxed">
                  <GlossaryText text={step.description} />
                </p>
              </li>
            ))}
          </ol>

          {/* Murabaha Highlights */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
            {content.murabaha.highlights.map((item: { title: string; description: string }) => (
              <article
                key={item.title}
                className="rounded-2xl bg-[#f7f9fb] border border-gray-200/80 p-5 text-left"
              >
                <h3 className="font-display text-base sm:text-lg text-secondary-dark"><GlossaryText text={item.title} /></h3>
                <p className="mt-2 font-body text-sm text-secondary leading-relaxed"><GlossaryText text={item.description} /></p>
              </article>
            ))}
          </div>

          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
            <Link to="/marketplace?tab=murabaha" className="w-full sm:w-auto">
              <Button size="md" fullWidth className="sm:w-auto min-h-[44px]">
                <span>{content.murabaha.ctaMarket}</span>
              </Button>
            </Link>
            <a
              href="/legal/nft-murabaha/shake-nft-murabaha-v2/en/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto"
            >
              <Button variant="outline" size="md" fullWidth className="sm:w-auto min-h-[44px]">
                <span className="inline-flex items-center gap-2">
                  <span>{content.murabaha.ctaTerms}</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </span>
              </Button>
            </a>
          </div>
        </div>
      </Section>

      {/* ========================================================= */}
      {/* INSTITUTIONAL INFRASTRUCTURE & FLAT FINANCIER FEE GOVERNANCE */}
      {/* ========================================================= */}
      <Section id="institutional" bgColor="bg-primary-light" className="py-14 md:py-20 border-t border-gray-200/70">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <div className="inline-flex items-center gap-2 rounded-full bg-white border border-gray-200 px-4 py-1.5 font-body text-xs sm:text-sm font-semibold text-secondary-dark mb-4">
              <Building2 size={15} className="text-emerald-700 shrink-0" aria-hidden="true" />
              <span>{content.institutional.badge}</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-secondary-dark">
              {content.institutional.headline}
            </h2>
            <p className="mt-4 font-body text-base sm:text-lg text-secondary leading-relaxed">
              <GlossaryText text={content.institutional.subhead} />
            </p>
          </div>

          {/* Commercial Fee Architecture Cards (0% Seller Fee + $20 Flat Financier Ujrah) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {content.institutional.feeTracks.map(
              (
                track: {
                  badge: string;
                  title: string;
                  summary: string;
                  bullets: string[];
                },
                idx: number,
              ) => (
                <article
                  key={track.title}
                  className={
                    idx === 0
                      ? 'rounded-3xl border-2 border-emerald-400 bg-white p-6 sm:p-8 shadow-sm text-left flex flex-col justify-between'
                      : 'rounded-3xl border border-gray-200 bg-white p-6 sm:p-8 shadow-xs text-left flex flex-col justify-between'
                  }
                >
                  <div>
                    <span
                      className={
                        idx === 0
                          ? 'inline-flex items-center rounded-full bg-emerald-100 px-3 py-1 font-body text-xs font-semibold text-emerald-950'
                          : 'inline-flex items-center rounded-full bg-accent/30 px-3 py-1 font-body text-xs font-semibold text-secondary-dark'
                      }
                    >
                      {track.badge}
                    </span>
                    <h3 className="mt-4 font-display text-xl sm:text-2xl text-secondary-dark">
                      {track.title}
                    </h3>
                    <p className="mt-3 font-body text-sm sm:text-base text-secondary leading-relaxed">
                      <GlossaryText text={track.summary} />
                    </p>
                  </div>
                  <ul className="mt-5 space-y-2.5 pt-4 border-t border-gray-100">
                    {track.bullets.map((bullet: string) => (
                      <li key={bullet} className="flex items-start gap-2.5 font-body text-sm text-secondary-dark">
                        <CheckCircle2 size={17} className="text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                        <span><GlossaryText text={bullet} /></span>
                      </li>
                    ))}
                  </ul>
                </article>
              ),
            )}
          </div>

          {/* 4 Institutional Control, GL & Governance Pillars */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
            {content.institutional.pillars.map(
              (pillar: { title: string; description: string; linkSafe?: boolean }) => (
                <article
                  key={pillar.title}
                  className="rounded-3xl border border-gray-200 bg-white p-6 shadow-xs text-left"
                >
                  <h3 className="font-display text-lg text-secondary-dark">
                    <GlossaryText text={pillar.title} />
                  </h3>
                  <p className="mt-2 font-body text-sm text-secondary leading-relaxed">
                    <GlossaryText text={pillar.description} />
                  </p>
                  {pillar.linkSafe && (
                    <a
                      href={SHARIAH_SAFE_GOVERNANCE.explorerUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-secondary-dark underline underline-offset-4 hover:opacity-75"
                    >
                      <span>{content.institutional.safeExplorerLabel}</span>
                      <ExternalLink size={12} aria-hidden="true" />
                    </a>
                  )}
                </article>
              ),
            )}
          </div>
        </div>
      </Section>

      {/* ========================================================= */}
      {/* QARD HASAN + RAHN — 0% INTEREST COLLATERAL FINANCING      */}
      {/* ========================================================= */}
      <Section id="qard-hasan" bgColor="bg-[#f7f9fb]" className="py-14 md:py-20 border-y border-gray-200/70">
        <div className="max-w-5xl mx-auto">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-white border border-gray-200 px-4 py-1.5 font-body text-xs sm:text-sm font-semibold text-secondary-dark mb-4">
              <ShieldCheck size={15} className="text-emerald-700" aria-hidden="true" />
              <span>{content.qardHasan.badge}</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-secondary-dark">
              <GlossaryText text={content.qardHasan.headline} />
            </h2>
            <p className="mt-4 font-body text-base sm:text-lg text-secondary leading-relaxed">
              <GlossaryText text={content.qardHasan.description} />
            </p>
          </div>

          <div className="mt-8 rounded-3xl bg-secondary-dark text-white p-6 sm:p-8 text-left">
            <h3 className="font-display text-lg sm:text-xl text-accent"><GlossaryText text={content.qardHasan.v2UpgradeTitle} /></h3>
            <p className="mt-2 font-body text-sm sm:text-base text-gray-200 leading-relaxed">
              <GlossaryText text={content.qardHasan.v2UpgradeBody} />
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.qardHasan.points.map((pt: { title: string; description: string }) => (
              <article
                key={pt.title}
                className="rounded-3xl bg-white border border-gray-200 p-6 shadow-xs text-left"
              >
                <h3 className="font-display text-lg text-secondary-dark"><GlossaryText text={pt.title} /></h3>
                <p className="mt-2.5 font-body text-sm sm:text-base text-secondary leading-relaxed">
                  <GlossaryText text={pt.description} />
                </p>
              </article>
            ))}
          </div>

          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
            <a href={webAppUrl} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
              <Button size="md" fullWidth className="sm:w-auto min-h-[44px]">
                <span className="inline-flex items-center gap-2">
                  <GoBrowser size={16} aria-hidden="true" />
                  <span>{content.qardHasan.ctaApp}</span>
                </span>
              </Button>
            </a>
            <a
              href="/legal/nft-qard-hasan/shake-nft-qard-hasan-v1/en/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto"
            >
              <Button variant="outline" size="md" fullWidth className="sm:w-auto min-h-[44px]">
                <span className="inline-flex items-center gap-2">
                  <span>{content.qardHasan.ctaTerms}</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </span>
              </Button>
            </a>
          </div>
        </div>
      </Section>

      {/* ========================================================= */}
      {/* SAFEGUARDS: GHARAMAH CHARITY RAIL & BAY AL-DAYN PAR LOCK  */}
      {/* ========================================================= */}
      <Section id="safeguards" bgColor="bg-white" className="py-14 md:py-20">
        <div className="max-w-5xl mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <div className="inline-flex items-center gap-2 rounded-full bg-accent/25 px-3.5 py-1 font-body text-xs sm:text-sm font-semibold text-secondary-dark mb-3">
              <span>{content.safeguards.badge}</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-secondary-dark">
              <GlossaryText text={content.safeguards.headline} />
            </h2>
            <p className="mt-3 font-body text-base sm:text-lg text-secondary">
              {content.safeguards.subhead}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {/* Charity-Only Gharamah Card */}
            <article className="rounded-3xl border border-gray-200 bg-[#f7f9fb] p-6 sm:p-8 flex flex-col justify-between text-left">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 font-body text-xs font-semibold text-emerald-950">
                  <HeartHandshake size={14} aria-hidden="true" />
                  <span>{content.safeguards.gharamah.badge}</span>
                </div>
                <h3 className="mt-4 font-display text-xl sm:text-2xl text-secondary-dark">
                  <GlossaryText text={content.safeguards.gharamah.title} />
                </h3>
                <p className="mt-3 font-body text-sm sm:text-base text-secondary leading-relaxed">
                  <GlossaryText text={content.safeguards.gharamah.description} />
                </p>
                <p className="mt-3 font-body text-xs sm:text-sm font-semibold text-secondary-dark">
                  {content.safeguards.gharamah.beneficiaryLabel}: {SHARIAH_CHARITY_WALLETS.beneficiaryName} (EIN{' '}
                  {SHARIAH_CHARITY_WALLETS.beneficiaryEin})
                </p>
              </div>

              <div className="mt-6 space-y-3">
                {[
                  {
                    label: content.safeguards.gharamah.baseLabel,
                    wallet: SHARIAH_CHARITY_WALLETS.base,
                  },
                  {
                    label: content.safeguards.gharamah.tonLabel,
                    wallet: SHARIAH_CHARITY_WALLETS.ton,
                  },
                ].map(({ label, wallet }) => (
                  <div key={wallet.id} className="rounded-2xl border border-gray-200 bg-white p-3.5">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="font-body text-xs font-bold text-secondary-dark">{label}</span>
                      <a
                        href={wallet.explorerUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-secondary-dark underline underline-offset-4 hover:opacity-75"
                      >
                        <span>{content.safeguards.gharamah.explorerLabel}</span>
                        <ExternalLink size={11} aria-hidden="true" />
                      </a>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <code id={wallet.id} className="font-mono text-xs text-secondary-dark break-all select-all">
                        {wallet.address}
                      </code>
                      <CopyAddressButton
                        targetId={wallet.id}
                        ariaLabel={`${trust.copyAddressLabel}: ${label}`}
                        copiedLabel={trust.copiedLabel}
                        failedLabel={trust.copyFailedLabel}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </article>

            {/* Bay' al-Dayn Par-Only Card */}
            <article className="rounded-3xl border border-gray-200 bg-[#f7f9fb] p-6 sm:p-8 flex flex-col justify-between text-left">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-accent/30 px-3 py-1 font-body text-xs font-semibold text-secondary-dark">
                  <Scale size={14} aria-hidden="true" />
                  <span><GlossaryText text={content.safeguards.parOnly.badge} /></span>
                </div>
                <h3 className="mt-4 font-display text-xl sm:text-2xl text-secondary-dark">
                  {content.safeguards.parOnly.title}
                </h3>
                <p className="mt-3 font-body text-sm sm:text-base text-secondary leading-relaxed">
                  <GlossaryText text={content.safeguards.parOnly.description} />
                </p>
                <ul className="mt-5 space-y-3">
                  {content.safeguards.parOnly.bullets.map((bullet: string) => (
                    <li key={bullet} className="flex items-start gap-2.5 font-body text-sm text-secondary-dark">
                      <CheckCircle2 size={18} className="text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                      <span><GlossaryText text={bullet} /></span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-gray-200/80 flex flex-wrap items-center gap-4 text-xs font-semibold">
                <a
                  href={BASE_MAINNET_CONTRACTS.primary[2].explorerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-secondary-dark underline underline-offset-4 hover:opacity-75"
                >
                  <span>DebtNoteDirectExchangeV2 (Base)</span>
                  <ExternalLink size={12} aria-hidden="true" />
                </a>
                <a
                  href={TON_MAINNET_CONTRACTS.primary[2].explorerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-secondary-dark underline underline-offset-4 hover:opacity-75"
                >
                  <span>DebtNoteDirectExchangeTON (TON)</span>
                  <ExternalLink size={12} aria-hidden="true" />
                </a>
              </div>
            </article>
          </div>
        </div>
      </Section>

      {/* ========================================================= */}
      {/* 3-LAYER LEGAL ARCHIVE & ML-DSA-87 PQC ATTESTATION         */}
      {/* ========================================================= */}
      <Section id="legal" bgColor="bg-primary-light" className="py-14 md:py-20 border-t border-gray-200/70">
        <div className="max-w-5xl mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <div className="inline-flex items-center gap-2 rounded-full bg-white border border-gray-200 px-3.5 py-1 font-body text-xs sm:text-sm font-semibold text-secondary-dark mb-3">
              <span>{content.legal.badge}</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-secondary-dark">
              {content.legal.headline}
            </h2>
            <p className="mt-3 font-body text-base sm:text-lg text-secondary">
              <GlossaryText text={content.legal.subhead} />
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.legal.layers.map(
              (
                layer: {
                  layerLabel: string;
                  title: string;
                  description: string;
                  links: { label: string; href: string }[];
                },
                idx: number,
              ) => {
                const Icon = layerIcons[idx % layerIcons.length];
                return (
                  <article
                    key={layer.title}
                    className="rounded-3xl bg-white border border-gray-200 p-6 sm:p-7 shadow-xs flex flex-col justify-between text-left"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-secondary-dark text-accent">
                          <Icon size={20} aria-hidden="true" />
                        </span>
                        <span className="text-xs font-bold uppercase tracking-wider text-secondary">
                          {layer.layerLabel}
                        </span>
                      </div>
                      <h3 className="font-display text-lg sm:text-xl text-secondary-dark"><GlossaryText text={layer.title} /></h3>
                      <p className="mt-2.5 font-body text-sm text-secondary leading-relaxed">
                        <GlossaryText text={layer.description} />
                      </p>
                    </div>
                    {layer.links.length > 0 && (
                      <div className="mt-5 pt-4 border-t border-gray-100 flex flex-col gap-2">
                        {layer.links.map((lnk) => (
                          <a
                            key={lnk.href}
                            href={lnk.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-secondary-dark underline underline-offset-4 hover:opacity-75"
                          >
                            <span>{lnk.label}</span>
                            <ExternalLink size={12} aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    )}
                  </article>
                );
              },
            )}
          </div>

          {/* Verified Mainnet Contracts Strip */}
          <div className="mt-10 rounded-3xl border border-gray-200 bg-white p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="space-y-1 text-left">
              <div className="inline-flex items-center gap-2 font-body text-xs font-semibold uppercase tracking-wider text-secondary-dark">
                <ShieldCheck size={15} className="text-emerald-700" aria-hidden="true" />
                <span>{content.contractsStrip.badge}</span>
              </div>
              <p className="font-body text-sm text-secondary"><GlossaryText text={content.contractsStrip.summary} /></p>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-body font-semibold">
              <a
                href={baseMurabaha.explorerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-secondary-dark underline underline-offset-4 hover:opacity-75"
              >
                <span>{content.contractsStrip.murabahaBaseLabel}</span>
                <ExternalLink size={12} aria-hidden="true" />
              </a>
              <a
                href={tonMurabaha.explorerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-secondary-dark underline underline-offset-4 hover:opacity-75"
              >
                <span>{content.contractsStrip.murabahaTonLabel}</span>
                <ExternalLink size={12} aria-hidden="true" />
              </a>
              <a
                href={baseQard.explorerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-secondary-dark underline underline-offset-4 hover:opacity-75"
              >
                <span>{content.contractsStrip.qardBaseLabel}</span>
                <ExternalLink size={12} aria-hidden="true" />
              </a>
              <a
                href={tonQard.explorerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-secondary-dark underline underline-offset-4 hover:opacity-75"
              >
                <span>{content.contractsStrip.qardTonLabel}</span>
                <ExternalLink size={12} aria-hidden="true" />
              </a>
              <Link
                to="/#verified-contracts"
                className="inline-flex items-center gap-1 text-secondary-dark underline underline-offset-4 hover:opacity-75"
              >
                <span>{content.contractsStrip.viewAllLabel}</span>
                <ArrowRight size={12} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </Section>

      {/* ========================================================= */}
      {/* REAL-WORLD FLOWS & OPTIONAL PRACTICE SANDBOXES            */}
      {/* ========================================================= */}
      <TestnetSandboxSpotlight id="testnet-sandbox" bgColor="bg-[#f7f9fb]" />

      {/* ========================================================= */}
      {/* CLOSING DARK CTA                                          */}
      {/* ========================================================= */}
      <Section bgColor="bg-secondary-dark" className="py-14 md:py-20 text-white">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-white/10 mb-4">
            <Scale className="text-accent" size={28} aria-hidden="true" />
          </div>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-white">
            {content.cta.headline}
          </h2>
          <p className="mt-4 font-body text-base sm:text-lg text-gray-200 leading-relaxed">
            <GlossaryText text={content.cta.description} />
          </p>
          <div className="mt-8 flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4">
            <a href={webAppUrl} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
              <Button size="lg" fullWidth className="sm:w-auto min-h-[48px]">
                <span className="inline-flex items-center gap-2">
                  <GoBrowser aria-hidden="true" />
                  <span>{content.cta.webAppButton}</span>
                </span>
              </Button>
            </a>
            <a href={TELEGRAM_MINI_APP_URL} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
              <Button
                variant="outline"
                size="lg"
                fullWidth
                className="sm:w-auto min-h-[48px] border-white text-white hover:text-secondary-dark hover:bg-white"
              >
                <span className="inline-flex items-center gap-2">
                  <FaTelegramPlane aria-hidden="true" />
                  <span>{content.cta.telegramButton}</span>
                </span>
              </Button>
            </a>
            <Link to="/faq?q=Shariah" className="w-full sm:w-auto">
              <Button
                variant="outline"
                size="lg"
                fullWidth
                className="sm:w-auto min-h-[48px] border-white text-white hover:text-secondary-dark hover:bg-white"
              >
                {content.cta.faqButton}
              </Button>
            </Link>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default Shariah;
