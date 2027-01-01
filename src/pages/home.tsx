import React from 'react';
import SEO from '../components/common/seo';
import Hero from '../components/sections/hero';
import Features from '../components/sections/features';
import HowToUse from '../components/sections/howtouse';
import BusinessCustomerCards from '../components/sections/businesscustomercards';
import ProtocolTrust from '../components/sections/protocol-trust';
import MarketplaceSpotlight from '../components/sections/marketplace-spotlight';
import TestnetSandboxSpotlight from '../components/sections/testnet-sandbox-spotlight';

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
      'Non-custodial platform on Base Mainnet & TON Mainnet for 0%-Riba Shariah-by-Design financing (Digital Murabaha & Qard Hasan + Rahn), Ownership NFTs, and smart-contract escrow—with optional Financier & Seller practice sandboxes.',
  },
];

const Home: React.FC<HomeProps> = ({ platform, onPlatformChange }) => {
  return (
    <>
      <SEO
        title="Shake DeFi: 0%-Riba Shariah Financing, Ownership NFTs & Escrow on Base & TON Mainnet"
        description="0%-Riba Digital Murabaha and Qard Hasan + Rahn live on Base Mainnet & TON Mainnet, plus Ownership NFTs, smart-contract escrow, and optional Financier & Seller practice sandboxes."
        canonical="/"
        jsonLd={HOME_JSON_LD}
      />
      <Hero platform={platform} onPlatformChange={onPlatformChange} />
      <BusinessCustomerCards />
      <ProtocolTrust />
      <MarketplaceSpotlight />
      <Features />
      <HowToUse />
      <TestnetSandboxSpotlight id="testnet-sandbox" />
    </>
  );
};

export default Home;
