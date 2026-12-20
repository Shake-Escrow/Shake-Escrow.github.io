import React from 'react';
import { Link } from 'react-router-dom';
import Section from '../components/common/section';
import Button from '../components/common/button';
import SEO from '../components/common/seo';
import { GlossaryText } from '../components/common/glossary-text';
import { useContent } from '../hooks/useContent';

const renderWithRubicLink = (text: string) => {
  const parts = text.split('Rubic');
  if (parts.length === 1) return <GlossaryText text={text} />;
  return (
    <>
      <GlossaryText text={parts[0]} />
      <a href="https://rubic.exchange" target="_blank" rel="noopener noreferrer" className="underline decoration-[#2d3440]/40 underline-offset-4 transition-opacity hover:opacity-75">Rubic</a>
      <GlossaryText text={parts[1]} />
    </>
  );
};

const SendPayments: React.FC = () => {
  const siteContent = useContent('sitecontent');
  return (
    <div className="pt-24">
      <SEO
        title="Send Payments Safely with Escrow"
        description="Send crypto and web3 payments with built-in buyer protection and milestone escrow."
        canonical="/send-payments"
      />
      <Section className="pb-0" bgColor="bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-display text-hero text-4xl md:text-5xl text-secondary-dark mb-6">
            {siteContent.sendPayments.hero.headline.split('\n').map((line, idx) => (
              <React.Fragment key={idx}>{line}<br/></React.Fragment>
            ))}
          </h1>
          <p className="font-body text-lg md:text-xl text-secondary max-w-2xl mb-8 text-center mx-auto">
            {siteContent.sendPayments.hero.description}
          </p>
          <img
            src="/images/iStock-1913374153.jpg"
            alt="Send Payments Hero"
            className="w-full h-43 object-cover rounded-2xl mb-8 w-2/3 h-auto mx-auto"
          />
        </div>
      </Section>
      <div className="mt-6">
  <div className="max-w-5xl mx-auto flex flex-col gap-y-7 px-6 md:px-0">
    {/* First card: Transactions That Matter */}
    {(() => {
      const section = siteContent.sendPayments.sections[0];
      const imageSrc = '/images/01_transactions that matter.png';
      return (
        <div className="bg-[#e6e9ed] rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-7">
          <div className="md:w-1/2 w-full">
            <img src={imageSrc} alt={section.headline} className="w-full h-43 object-cover rounded-2xl" />
          </div>
          <div className="md:w-1/2 w-full text-left">
            <h3 className="font-display font-bold text-2xl md:text-3xl text-secondary-dark mb-4" style={{letterSpacing: '-0.03em'}}>{section.headline.split('\n').map((line, idx) => (<React.Fragment key={idx}>{line}{idx < section.headline.split('\n').length - 1 && <br />}</React.Fragment>))}</h3>
            <p className="text-description mb-6 text-[#2d3440] opacity-90 font-body"><GlossaryText text={section.description} /></p>
          </div>
        </div>
      );
    })()}

    {/* Middle two cards: Level Up as a Sensible Spender & Freedom and Flexibility */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-7">
      {[
        siteContent.sendPayments.sections[1],
        siteContent.sendPayments.sections[2],
      ].map((section, idx) => {
        let imageSrc = '';
        if (idx === 0) imageSrc = '/images/03_freedom and flexibility.png';
        if (idx === 1) imageSrc = '/images/02_accept%20crypto%20from%20anyone.png';
        return (
          <div key={section.headline} className={`bg-[#e6e9ed] rounded-2xl py-8 px-6 md:px-12 md:py-12 flex flex-col items-start text-left h-full ${idx === 0 ? ' md:mb-0' : 'mt-8 md:mt-0'}`}>
            <img src={imageSrc} alt={section.headline} className="w-full h-43 object-cover rounded-2xl " />
            <h3 className="font-display font-bold text-2xl md:text-3xl text-secondary-dark mb-4" style={{letterSpacing: '-0.03em'}}>{section.headline.split('\n').map((line, idx) => (<React.Fragment key={idx}>{line}{idx < section.headline.split('\n').length - 1 && <br />}</React.Fragment>))}</h3>
            <p className="text-description mb-6 text-[#2d3440] opacity-90 font-body">{idx === 1 ? renderWithRubicLink(section.description) : <GlossaryText text={section.description} />}</p>
          </div>
        );
      })}
    </div>

    {/* Fourth card: Accountable Where it Counts */}
    {(() => {
      const section = siteContent.sendPayments.sections[3];
      const imageSrc = '/images/04_accountable where it counts.png';
      return (
        <div className="mt-8 bg-[#e6e9ed] rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-7">
          <div className="md:w-1/2 w-full">
            <img src={imageSrc} alt={section.headline} className="w-full h-43 object-cover rounded-2xl" />
          </div>
          <div className="md:w-1/2 w-full text-left">
            <h3 className="font-display font-bold text-2xl md:text-3xl text-secondary-dark mb-4" style={{letterSpacing: '-0.03em'}}>{section.headline.split('\n').map((line, idx) => (<React.Fragment key={idx}>{line}{idx < section.headline.split('\n').length - 1 && <br />}</React.Fragment>))}</h3>
            <p className="text-description mb-6 text-[#2d3440] opacity-90 font-body"><GlossaryText text={section.description} /></p>
          </div>
        </div>
      );
    })()}

    {/* Fifth card: Power Back to the People */}
    {(() => {
      const section = siteContent.sendPayments.sections[4];
      const imageSrc = '/images/05_power back to the people.png';
      return (
        <div className="bg-[#e6e9ed] rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-7">
          <div className="md:w-1/2 w-full">
            <img src={imageSrc} alt={section.headline} className="w-full h-43 object-cover rounded-2xl" />
          </div>
          <div className="md:w-1/2 w-full text-left">
            <h3 className="font-display font-bold text-2xl md:text-3xl text-secondary-dark mb-4" style={{letterSpacing: '-0.03em'}}>{section.headline.split('\n').map((line, idx) => (<React.Fragment key={idx}>{line}{idx < section.headline.split('\n').length - 1 && <br />}</React.Fragment>))}</h3>
            <p className="text-description mb-6 text-[#2d3440] opacity-90 font-body"><GlossaryText text={section.description} /></p>
          </div>
        </div>
      );
    })()}
  </div>
</div>
      <Section bgColor="bg-white" className="pb-0">
        <div className="max-w-5xl mx-auto rounded-3xl bg-primary-light p-8 md:p-12 flex flex-col md:flex-row gap-7 items-center">
          <div className="flex-1">
            <h2 className="font-display text-3xl text-secondary-dark">{siteContent.sendPayments.marketplace.headline}</h2>
            <p className="mt-4 font-body text-lg text-secondary">{siteContent.sendPayments.marketplace.description}</p>
          </div>
          <a href="https://t.me/Shake_Marketplace" target="_blank" rel="noopener noreferrer" className="shrink-0">
            <Button variant="outline" size="lg">{siteContent.sendPayments.marketplace.button}</Button>
          </a>
        </div>
      </Section>
      <div className="mt-24"></div>
      <Section bgColor="bg-secondary-dark" className="relative overflow-hidden">
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h2 className="font-display text-cta-header text-3xl md:text-4xl mb-6 text-[#e6e9ed]">
            {siteContent.sendPayments.cta.header}
          </h2>
          <p className="font-body text-description text-xl mb-8 text-[#e6e9ed]">
            {siteContent.sendPayments.cta.subhead}
          </p>
          <Link 
            to="/"
            onClick={() => window.scrollTo(0, 0)}
          >
            <Button size="lg" variant="primary" className="rounded-full">
              {siteContent.sendPayments.cta.button}
            </Button>
          </Link>
        </div>
      </Section>
    </div>
  );
};

export default SendPayments;
