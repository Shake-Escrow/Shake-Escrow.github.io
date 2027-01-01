import React, { useCallback, useEffect, useLayoutEffect, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  FlaskConical,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import { FaTelegramPlane } from 'react-icons/fa';
import { GoBrowser } from 'react-icons/go';
import Section from '../components/common/section';
import Button from '../components/common/button';
import SEO from '../components/common/seo';
import { GlossaryText } from '../components/common/glossary-text';
import TestnetSandboxSpotlight from '../components/sections/testnet-sandbox-spotlight';
import { useLocale } from '../context/LocaleContext';
import { useContent } from '../hooks/useContent';
import EscrowOptions from '../components/common/escrow-options';

type HowItWorksTab = 'shariah' | 'sandbox' | 'escrow';

const HOW_TAB_ORDER: HowItWorksTab[] = ['shariah', 'sandbox', 'escrow'];
const WEB_APP_URL_BASE = 'https://app.shakedefi.com/';
const TELEGRAM_MINI_APP_URL = 'https://t.me/ShakeDefiBot/app';

const HowItWorks: React.FC = () => {
  const { locale } = useLocale();
  const [searchParams, setSearchParams] = useSearchParams();
  const siteContent = useContent('sitecontent');
  const content = siteContent.howItWorks;

  const rawTab = searchParams.get('tab');
  const activeTab: HowItWorksTab =
    rawTab === 'sandbox' ? 'sandbox' : rawTab === 'escrow' ? 'escrow' : 'shariah';

  const shariahTabRef = useRef<HTMLButtonElement>(null);
  const sandboxTabRef = useRef<HTMLButtonElement>(null);
  const escrowTabRef = useRef<HTMLButtonElement>(null);
  const shariahPanelRef = useRef<HTMLDivElement>(null);
  const sandboxPanelRef = useRef<HTMLDivElement>(null);
  const escrowPanelRef = useRef<HTMLDivElement>(null);

  const langParam = encodeURIComponent(locale);
  const webAppUrl = `${WEB_APP_URL_BASE}?lang=${langParam}`;

  const selectTab = useCallback(
    (next: HowItWorksTab, options?: { scrollPageTop?: boolean }) => {
      setSearchParams(next === 'shariah' ? {} : { tab: next }, { replace: true });
      const targetTabEl =
        next === 'sandbox'
          ? sandboxTabRef.current
          : next === 'escrow'
            ? escrowTabRef.current
            : shariahTabRef.current;
      targetTabEl?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      if (options?.scrollPageTop && typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [setSearchParams],
  );

  // React 18 converts string `hidden="until-found"` into boolean `hidden=""`;
  // synchronize the exact attribute value so Chromium Find-in-Page can reveal hidden panels.
  useLayoutEffect(() => {
    const panels: Array<{ el: HTMLDivElement | null; active: boolean }> = [
      { el: shariahPanelRef.current, active: activeTab === 'shariah' },
      { el: sandboxPanelRef.current, active: activeTab === 'sandbox' },
      { el: escrowPanelRef.current, active: activeTab === 'escrow' },
    ];
    for (const { el, active } of panels) {
      if (!el) continue;
      if (active) {
        el.removeAttribute('hidden');
      } else {
        el.setAttribute('hidden', 'until-found');
      }
    }
  }, [activeTab]);

  // Synchronize tab selection when browser Find-in-Page opens a hidden panel via `beforematch`.
  useEffect(() => {
    const shPanel = shariahPanelRef.current;
    const sbPanel = sandboxPanelRef.current;
    const escPanel = escrowPanelRef.current;
    const onShariahMatch = () => selectTab('shariah');
    const onSandboxMatch = () => selectTab('sandbox');
    const onEscrowMatch = () => selectTab('escrow');

    shPanel?.addEventListener('beforematch', onShariahMatch);
    sbPanel?.addEventListener('beforematch', onSandboxMatch);
    escPanel?.addEventListener('beforematch', onEscrowMatch);
    return () => {
      shPanel?.removeEventListener('beforematch', onShariahMatch);
      sbPanel?.removeEventListener('beforematch', onSandboxMatch);
      escPanel?.removeEventListener('beforematch', onEscrowMatch);
    };
  }, [selectTab]);

  // Manual activation (arrow keys move focus; Enter/Space on native button selects)
  // because tab switches update the URL query string and swap tall sections.
  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, current: HowItWorksTab) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft' || event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      const idx = HOW_TAB_ORDER.indexOf(current);
      let target: HowItWorksTab = current;
      if (event.key === 'Home') {
        target = HOW_TAB_ORDER[0];
      } else if (event.key === 'End') {
        target = HOW_TAB_ORDER[HOW_TAB_ORDER.length - 1];
      } else if (event.key === 'ArrowRight') {
        target = HOW_TAB_ORDER[(idx + 1) % HOW_TAB_ORDER.length];
      } else {
        target = HOW_TAB_ORDER[(idx - 1 + HOW_TAB_ORDER.length) % HOW_TAB_ORDER.length];
      }
      const ref =
        target === 'sandbox'
          ? sandboxTabRef.current
          : target === 'escrow'
            ? escrowTabRef.current
            : shariahTabRef.current;
      ref?.focus();
    }
  };

  const sandboxGuide = content.sandbox;
  const shariahGuide = content.shariah;

  return (
    <div className="pt-20 md:pt-24 bg-white">
      <SEO
        title={content.seo?.title || 'How It Works | 0% Shariah Financing, Testnet Sandboxes & Escrow'}
        description={
          content.seo?.description ||
          'Learn how Shake DeFi works on TON & Base: 0%-Riba Digital Murabaha & Qard Hasan + Rahn, interactive Financier & Seller Testnet Sandboxes, and non-custodial Smart-Contract Escrow.'
        }
        canonical="/how-it-works"
      />

      {/* Compact Portrait-First Header + Single-Row Accessible Tab Switcher */}
      <Section bgColor="bg-white" className="pt-6 pb-0 md:pt-10 md:pb-0">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-secondary-dark leading-tight tracking-tight">
            {content.pageHeader?.title || 'How Shake Works'}
          </h1>
          <p className="mt-3 mx-auto max-w-2xl font-body text-sm sm:text-base md:text-lg text-secondary leading-relaxed">
            <GlossaryText text={content.pageHeader?.subtitle ||
              'Three core workflows on Shake DeFi: 0% Shariah Financing (Murabaha & Qard Hasan + Rahn), Interactive Testnet Sandboxes, and Smart Escrow.'} />
          </p>

          <div
            role="tablist"
            aria-label={content.pageHeader?.tablistLabel || 'Shake product guides'}
            className="page-tablist mt-6 flex flex-nowrap items-stretch justify-start sm:justify-center overflow-x-auto border-b border-gray-200 max-w-3xl mx-auto"
          >
            <button
              ref={shariahTabRef}
              id="tab-shariah"
              type="button"
              role="tab"
              aria-selected={activeTab === 'shariah'}
              tabIndex={activeTab === 'shariah' ? 0 : -1}
              onClick={() => selectTab('shariah')}
              onKeyDown={(e) => handleTabKeyDown(e, 'shariah')}
              className={`page-tab flex-none sm:flex-1 shrink-0 min-h-[44px] px-3 sm:px-5 py-3 font-body text-sm sm:text-base font-semibold whitespace-nowrap inline-flex items-center justify-center gap-2 transition-colors ${
                activeTab === 'shariah'
                  ? 'text-secondary-dark'
                  : 'text-secondary hover:text-secondary-dark'
              }`}
            >
              <Scale size={16} aria-hidden="true" />
              <span>{content.tabs?.shariah || '0% Shariah Financing'}</span>
            </button>

            <button
              ref={sandboxTabRef}
              id="tab-sandbox"
              type="button"
              role="tab"
              aria-selected={activeTab === 'sandbox'}
              tabIndex={activeTab === 'sandbox' ? 0 : -1}
              onClick={() => selectTab('sandbox')}
              onKeyDown={(e) => handleTabKeyDown(e, 'sandbox')}
              className={`page-tab flex-none sm:flex-1 shrink-0 min-h-[44px] px-3 sm:px-5 py-3 font-body text-sm sm:text-base font-semibold whitespace-nowrap inline-flex items-center justify-center gap-2 transition-colors ${
                activeTab === 'sandbox'
                  ? 'text-secondary-dark'
                  : 'text-secondary hover:text-secondary-dark'
              }`}
            >
              <FlaskConical size={16} aria-hidden="true" />
              <span>{content.tabs?.sandbox || 'Testnet Sandboxes'}</span>
            </button>

            <button
              ref={escrowTabRef}
              id="tab-escrow"
              type="button"
              role="tab"
              aria-selected={activeTab === 'escrow'}
              tabIndex={activeTab === 'escrow' ? 0 : -1}
              onClick={() => selectTab('escrow')}
              onKeyDown={(e) => handleTabKeyDown(e, 'escrow')}
              className={`page-tab flex-none sm:flex-1 shrink-0 min-h-[44px] px-3 sm:px-5 py-3 font-body text-sm sm:text-base font-semibold whitespace-nowrap inline-flex items-center justify-center gap-2 transition-colors ${
                activeTab === 'escrow'
                  ? 'text-secondary-dark'
                  : 'text-secondary hover:text-secondary-dark'
              }`}
            >
              <ShieldCheck size={16} aria-hidden="true" />
              <span>{content.tabs?.escrow || 'Smart Escrow'}</span>
            </button>
          </div>
        </div>
      </Section>

      {/* ========================================================= */}
      {/* TAB 2: TESTNET SANDBOXES (FINANCIER & SELLER)             */}
      {/* ========================================================= */}
      <div
        ref={sandboxPanelRef}
        id="panel-sandbox"
        role="tabpanel"
        aria-labelledby="tab-sandbox"
        {...(activeTab !== 'sandbox' ? ({ hidden: 'until-found' } as Record<string, unknown>) : {})}
      >
        <Section bgColor="bg-white" className="pt-8 pb-10 md:pt-12 md:pb-14">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100/80 border border-emerald-200 px-4 py-1.5 font-body text-xs sm:text-sm font-semibold text-emerald-950 mb-5">
              <FlaskConical size={16} className="text-emerald-800" aria-hidden="true" />
              <span>{sandboxGuide.hero.badge}</span>
            </div>

            <h2 className="font-display text-2xl sm:text-4xl md:text-5xl text-secondary-dark leading-tight tracking-tight">
              {sandboxGuide.hero.headline}
            </h2>

            <p className="mt-5 mx-auto max-w-3xl font-body text-base sm:text-lg text-secondary leading-relaxed">
              <GlossaryText text={sandboxGuide.hero.description} />
            </p>

            <div className="mt-8 flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4">
              <a href={webAppUrl} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                <Button size="lg" fullWidth className="sm:w-auto min-h-[48px]">
                  {sandboxGuide.hero.financierCta}
                </Button>
              </a>
              <a href={webAppUrl} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                <Button variant="outline" size="lg" fullWidth className="sm:w-auto min-h-[48px]">
                  {sandboxGuide.hero.sellerCta}
                </Button>
              </a>
              <a href={TELEGRAM_MINI_APP_URL} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                <Button variant="outline" size="lg" fullWidth className="sm:w-auto min-h-[48px]">
                  <span className="inline-flex items-center justify-center gap-2">
                    <FaTelegramPlane size={18} aria-hidden="true" />
                    <span>{sandboxGuide.hero.telegramAppCta}</span>
                  </span>
                </Button>
              </a>
            </div>
          </div>
        </Section>

        <TestnetSandboxSpotlight showLearnMore={false} bgColor="bg-[#f7f9fb]" />

        <Section bgColor="bg-primary-light" className="py-12 md:py-20">
          <div className="max-w-5xl mx-auto">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-secondary-dark">
                {sandboxGuide.howItWorksHeading}
              </h2>
              <p className="mt-3 font-body text-base sm:text-lg text-secondary">
                {sandboxGuide.howItWorksDescription}
              </p>
            </div>

            <ol className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
              {sandboxGuide.howItWorksSteps.map((step: { title: string; description: string }, index: number) => (
                <li
                  key={step.title}
                  className="rounded-3xl border border-gray-200/90 bg-white p-6 sm:p-7 shadow-xs text-left"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent font-display text-xl font-bold text-secondary-dark">
                    {index + 1}
                  </span>
                  <h3 className="mt-4 font-display text-lg sm:text-xl text-secondary-dark">{step.title}</h3>
                  <p className="mt-2.5 font-body text-sm sm:text-base text-secondary leading-relaxed">
                    <GlossaryText text={step.description} />
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </Section>

        <Section bgColor="bg-secondary-dark" className="py-14 md:py-20 text-white">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-white/10 mb-4">
              <FlaskConical className="text-accent" size={30} aria-hidden="true" />
            </div>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-white">
              {sandboxGuide.cta.header}
            </h2>
            <p className="mt-4 font-body text-base sm:text-lg text-gray-200 leading-relaxed">
              {sandboxGuide.cta.subhead}
            </p>
            <div className="mt-8 flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4">
              <a href={webAppUrl} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                <Button size="lg" fullWidth className="sm:w-auto min-h-[48px]">
                  {sandboxGuide.cta.financierButton}
                </Button>
              </a>
              <a href={webAppUrl} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                <Button
                  variant="outline"
                  size="lg"
                  fullWidth
                  className="sm:w-auto min-h-[48px] border-white text-white hover:text-secondary-dark hover:bg-white"
                >
                  {sandboxGuide.cta.sellerButton}
                </Button>
              </a>
            </div>
          </div>
        </Section>
      </div>

      {/* ========================================================= */}
      {/* TAB 1 (DEFAULT): SHARIAH FINANCING (MURABAHA & QARD + RAHN) */}
      {/* ========================================================= */}
      <div
        ref={shariahPanelRef}
        id="panel-shariah"
        role="tabpanel"
        aria-labelledby="tab-shariah"
        {...(activeTab !== 'shariah' ? ({ hidden: 'until-found' } as Record<string, unknown>) : {})}
      >
        <Section bgColor="bg-white" className="pt-8 pb-12 md:pt-12">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100/80 border border-emerald-200 px-4 py-1.5 font-body text-xs sm:text-sm font-semibold text-emerald-950 mb-5">
              <Scale size={16} className="text-emerald-800" aria-hidden="true" />
              <span><GlossaryText text={shariahGuide.hero.badge} /></span>
            </div>
            <h2 className="font-display text-2xl sm:text-4xl md:text-5xl text-secondary-dark leading-tight tracking-tight">
              <GlossaryText text={shariahGuide.hero.headline} />
            </h2>
            <p className="mt-5 mx-auto max-w-3xl font-body text-base sm:text-lg text-secondary leading-relaxed">
              <GlossaryText text={shariahGuide.hero.description} />
            </p>
            <div className="mt-8 flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4">
              <Link to="/shariah" className="w-full sm:w-auto">
                <Button size="lg" fullWidth className="sm:w-auto min-h-[48px]">
                  {shariahGuide.hero.fullGuideCta}
                </Button>
              </Link>
              <Link to="/marketplace?tab=murabaha" className="w-full sm:w-auto">
                <Button variant="outline" size="lg" fullWidth className="sm:w-auto min-h-[48px]">
                  {shariahGuide.hero.marketCta}
                </Button>
              </Link>
            </div>
          </div>
        </Section>

        <Section bgColor="bg-primary-light" className="py-12 md:py-16">
          <div className="max-w-5xl mx-auto">
            <div className="max-w-2xl mx-auto text-center mb-10">
              <h2 className="font-display text-2xl sm:text-3xl text-secondary-dark">
                <GlossaryText text={shariahGuide.murabahaHeading} />
              </h2>
              <p className="mt-2 font-body text-base text-secondary"><GlossaryText text={shariahGuide.murabahaSubhead} /></p>
            </div>
            <ol className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {shariahGuide.murabahaSteps.map((step: { title: string; description: string }, index: number) => (
                <li key={step.title} className="rounded-3xl bg-white p-6 sm:p-7 border border-gray-200/90 shadow-xs text-left">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent font-display text-xl font-bold text-secondary-dark">
                    {index + 1}
                  </span>
                  <h3 className="mt-4 font-display text-lg sm:text-xl text-secondary-dark"><GlossaryText text={step.title} /></h3>
                  <p className="mt-2 font-body text-sm sm:text-base text-secondary leading-relaxed">
                    <GlossaryText text={step.description} />
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </Section>

        <Section bgColor="bg-white" className="py-12 md:py-16">
          <div className="max-w-5xl mx-auto">
            <div className="max-w-2xl mx-auto text-center mb-10">
              <h2 className="font-display text-2xl sm:text-3xl text-secondary-dark">
                <GlossaryText text={shariahGuide.qardHeading} />
              </h2>
              <p className="mt-2 font-body text-base text-secondary"><GlossaryText text={shariahGuide.qardSubhead} /></p>
            </div>
            <ol className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {shariahGuide.qardSteps.map((step: { title: string; description: string }, index: number) => (
                <li key={step.title} className="rounded-3xl bg-[#f7f9fb] p-6 border border-gray-200 text-left">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-secondary-dark font-display text-base font-bold text-accent">
                    {index + 1}
                  </span>
                  <h3 className="mt-4 font-display text-lg text-secondary-dark"><GlossaryText text={step.title} /></h3>
                  <p className="mt-2 font-body text-sm text-secondary leading-relaxed"><GlossaryText text={step.description} /></p>
                </li>
              ))}
            </ol>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4">
              {shariahGuide.safeguards.map((item: { title: string; description: string }) => (
                <div key={item.title} className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-5 text-left flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-base text-secondary-dark"><GlossaryText text={item.title} /></h3>
                    <p className="mt-1 font-body text-sm text-secondary leading-relaxed"><GlossaryText text={item.description} /></p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Section>

        <Section bgColor="bg-secondary-dark" className="py-14 md:py-20 text-white">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-white">
              {shariahGuide.cta.header}
            </h2>
            <p className="mt-4 font-body text-base sm:text-lg text-gray-200 leading-relaxed">
              <GlossaryText text={shariahGuide.cta.subhead} />
            </p>
            <div className="mt-8 flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4">
              <Link to="/shariah" className="w-full sm:w-auto">
                <Button size="lg" fullWidth className="sm:w-auto min-h-[48px]">
                  {shariahGuide.hero.fullGuideCta}
                </Button>
              </Link>
              <a href={webAppUrl} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                <Button
                  variant="outline"
                  size="lg"
                  fullWidth
                  className="sm:w-auto min-h-[48px] border-white text-white hover:text-secondary-dark hover:bg-white"
                >
                  <span className="inline-flex items-center justify-center gap-2">
                    <GoBrowser aria-hidden="true" />
                    <span>{sandboxGuide.hero.webAppCta}</span>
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
                  <span className="inline-flex items-center justify-center gap-2">
                    <FaTelegramPlane aria-hidden="true" />
                    <span>{sandboxGuide.hero.telegramAppCta}</span>
                  </span>
                </Button>
              </a>
            </div>
          </div>
        </Section>
      </div>

      {/* ========================================================= */}
      {/* TAB 3: SMART-CONTRACT ESCROW (100% PRESERVED CONTENT)     */}
      {/* ========================================================= */}
      <div
        ref={escrowPanelRef}
        id="panel-escrow"
        role="tabpanel"
        aria-labelledby="tab-escrow"
        {...(activeTab !== 'escrow' ? ({ hidden: 'until-found' } as Record<string, unknown>) : {})}
      >
        <Section className="pt-8 pb-12 md:pt-12" bgColor="bg-white">
          <div className="max-w-4xl mx-auto text-center">
            {/* Subtle platform availability & cross-link back to Tradable Debt Notes & Shariah */}
            <div className="mb-8 rounded-2xl border border-gray-200 bg-primary-light/60 px-4 py-3 text-sm font-body text-secondary flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-left">
              <span>{content.escrowTabNote.text}</span>
              <div className="flex flex-wrap items-center gap-4 shrink-0">
                <button
                  type="button"
                  onClick={() => selectTab('shariah', { scrollPageTop: true })}
                  className="inline-flex items-center gap-1.5 font-semibold text-secondary-dark underline underline-offset-4 hover:opacity-80 min-h-[44px]"
                >
                  <span>{content.escrowTabNote.switchToShariahCta}</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => selectTab('sandbox', { scrollPageTop: true })}
                  className="inline-flex items-center gap-1.5 font-semibold text-secondary-dark underline underline-offset-4 hover:opacity-80 min-h-[44px]"
                >
                  <span>{content.escrowTabNote.switchToSandboxCta}</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </div>
            </div>

            <h2 className="font-display text-hero text-3xl sm:text-4xl md:text-5xl text-secondary-dark mb-6">
              {content.hero.headline}
            </h2>
            <p className="font-body text-lg md:text-xl text-secondary max-w-2xl mb-4 text-center mx-auto">
              {content.escrowIntro}
            </p>
            <p className="font-body text-base text-secondary-light max-w-2xl mb-8 text-center mx-auto">
              {content.smartContractNote}
            </p>

            <EscrowOptions />

            {/* Existing timed escrow process */}
            <div className="flex flex-col lg:flex-row items-start gap-8 mb-8 max-w-5xl mx-auto">
              <div className="flex-shrink-0 lg:w-[65%]">
                <img
                  src="/images/splash_cartoon_cropped.png"
                  alt="The Escrow Process - Customer and merchant transaction with secure escrow safe"
                  loading="lazy"
                  className="w-full h-auto object-cover rounded-2xl shadow-lg mx-auto"
                  style={{ maxHeight: '650px', objectPosition: 'center top' }}
                />
              </div>

              <div className="lg:w-[35%] text-left flex flex-col justify-center">
                <h2 className="font-display text-2xl md:text-3xl mb-6">
                  {content.process.header}
                </h2>
                <ol className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="font-bold text-secondary bg-transparent border-2 border-secondary rounded-full w-8 h-8 flex items-center justify-center text-sm flex-shrink-0 mt-0.5">
                      1
                    </span>
                    <p className="font-body text-lg text-secondary">{content.process.step1}</p>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-bold text-secondary bg-transparent border-2 border-secondary rounded-full w-8 h-8 flex items-center justify-center text-sm flex-shrink-0 mt-0.5">
                      2
                    </span>
                    <p className="font-body text-lg text-secondary">{content.process.step2}</p>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-bold text-secondary bg-transparent border-2 border-secondary rounded-full w-8 h-8 flex items-center justify-center text-sm flex-shrink-0 mt-0.5">
                      3
                    </span>
                    <p className="font-body text-lg text-secondary">{content.process.step3}</p>
                  </li>
                </ol>
              </div>
            </div>

            {/* Agreement Section */}
            <div className="max-w-4xl mx-auto mt-12 text-center">
              <p className="font-body text-lg md:text-xl text-secondary mb-8">
                {content.agreementNote}
              </p>

              {/* Screenshots */}
              <div className="flex flex-col md:flex-row gap-6 justify-center items-start">
                <div className="flex-1 max-w-sm mx-auto md:mx-0">
                  <img
                    src="/images/bill-page.png"
                    alt="Contract approval screen showing AI generating agreement"
                    loading="lazy"
                    className="w-full h-auto rounded-2xl shadow-lg"
                  />
                </div>
                <div className="flex-1 max-w-sm mx-auto md:mx-0">
                  <img
                    src="/images/signature.png"
                    alt="Example bike sale agreement with photos and terms"
                    loading="lazy"
                    className="w-full h-auto rounded-2xl shadow-lg"
                  />
                  <p className="font-body text-lg md:text-xl text-secondary mt-3">
                    {content.aiCaption}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Section>

        <CTASection />
      </div>
    </div>
  );
};

export default HowItWorks;

function CTASection() {
  const siteContent = useContent('sitecontent');
  return (
    <Section bgColor="bg-secondary-dark" className="relative overflow-hidden">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="font-display text-cta-header text-3xl md:text-4xl mb-6 text-[#e6e9ed]">
          {siteContent.howItWorks.cta.header}
        </h2>
        <p className="font-body text-description text-xl mb-8 text-[#e6e9ed]">
          {siteContent.howItWorks.cta.subhead}
        </p>
        <Link to="/" onClick={() => window.scrollTo(0, 0)}>
          <Button size="lg" variant="primary" className="rounded-full">
            {siteContent.howItWorks.cta.button}
          </Button>
        </Link>
      </div>
    </Section>
  );
}
