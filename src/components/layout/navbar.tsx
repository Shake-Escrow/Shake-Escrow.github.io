// src/components/layout/navbar.tsx
import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Check, ChevronDown, Globe2, Menu, X } from 'lucide-react';
import { useLocale, type Locale } from '../../context/LocaleContext';
import { useContent } from '../../hooks/useContent';

const languages = [
  { code: 'EN', locale: 'en' as Locale, label: 'English' },
  { code: 'ES', locale: 'es' as Locale, label: 'Español' },
  { code: 'UZ', locale: 'uz' as Locale, label: "O'zbek" },
];

interface NavSublink {
  title: string;
  path: string;
  description?: string;
}

interface NavItem {
  title: string;
  path?: string;
  sublinks?: NavSublink[];
}

function isTargetActive(
  targetPath: string,
  currentLocation: { pathname: string; search: string; hash: string },
): boolean {
  const [rawPathname, rawQueryOrHash = ''] = targetPath.split('?');
  const [pathnamePart, hashPart] = rawPathname.split('#');
  const normalizedTargetPath = pathnamePart || '/';

  if (hashPart) {
    return (
      currentLocation.pathname === normalizedTargetPath &&
      currentLocation.hash === `#${hashPart}`
    );
  }

  if (rawQueryOrHash) {
    const targetParams = new URLSearchParams(rawQueryOrHash);
    const currentParams = new URLSearchParams(currentLocation.search);
    if (currentLocation.pathname !== normalizedTargetPath) return false;
    if (normalizedTargetPath === '/marketplace') {
      const targetTab = targetParams.get('tab');
      const currentTab = currentParams.get('tab');
      if (targetTab === 'murabaha') {
        return !currentTab || currentTab === 'murabaha';
      }
      if (targetTab === 'qard-hasan') {
        return currentTab === 'qard-hasan' || currentTab === 'debt-notes';
      }
    }
    for (const [k, v] of targetParams.entries()) {
      if (currentParams.get(k) !== v) return false;
    }
    return true;
  }

  if (normalizedTargetPath === '/marketplace') {
    const tab = new URLSearchParams(currentLocation.search).get('tab');
    return currentLocation.pathname === '/marketplace' && (!tab || tab === 'murabaha');
  }

  return currentLocation.pathname === normalizedTargetPath;
}

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [openDropdownIndex, setOpenDropdownIndex] = useState<number | null>(null);
  const hoverPreviewIndexRef = useRef<number | null>(null);
  const desktopNavRef = useRef<HTMLDivElement>(null);
  const dropdownTriggerRefs = useRef<Record<number, HTMLButtonElement | null>>({});
  const languageRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const { locale, setLocale } = useLocale();
  const siteContent = useContent('sitecontent');

  const selectedLanguage = languages.find((l) => l.locale === locale) ?? languages[0];

  useEffect(() => {
    setOpenDropdownIndex(null);
    hoverPreviewIndexRef.current = null;
    setIsOpen(false);
    setIsLanguageOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (languageRef.current && !languageRef.current.contains(event.target as Node)) {
        setIsLanguageOpen(false);
      }
      if (desktopNavRef.current && !desktopNavRef.current.contains(event.target as Node)) {
        setOpenDropdownIndex(null);
        hoverPreviewIndexRef.current = null;
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  const closeMenu = () => {
    setIsOpen(false);
    setIsLanguageOpen(false);
    setOpenDropdownIndex(null);
    hoverPreviewIndexRef.current = null;
  };

  const handleSelectLanguage = (lang: typeof languages[number]) => {
    setLocale(lang.locale);
    setIsLanguageOpen(false);
  };

  const navItems: NavItem[] = siteContent.navbar.links;
  const homeLabel: string = siteContent.navbar.homeLabel || 'Home';

  return (
    <header className="fixed w-full z-50 bg-white border-b border-gray-200 shadow-sm py-4 lg:py-5">
      <nav aria-label="Primary" className="container mx-auto px-4 lg:px-6 flex justify-between items-center gap-3">
        <Link
          to="/"
          aria-current={location.pathname === '/' && !location.hash ? 'page' : undefined}
          className="flex items-center space-x-2 shrink-0"
          onClick={closeMenu}
        >
          <img
            src="/images/shake-logo_horizontal_color.png"
            alt="Shake Logo"
            className="h-9 w-auto shrink-0"
          />
        </Link>

        {/* Desktop Navigation */}
        <div ref={desktopNavRef} className="hidden lg:flex items-center space-x-2 xl:space-x-5">
          {navItems.map((item: NavItem, idx: number) => {
            const isChildActive = item.sublinks?.some((sub) => isTargetActive(sub.path, location));
            const isDropdownOpen = openDropdownIndex === idx;
            const submenuId = `nav-submenu-${idx}`;
            return item.sublinks ? (
              <div
                key={item.title}
                className="relative"
                onPointerEnter={(e) => {
                  if (
                    e.pointerType !== 'touch' &&
                    typeof window !== 'undefined' &&
                    window.matchMedia('(hover: hover)').matches
                  ) {
                    hoverPreviewIndexRef.current = idx;
                    setOpenDropdownIndex(idx);
                    setIsLanguageOpen(false);
                  }
                }}
                onPointerLeave={() => {
                  if (hoverPreviewIndexRef.current === idx) {
                    hoverPreviewIndexRef.current = null;
                    setOpenDropdownIndex((current) => (current === idx ? null : current));
                  }
                }}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                    hoverPreviewIndexRef.current = null;
                    setOpenDropdownIndex((current) => (current === idx ? null : current));
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Escape' && isDropdownOpen) {
                    e.preventDefault();
                    hoverPreviewIndexRef.current = null;
                    setOpenDropdownIndex(null);
                    dropdownTriggerRefs.current[idx]?.focus();
                  }
                }}
              >
                <button
                  ref={(el) => {
                    dropdownTriggerRefs.current[idx] = el;
                  }}
                  type="button"
                  aria-expanded={isDropdownOpen}
                  aria-controls={submenuId}
                  onClick={() => {
                    if (hoverPreviewIndexRef.current === idx) {
                      hoverPreviewIndexRef.current = null;
                      setOpenDropdownIndex(idx);
                      return;
                    }
                    setIsLanguageOpen(false);
                    setOpenDropdownIndex((current) => (current === idx ? null : idx));
                  }}
                  className={`font-medium text-sm xl:text-base px-3 xl:px-4 py-1.5 rounded-full transition-colors duration-200 relative border border-transparent text-center font-body flex items-center gap-1 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 ${
                    isChildActive || isDropdownOpen
                      ? 'bg-[#e6e9ed] shadow-sm text-secondary-dark font-semibold border-secondary-dark/20'
                      : 'hover:border-accent'
                  }`}
                >
                  <span>{item.title}</span>
                  <ChevronDown
                    size={16}
                    aria-hidden="true"
                    className={`transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                <div
                  id={submenuId}
                  hidden={!isDropdownOpen}
                  className="absolute left-1/2 -translate-x-1/2 pt-2 w-72 z-50"
                >
                  <div className="rounded-3xl border border-gray-200 bg-white shadow-xl ring-1 ring-black/5 overflow-hidden py-2 mt-1">
                    {item.sublinks.map((subItem) => {
                      const isSubActive = isTargetActive(subItem.path, location);
                      return (
                        <Link
                          key={subItem.path}
                          to={subItem.path}
                          aria-current={isSubActive ? 'page' : undefined}
                          className={`block px-5 py-2.5 transition-colors duration-200 font-body focus:outline-none focus-visible:bg-gray-100 ${
                            isSubActive
                              ? 'bg-[#e6e9ed] text-secondary-dark border-l-4 border-secondary-dark pl-4'
                              : 'text-gray-700 hover:bg-gray-50'
                          }`}
                          onClick={(e) => {
                            (e.currentTarget as HTMLElement).blur();
                            closeMenu();
                          }}
                        >
                          <span className={`block text-sm ${isSubActive ? 'font-bold' : 'font-semibold'}`}>
                            {subItem.title}
                          </span>
                          {subItem.description && (
                            <span className="block text-xs text-secondary mt-0.5 leading-snug">
                              {subItem.description}
                            </span>
                          )}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={item.path}
                to={item.path!}
                aria-current={isTargetActive(item.path!, location) ? 'page' : undefined}
                onClick={closeMenu}
                className={`font-medium text-sm xl:text-base px-3 xl:px-4 py-1.5 rounded-full transition-colors duration-200 relative border text-center whitespace-nowrap font-body ${
                  isTargetActive(item.path!, location)
                    ? 'bg-[#e6e9ed] shadow-sm text-secondary-dark font-semibold border-secondary-dark/25 underline decoration-2 underline-offset-4'
                    : 'border-transparent hover:border-accent'
                }`}
              >
                {item.title}
              </Link>
            );
          })}
          <div className="relative" ref={languageRef}>
            <button
              type="button"
              className="group inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-1.5 font-body text-base font-medium text-secondary-dark shadow-sm transition-all duration-200 hover:border-accent hover:bg-[#f7f9fb] focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
              onClick={() => setIsLanguageOpen((current) => !current)}
              aria-haspopup="menu"
              aria-expanded={isLanguageOpen}
              aria-label="Select website language"
            >
              <Globe2 size={18} aria-hidden="true" className="text-secondary-dark/80" />
              <span>{selectedLanguage.code}</span>
              <ChevronDown
                size={16}
                aria-hidden="true"
                className={`text-secondary-dark/70 transition-transform duration-200 ${isLanguageOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {isLanguageOpen && (
              <div
                className="absolute right-0 mt-3 w-64 overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-xl shadow-secondary-dark/10 ring-1 ring-black/5"
                role="menu"
                aria-label="Language options"
              >
                <div className="border-b border-gray-100 px-5 py-4">
                  <p className="font-body text-sm font-semibold text-secondary-dark">Choose language</p>
                </div>
                <div className="p-2">
                  {languages.map((language) => {
                    const isSelected = language.locale === locale;
                    return (
                      <button
                        key={language.code}
                        type="button"
                        onClick={() => handleSelectLanguage(language)}
                        className={`flex w-full items-center justify-between rounded-2xl px-3 py-3 text-left font-body transition-colors duration-200 ${
                          isSelected ? 'bg-[#e6e9ed] text-secondary-dark' : 'text-gray-700 hover:bg-gray-50'
                        }`}
                        role="menuitemradio"
                        aria-checked={isSelected}
                      >
                        <span className="flex items-center gap-3">
                          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary-dark text-xs font-semibold text-white">
                            {language.code}
                          </span>
                          <span>
                            <span className="block text-sm font-semibold">{language.label}</span>
                          </span>
                        </span>
                        {isSelected && <Check size={18} className="text-accent" aria-hidden="true" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Navigation Toggle */}
        <button
          className="lg:hidden font-body text-[#2d3440] shrink-0"
          onClick={toggleMenu}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Navigation Menu */}
      <div
        className={`lg:hidden fixed inset-0 bg-secondary-dark z-50 transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <button
          className="absolute top-6 right-6 text-white"
          onClick={closeMenu}
          aria-label="Close menu"
        >
          <X size={32} />
        </button>
        <div className="flex flex-col items-center justify-start h-full overflow-y-auto px-4 py-16 space-y-6">
          <Link
            to="/"
            aria-current={location.pathname === '/' && !location.hash ? 'page' : undefined}
            className={`font-medium text-xl px-4 py-2 rounded-full transition-colors duration-200 font-body ${
              location.pathname === '/' && !location.hash
                ? 'text-accent font-semibold underline decoration-2 underline-offset-4'
                : 'text-gray-300 hover:text-white'
            }`}
            onClick={closeMenu}
          >
            {homeLabel}
          </Link>
          {navItems.map((item: NavItem) => (
            item.sublinks ? (
              <div key={item.title} className="flex flex-col items-center space-y-2">
                <div className="font-semibold text-xs uppercase tracking-wider px-4 py-1 font-body text-gray-400">
                  {item.title}
                </div>
                {item.sublinks.map((subItem) => {
                  const isSubActive = isTargetActive(subItem.path, location);
                  return (
                    <Link
                      key={subItem.path}
                      to={subItem.path}
                      aria-current={isSubActive ? 'page' : undefined}
                      className={`font-medium text-lg px-4 py-1 rounded-full transition-colors duration-200 font-body ${
                        isSubActive
                          ? 'text-accent font-semibold underline decoration-2 underline-offset-4'
                          : 'text-gray-300 hover:text-white'
                      }`}
                      onClick={closeMenu}
                    >
                      {subItem.title}
                    </Link>
                  );
                })}
              </div>
            ) : (
              <Link
                key={item.path}
                to={item.path!}
                aria-current={isTargetActive(item.path!, location) ? 'page' : undefined}
                className={`font-medium text-xl px-4 py-2 rounded-full transition-colors duration-200 font-body ${
                  isTargetActive(item.path!, location)
                    ? 'text-accent font-semibold underline decoration-2 underline-offset-4'
                    : 'text-gray-300 hover:text-white'
                }`}
                onClick={closeMenu}
              >
                {item.title}
              </Link>
            )
          ))}
          <div className="w-full max-w-xs rounded-3xl border border-white/10 bg-white/10 p-3 backdrop-blur">
            <div className="mb-3 flex items-center justify-center gap-2 font-body text-sm font-semibold uppercase tracking-[0.18em] text-accent">
              <Globe2 size={18} aria-hidden="true" />
              Language
            </div>
            <div className="grid grid-cols-3 gap-2">
              {languages.map((language) => {
                const isSelected = language.locale === locale;
                return (
                  <button
                    key={language.code}
                    type="button"
                    onClick={() => { handleSelectLanguage(language); closeMenu(); }}
                    className={`rounded-2xl px-3 py-3 text-center font-body transition-colors duration-200 ${
                      isSelected ? 'bg-accent text-secondary-dark' : 'bg-white/10 text-gray-200 hover:bg-white/20'
                    }`}
                    aria-pressed={isSelected}
                  >
                    <span className="block text-sm font-bold">{language.code}</span>
                    <span className="block text-xs">{language.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
