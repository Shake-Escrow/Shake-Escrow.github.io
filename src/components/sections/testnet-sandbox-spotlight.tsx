import React from 'react';
import {
  CheckCircle2,
  ExternalLink,
  FlaskConical,
  Landmark,
  Store,
} from 'lucide-react';
import { FaTelegramPlane } from 'react-icons/fa';
import { GoBrowser } from 'react-icons/go';
import Button from '../common/button';
import Section from '../common/section';
import { GlossaryText } from '../common/glossary-text';
import { useLocale } from '../../context/LocaleContext';
import { useContent } from '../../hooks/useContent';

const TELEGRAM_MINI_APP_URL = 'https://t.me/ShakeDefiBot/app';

interface TestnetSandboxSpotlightProps {
  id?: string;
  bgColor?: string;
  showLearnMore?: boolean;
}

const TestnetSandboxSpotlight: React.FC<TestnetSandboxSpotlightProps> = ({
  id = 'testnet-sandbox',
  bgColor = 'bg-[#f7f9fb]',
}) => {
  const { locale } = useLocale();
  const siteContent = useContent('sitecontent');
  const sandbox = siteContent.home.sandbox;

  const langParam = encodeURIComponent(locale);
  const webAppUrl = `https://app.shakedefi.com/?lang=${langParam}`;

  return (
    <Section id={id} bgColor={bgColor} className="py-14 md:py-20 border-y border-gray-200/70">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-10 md:mb-12">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100/90 border border-emerald-200 px-4 py-1.5 font-body text-xs sm:text-sm font-semibold text-emerald-950 mb-4">
            <FlaskConical size={15} className="text-emerald-800 shrink-0" aria-hidden="true" />
            <span>{sandbox.badge}</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-secondary-dark leading-tight">
            {sandbox.headline}
          </h2>
          <p className="mt-4 font-body text-base sm:text-lg text-secondary leading-relaxed">
            <GlossaryText text={sandbox.subhead} />
          </p>
        </div>

        {/* Two Sandbox Cards: Financier Sandbox + Seller Sandbox */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Financier Sandbox Card */}
          <article className="rounded-3xl bg-secondary-dark text-white p-6 sm:p-8 shadow-lg border border-gray-800 flex flex-col justify-between text-left relative overflow-hidden">
            <div
              className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/15 blur-2xl pointer-events-none"
              aria-hidden="true"
            />
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 font-body text-xs font-semibold text-accent border border-white/10">
                <Landmark size={14} aria-hidden="true" />
                <span>{sandbox.financier.badge}</span>
              </div>
              <h3 className="mt-4 font-display text-xl sm:text-2xl text-white">
                {sandbox.financier.title}
              </h3>
              <p className="mt-3 font-body text-sm sm:text-base text-gray-200 leading-relaxed">
                <GlossaryText text={sandbox.financier.description} />
              </p>

              <div className="mt-5">
                <p className="font-body text-xs font-bold uppercase tracking-wider text-accent mb-3">
                  {sandbox.financier.scenariosLabel}
                </p>
                <ol className="space-y-2">
                  {sandbox.financier.scenarios.map(
                    (sc: { title: string; summary: string }, idx: number) => (
                      <li
                        key={sc.title}
                        className="rounded-2xl bg-white/5 border border-white/10 px-3.5 py-2.5 flex items-start gap-3"
                      >
                        <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-secondary-dark font-display text-xs font-bold mt-0.5">
                          {idx + 1}
                        </span>
                        <div className="text-xs sm:text-sm leading-snug">
                          <span className="font-semibold text-white">{sc.title}: </span>
                          <span className="text-gray-300">
                            <GlossaryText text={sc.summary} />
                          </span>
                        </div>
                      </li>
                    ),
                  )}
                </ol>
              </div>

              <ul className="mt-5 space-y-2 pt-4 border-t border-white/10">
                {sandbox.financier.highlights.map((item: string) => (
                  <li key={item} className="flex items-start gap-2.5 font-body text-xs sm:text-sm text-gray-200">
                    <CheckCircle2 size={16} className="text-accent shrink-0 mt-0.5" aria-hidden="true" />
                    <span><GlossaryText text={item} /></span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative z-10 mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row gap-3">
              <a
                href={webAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex-1"
              >
                <Button size="md" variant="primary" fullWidth className="min-h-[46px]">
                  <span className="inline-flex items-center justify-center gap-2">
                    <GoBrowser size={17} aria-hidden="true" />
                    <span>{sandbox.financier.ctaLabel}</span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </span>
                </Button>
              </a>
              <a
                href={TELEGRAM_MINI_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto"
              >
                <Button
                  size="md"
                  variant="outline"
                  fullWidth
                  className="sm:w-auto min-h-[46px] border-white/40 text-white hover:bg-white hover:text-secondary-dark"
                >
                  <span className="inline-flex items-center justify-center gap-2">
                    <FaTelegramPlane size={16} aria-hidden="true" />
                    <span>Telegram</span>
                  </span>
                </Button>
              </a>
            </div>
          </article>

          {/* Seller Sandbox Card */}
          <article className="rounded-3xl bg-white border-2 border-emerald-300 p-6 sm:p-8 shadow-sm flex flex-col justify-between text-left">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 font-body text-xs font-semibold text-emerald-950">
                <Store size={14} className="text-emerald-800" aria-hidden="true" />
                <span>{sandbox.seller.badge}</span>
              </div>
              <h3 className="mt-4 font-display text-xl sm:text-2xl text-secondary-dark">
                {sandbox.seller.title}
              </h3>
              <p className="mt-3 font-body text-sm sm:text-base text-secondary leading-relaxed">
                <GlossaryText text={sandbox.seller.description} />
              </p>

              {/* Murabaha Seller Scenarios */}
              <div className="mt-5">
                <p className="font-body text-xs font-bold uppercase tracking-wider text-emerald-800 mb-2.5">
                  {sandbox.seller.murabahaLabel}
                </p>
                <ol className="space-y-2">
                  {sandbox.seller.murabahaScenarios.map(
                    (sc: { title: string; summary: string }, idx: number) => (
                      <li
                        key={sc.title}
                        className="rounded-2xl bg-[#f7f9fb] border border-gray-200/80 px-3.5 py-2.5 flex items-start gap-3"
                      >
                        <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-secondary-dark text-accent font-display text-xs font-bold mt-0.5">
                          {idx + 1}
                        </span>
                        <div className="text-xs sm:text-sm leading-snug">
                          <span className="font-semibold text-secondary-dark">{sc.title}: </span>
                          <span className="text-secondary">
                            <GlossaryText text={sc.summary} />
                          </span>
                        </div>
                      </li>
                    ),
                  )}
                </ol>
              </div>

              {/* Direct NFT Sale Scenarios */}
              <div className="mt-4">
                <p className="font-body text-xs font-bold uppercase tracking-wider text-secondary-dark mb-2.5">
                  {sandbox.seller.directLabel}
                </p>
                <ol className="space-y-2">
                  {sandbox.seller.directScenarios.map(
                    (sc: { title: string; summary: string }, idx: number) => (
                      <li
                        key={sc.title}
                        className="rounded-2xl bg-[#f7f9fb] border border-gray-200/80 px-3.5 py-2.5 flex items-start gap-3"
                      >
                        <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-secondary-dark font-display text-xs font-bold mt-0.5">
                          {idx + 5}
                        </span>
                        <div className="text-xs sm:text-sm leading-snug">
                          <span className="font-semibold text-secondary-dark">{sc.title}: </span>
                          <span className="text-secondary">
                            <GlossaryText text={sc.summary} />
                          </span>
                        </div>
                      </li>
                    ),
                  )}
                </ol>
              </div>

              <ul className="mt-5 space-y-2 pt-4 border-t border-gray-100">
                {sandbox.seller.highlights.map((item: string) => (
                  <li key={item} className="flex items-start gap-2.5 font-body text-xs sm:text-sm text-secondary-dark">
                    <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <span><GlossaryText text={item} /></span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-5 border-t border-gray-100 flex flex-col sm:flex-row gap-3">
              <a
                href={webAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex-1"
              >
                <Button size="md" variant="secondary" fullWidth className="min-h-[46px]">
                  <span className="inline-flex items-center justify-center gap-2">
                    <GoBrowser size={17} aria-hidden="true" />
                    <span>{sandbox.seller.ctaLabel}</span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </span>
                </Button>
              </a>
              <a
                href={TELEGRAM_MINI_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto"
              >
                <Button size="md" variant="outline" fullWidth className="sm:w-auto min-h-[46px]">
                  <span className="inline-flex items-center justify-center gap-2">
                    <FaTelegramPlane size={16} aria-hidden="true" />
                    <span>Telegram</span>
                  </span>
                </Button>
              </a>
            </div>
          </article>
        </div>
      </div>
    </Section>
  );
};

export default TestnetSandboxSpotlight;
