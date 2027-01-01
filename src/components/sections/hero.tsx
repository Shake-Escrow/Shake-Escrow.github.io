import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FlaskConical, Info, Scale } from 'lucide-react';
import QRCode from '../common/qrcode';
import Button from '../common/button';
import { GlossaryText } from '../common/glossary-text';
import { useContent } from '../../hooks/useContent';
import { useLocale } from '../../context/LocaleContext';
import { FaGoogle, FaGooglePlay, FaApple, FaTelegramPlane } from "react-icons/fa";
import { GrAppleAppStore } from "react-icons/gr";
import { GoBrowser } from "react-icons/go";

type Platform = 'ios' | 'android' | 'telegram' | 'farcaster' | 'browser';

const FARCASTER_APP_URL = 'https://farcaster.xyz/miniapps/4LNSH2r_Bkx7/shake-defi';

interface HeroProps {
  platform?: Platform;
  onPlatformChange?: (platform: Platform) => void;
}

const Hero: React.FC<HeroProps> = ({ platform: controlledPlatform, onPlatformChange }) => {
  const siteContent = useContent('sitecontent');
  const { locale } = useLocale();
  const [internalPlatform, setInternalPlatform] = useState<Platform>('browser');
  const platform = controlledPlatform ?? internalPlatform;
  const webAppUrl = `https://app.shakedefi.com/?lang=${encodeURIComponent(locale)}`;

  const setPlatform = (nextPlatform: Platform) => {
    if (onPlatformChange) {
      onPlatformChange(nextPlatform);
      return;
    }
    setInternalPlatform(nextPlatform);
  };

  const appStoreLink = platform === 'android'
    ? 'https://play.google.com/store/apps/details?id=com.shakedefi.app'
    : platform === 'ios'
      ? 'https://apps.apple.com/us/app/shake-defi/id6756281576'
      : platform === 'telegram'
        ? 'https://t.me/ShakeDefiBot/app'
        : platform === 'farcaster'
          ? FARCASTER_APP_URL
          : webAppUrl;
  const ctaLabel = platform === 'telegram'
    ? siteContent.home.hero.telegramCtaLabel
    : platform === 'farcaster'
      ? siteContent.home.hero.farcasterCtaLabel
      : platform === 'browser'
        ? siteContent.home.hero.browserCtaLabel
        : siteContent.home.hero.ctaLabel;
  const supportsDebtNotes = platform === 'browser' || platform === 'telegram' || platform === 'farcaster';
  const partnerLinkText = siteContent.home.hero.partnerLinkText;
  const [partnerLabelPrefix, partnerLabelSuffix = ''] = siteContent.home.hero.partnerLabel.split(partnerLinkText);
  return (
    <div className="pt-24 md:pt-32 pb-16 md:pb-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="flex-1 space-y-6 text-center lg:text-left">
            
            
            <h1 className="font-display text-hero text-4xl md:text-5xl lg:text-6xl text-secondary-dark leading-tight">
              {siteContent.home.hero.headline.split('\n').map((line, idx) => (
                <React.Fragment key={idx}>{line}<br/></React.Fragment>
              ))}
            </h1>
            
            <p className="font-body text-lg md:text-xl text-secondary max-w-2xl">
              <GlossaryText text={siteContent.home.hero.subhead} />
            </p>

            {/* Two above-the-fold track cards: 0% Shariah Financing vs. Free Testnet Sandboxes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl mx-auto lg:mx-0 text-left">
              {siteContent.home.hero.tracks.map(
                (
                  track: {
                    badge: string;
                    title: string;
                    description: string;
                    ctaLabel: string;
                    path: string;
                  },
                  idx: number,
                ) => {
                  const isShariah = idx === 0;
                  const TrackIcon = isShariah ? Scale : FlaskConical;
                  const handleTrackClick = () => {
                    if (track.path.startsWith('/#') && typeof document !== 'undefined') {
                      const target = document.getElementById(track.path.slice(2));
                      if (target) {
                        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }
                    }
                  };
                  return (
                    <article
                      key={track.path}
                      className={`rounded-2xl border p-4 transition-all duration-200 flex flex-col justify-between ${
                        isShariah
                          ? 'border-emerald-300 bg-emerald-50/70 hover:border-emerald-500 hover:bg-emerald-50'
                          : 'border-gray-200 bg-[#f7f9fb] hover:border-secondary-dark hover:bg-[#eef2f6]'
                      }`}
                    >
                      <div>
                        <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-secondary-dark">
                          <TrackIcon
                            size={14}
                            className={isShariah ? 'text-emerald-700' : 'text-secondary-dark'}
                            aria-hidden="true"
                          />
                          <span>{track.badge}</span>
                        </div>
                        <h2 className="mt-1.5 font-display text-base sm:text-lg text-secondary-dark leading-snug">
                          <Link to={track.path} onClick={handleTrackClick} className="hover:underline underline-offset-4">
                            {track.title}
                          </Link>
                        </h2>
                        <p className="mt-1 font-body text-xs sm:text-sm text-secondary leading-snug">
                          <GlossaryText text={track.description} />
                        </p>
                      </div>
                      <Link
                        to={track.path}
                        onClick={handleTrackClick}
                        className="mt-3 inline-flex items-center gap-1 font-body text-xs font-bold text-secondary-dark hover:underline underline-offset-4 self-start"
                      >
                        <span>{track.ctaLabel}</span>
                        <ArrowRight size={13} aria-hidden="true" />
                      </Link>
                    </article>
                  );
                },
              )}
            </div>
            
            <div className="space-y-4 max-w-2xl mx-auto lg:mx-0">
              <h3 className="font-display text-xl md:text-2xl text-secondary-dark">
                {siteContent.home.hero.availableNowHeading}
              </h3>
              
              <fieldset className="border-0 p-0 m-0">
                <legend className="sr-only">{siteContent.home.hero.availableNowHeading}</legend>
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-3 sm:gap-x-7">
                  <label className="flex items-center space-x-1.5 cursor-pointer whitespace-nowrap">
                    <input
                      type="radio"
                      name="platform"
                      value="browser"
                      checked={platform === 'browser'}
                      onChange={() => setPlatform('browser')}
                      className="w-5 h-5 accent-[#2d3440] border-gray-300 focus:ring-2 focus:ring-[#2d3440] cursor-pointer"
                    />
                    <GoBrowser className="text-secondary-dark text-xl" aria-hidden="true" />
                    <span className="font-body text-base text-secondary-dark">{siteContent.home.hero.browserLabel}</span>
                  </label>

                  <label className="flex items-center space-x-1.5 cursor-pointer whitespace-nowrap">
                    <input
                      type="radio"
                      name="platform"
                      value="telegram"
                      checked={platform === 'telegram'}
                      onChange={() => setPlatform('telegram')}
                      className="w-5 h-5 accent-[#2d3440] border-gray-300 focus:ring-2 focus:ring-[#2d3440] cursor-pointer"
                    />
                    <FaTelegramPlane className="text-secondary-dark text-xl" aria-hidden="true" />
                    <span className="font-body text-base text-secondary-dark">Telegram</span>
                  </label>

                  <label className="flex items-center space-x-1.5 cursor-pointer whitespace-nowrap">
                    <input
                      type="radio"
                      name="platform"
                      value="ios"
                      checked={platform === 'ios'}
                      onChange={() => setPlatform('ios')}
                      className="w-5 h-5 accent-[#2d3440] border-gray-300 focus:ring-2 focus:ring-[#2d3440] cursor-pointer"
                    />
                    <FaApple className="text-secondary-dark text-2xl -translate-y-[2px]" aria-hidden="true" />
                    <span className="font-body text-base text-secondary-dark">iOS</span>
                  </label>

                  <label className="flex items-center space-x-1.5 cursor-pointer whitespace-nowrap">
                    <input
                      type="radio"
                      name="platform"
                      value="android"
                      checked={platform === 'android'}
                      onChange={() => setPlatform('android')}
                      className="w-5 h-5 accent-[#2d3440] border-gray-300 focus:ring-2 focus:ring-[#2d3440] cursor-pointer"
                    />
                    <FaGoogle className="text-secondary-dark text-base translate-x-[1px]" aria-hidden="true" />
                    <span className="font-body text-base text-secondary-dark">Android</span>
                  </label>

                  <label className="flex items-center space-x-1.5 cursor-pointer whitespace-nowrap">
                    <input
                      type="radio"
                      name="platform"
                      value="farcaster"
                      checked={platform === 'farcaster'}
                      onChange={() => setPlatform('farcaster')}
                      className="w-5 h-5 accent-[#2d3440] border-gray-300 focus:ring-2 focus:ring-[#2d3440] cursor-pointer"
                    />
                    <img
                      src="/images/farcaster-logo.svg"
                      alt=""
                      className="h-5 w-5 object-contain"
                      aria-hidden="true"
                    />
                    <span className="font-body text-base text-secondary-dark">Farcaster</span>
                  </label>
                </div>
              </fieldset>

              {!supportsDebtNotes && (
                <p
                  className="inline-flex items-center justify-center lg:justify-start gap-2 rounded-xl border border-amber-200 bg-amber-50/80 px-3.5 py-2 font-body text-xs sm:text-sm text-amber-950"
                  role="status"
                >
                  <Info size={16} className="shrink-0 text-amber-700" aria-hidden="true" />
                  <span><GlossaryText text={siteContent.home.hero.limitedPlatformNote} /></span>
                </p>
              )}
            </div>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Button
                size="lg"
                onClick={() => { window.location.href = appStoreLink; }}
              >
                <span className="inline-flex items-center gap-2">
                  {ctaLabel}
                  {platform === 'android' ? (
                    <FaGooglePlay className="text-2xl" aria-hidden="true" />
                  ) : platform === 'ios' ? (
                    <GrAppleAppStore className="text-2xl" aria-hidden="true" />
                  ) : platform === 'telegram' ? (
                    <FaTelegramPlane className="text-2xl" aria-hidden="true" />
                  ) : platform === 'farcaster' ? (
                    <img
                      src="/images/farcaster-logo.svg"
                      alt=""
                      className="h-6 w-6 object-contain"
                      aria-hidden="true"
                    />
                  ) : (
                    <GoBrowser size={24} aria-hidden="true" />
                  )}
                </span>
              </Button>
              <Link to="/marketplace">
                <Button size="lg" variant="outline">
                  {siteContent.home.hero.marketplaceCtaLabel}
                </Button>
              </Link>
              <Link to="/shariah">
                <Button size="lg" variant="outline">
                  {siteContent.home.hero.shariahCtaLabel}
                </Button>
              </Link>
            </div>
          </div>
          
          <div className="flex-1 flex flex-col items-center lg:items-end gap-6">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-accent to-primary-light opacity-30 rounded-full blur-lg animate-pulse-slow"></div>
              <QRCode
                value={appStoreLink}
                size={280}
                level="Q"
                marginSize={2}
                className="animate-float shadow-[0_8px_40px_0_#c1e534] rounded-lg bg-white p-2"
                title="Shake QR Code"
                logoSrc="/images/icon_small.png"
                logoSize={56}
              />
            </div>
            <div className="flex flex-col items-center lg:items-end gap-3">
              <p className="font-body text-base text-secondary">
                {partnerLabelPrefix}
                <a
                  href="https://shakedefi.com/assets/coinbase-ramp-approval.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-secondary/40 underline-offset-4 transition-opacity hover:opacity-75"
                >
                  {partnerLinkText}
                </a>
                {partnerLabelSuffix}
              </p>
              <a
                href="https://www.coinbase.com/developer-platform/products/onramp"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-opacity hover:opacity-75"
              >
                <img
                  src="/images/coinbase-logo.png"
                  alt="Coinbase"
                  className="h-8 w-auto"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
      

    </div>
  );
};

export default Hero;
