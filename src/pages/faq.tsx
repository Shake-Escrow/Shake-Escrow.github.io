import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Section from '../components/common/section';
import Button from '../components/common/button';
import SEO from '../components/common/seo';
import { GlossaryText } from '../components/common/glossary-text';
import { useContent } from '../hooks/useContent';
import { ChevronDown, ChevronUp, Search, X } from 'lucide-react';

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  toggleOpen: () => void;
}

const renderInlineLinks = (text: string): React.ReactNode[] => {
  const linkRegex = /\[([^\]]+)\]\(((?:https?:\/\/|\/)[^\)]+)\)/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match;
  while ((match = linkRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(<GlossaryText key={`txt-${lastIndex}`} text={text.slice(lastIndex, match.index)} />);
    }
    const url = match[2];
    if (url.startsWith('/') && !url.startsWith('/legal/')) {
      parts.push(
        <Link key={match.index} to={url} className="underline hover:opacity-80" style={{color: '#1184b0'}}>
          {match[1]}
        </Link>
      );
    } else {
      parts.push(
        <a key={match.index} href={url} target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80" style={{color: '#1184b0'}}>
          {match[1]}
        </a>
      );
    }
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < text.length) {
    parts.push(<GlossaryText key={`txt-${lastIndex}`} text={text.slice(lastIndex)} />);
  }
  return parts;
};

const FAQItem: React.FC<FAQItemProps> = ({ question, answer, isOpen, toggleOpen }) => {
  return (
    <div className="border-b border-secondary last:border-b-0">
      <button
        className="w-full flex justify-between items-center py-4 text-left"
        onClick={toggleOpen}
      >
        <span className="font-body text-xl font-bold text-secondary-dark" style={{letterSpacing: '-0.02em'}}>{question}</span>
        {isOpen ? (
          <ChevronUp size={20} className="text-accent shrink-0 ml-2" />
        ) : (
          <ChevronDown size={20} className="text-secondary shrink-0 ml-2" />
        )}
      </button>
      
      <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-none opacity-100 pb-4' : 'max-h-0 opacity-0'}`}>
        {answer.split('\n\n').map((para, idx) => (
  <p className="text-base text-secondary-dark font-normal tracking-normal leading-normal" key={idx} style={{marginBottom: '1em'}}>
    {para.split('\n').map((line, i) => {
      const trimmed = line.trim();
      const isIndented = /^([1-9]\)|\s{4,})/.test(trimmed);
      const content = renderInlineLinks(isIndented ? trimmed : line);
      return (
        <React.Fragment key={i}>
          {isIndented ? <span style={{paddingLeft: '2em', display: 'block'}}>{content}</span> : content}
          {i < para.split('\n').length - 1 && <br />}
        </React.Fragment>
      );
    })}
  </p>
))}
      </div>
    </div>
  );
};

const FAQ: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const siteContent = useContent('sitecontent');
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const initialQuery = searchParams.get('q') || searchParams.get('search') || '';
  const [searchTerm, setSearchTerm] = useState(initialQuery);

  useEffect(() => {
    const q = searchParams.get('q') || searchParams.get('search');
    if (q !== null && q !== searchTerm) {
      setSearchTerm(q);
      setOpenIndex(0);
    }
  }, [searchParams]);
  
  const faqItems = siteContent.faq.questions;
  
  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };
  
  const filteredFAQs = faqItems.filter(item => 
    item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.answer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const quickFilters: { label: string; query: string }[] = siteContent.faq.quickFilters;

  const handleFilterClick = (query: string) => {
    setSearchTerm(query);
    setOpenIndex(0);
    if (query) {
      setSearchParams({ q: query });
    } else {
      setSearchParams({});
    }
  };
  
  return (
    <div className="pt-24">
      <SEO
        title="FAQ: Shariah Finance, Testnet Sandboxes, NFTs & Escrow | Shake DeFi"
        description="Find answers about Shake DeFi 0%-Riba Shariah Financing (Digital Murabaha, Qard Hasan + Rahn, Gharamah charity routing, Bay al-Dayn par-only exchange), Financier & Seller Testnet Sandboxes, custom PDF certificates, Ownership NFTs, and smart-contract escrow."
        canonical="/faq"
      />
      <Section className="pb-0" bgColor="bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-display text-hero text-4xl md:text-5xl text-secondary-dark mb-6">{siteContent.faq.headline}</h1>
          <p className="font-body text-lg md:text-xl text-secondary max-w-2xl mb-8 text-center mx-auto">{siteContent.faq.subhead}</p>
          
          <div className="relative max-w-xl mx-auto mb-6">
            <input
              type="text"
              placeholder={siteContent.faq.searchPlaceholder}
              value={searchTerm}
              onChange={(e) => {
                const val = e.target.value;
                setSearchTerm(val);
                if (val) {
                  setSearchParams({ q: val });
                } else {
                  setSearchParams({});
                }
              }}
              className="w-full px-4 py-3 pr-10 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-accent font-body"
            />
            {searchTerm ? (
              <button
                type="button"
                onClick={() => handleFilterClick('')}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-secondary hover:text-secondary-dark"
                aria-label="Clear search"
              >
                <X size={18} />
              </button>
            ) : (
              <Search size={20} className="absolute right-4 top-1/2 transform -translate-y-1/2 text-secondary" />
            )}
          </div>

          {/* Quick Filter Chips */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
            {quickFilters.map((f) => {
              const isActive = (f.query === '' && searchTerm === '') || (f.query !== '' && searchTerm.toLowerCase() === f.query.toLowerCase());
              return (
                <button
                  key={f.label}
                  type="button"
                  onClick={() => handleFilterClick(f.query)}
                  className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-secondary-dark text-accent shadow-xs'
                      : 'bg-primary-light text-secondary-dark hover:bg-gray-200'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>
        
        <div className="max-w-3xl mx-auto bg-primary-light rounded-xl shadow-sm p-8 font-body">
          {filteredFAQs.length > 0 ? (
            filteredFAQs.map((item, index) => (
              <FAQItem
                key={index}
                question={item.question}
                answer={item.answer}
                isOpen={openIndex === index}
                toggleOpen={() => toggleFAQ(index)}
              />
            ))
          ) : (
            <div className="text-center py-16">
              <h3 className="font-display text-2xl font-bold text-secondary-dark mb-2">{siteContent.faq.noResults.title} "{searchTerm}"</h3>
              <p className="font-body text-secondary">{siteContent.faq.noResults.subtitle}</p>
            </div>
          )}
        </div>
      </Section>
      
      <Section bgColor="bg-secondary-dark" className="relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display text-cta-header text-3xl md:text-4xl mb-6 text-[#e6e9ed]">
            {siteContent.faq.cta.header.split('\n').map((line, idx) => (
              <React.Fragment key={idx}>{line}{idx < siteContent.faq.cta.header.split('\n').length - 1 && <br />}</React.Fragment>
            ))}
          </h2>
          <p className="font-body text-description text-xl mb-8 text-[#e6e9ed]">
            {siteContent.faq.cta.subhead}
          </p>
          <a href="mailto:matt@shakedefi.com" style={{ textDecoration: 'none' }}>
            <Button size="lg" variant="primary" className="rounded-full">
              {siteContent.faq.cta.button}
            </Button>
          </a>
        </div>
      </Section>
    </div>
  );
};

export default FAQ;