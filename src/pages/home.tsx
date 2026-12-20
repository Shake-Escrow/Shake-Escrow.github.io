import React from 'react';
import SEO from '../components/common/seo';
import Hero from '../components/sections/hero';
import Features from '../components/sections/features';
import HowToUse from '../components/sections/howtouse';
import BusinessCustomerCards from '../components/sections/businesscustomercards';
import ProtocolTrust from '../components/sections/protocol-trust';
import MarketplaceSpotlight from '../components/sections/marketplace-spotlight';

type Platform = 'ios' | 'android' | 'telegram' | 'farcaster' | 'browser';

interface HomeProps {
  platform: Platform;
  onPlatformChange: (platform: Platform) => void;
}

const HOME_JSON_LD: Record<string, unknown>[] = [
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Shake DeFi',
    url: 'https://shakedefi.com',
    logo: 'https://shakedefi.com/images/shake-logo_horizontal_color.png',
    email: 'matt@shakedefi.com',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Shake DeFi',
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'Web, Telegram, Farcaster',
    url: 'https://shakedefi.com',
    description:
      'Non-custodial platform on TON & Base for tradable NFT-backed debt notes, AAOIFI-aligned 0%-Riba Shariah financing (Digital Murabaha & Qard Hasan + Rahn), Ownership NFTs, and smart-contract escrow.',
  },
];

const Home: React.FC<HomeProps> = ({ platform, onPlatformChange }) => {
  return (
    <>
      <SEO
        title="Shake DeFi: Tradable Debt Notes & Shariah Financing on TON & Base"
        description="Use conventional NFT-backed debt notes with fixed monthly yield, or toggle Shariah Mode for Digital Murabaha 0% installments and Qard Hasan + Rahn on TON & Base—plus smart-contract escrow."
        canonical="/"
        jsonLd={HOME_JSON_LD}
      />
      <Hero platform={platform} onPlatformChange={onPlatformChange} />
      <BusinessCustomerCards />
      <ProtocolTrust />
      <MarketplaceSpotlight />
      <Features />
      <HowToUse />
    </>
  );
};

export default Home;
